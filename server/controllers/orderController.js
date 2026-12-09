const { pool } = require('../config/db');
const orderService = require('../services/orderService');
const sseHub = require('../realtime/sseHub');

const orderController = {
  // POST /api/orders -> Ủy quyền cho orderService xử lý giá, voucher & Transaction
  async create(req, res) {
    try {
      const result = await orderService.createOrder(req.body || {}, req.user || null);
      return res.status(201).json({
        success: true,
        orderId: result.orderId,
        id: result.id,
        dbId: result.dbId,
        totalAmount: result.totalAmount,
        message: 'Tạo đơn hàng thành công!'
      });
    } catch (error) {
      console.error('Error creating order:', error);
      const status = error.statusCode || 500;
      return res.status(status).json({
        success: false,
        message: status === 500 ? 'Lỗi khi tạo đơn hàng: ' + error.message : error.message
      });
    }
  },

  // GET /api/orders -> Hỗ trợ lọc (?status=&search=) & phân trang tùy chọn (?page=&limit=)
  async getAll(req, res) {
    try {
      const { page, limit, status, search } = req.query || {};
      const whereClauses = [];
      const params = [];

      if (status && status !== 'all') {
        whereClauses.push('hd.trang_thai_hoa_don = ?');
        params.push(String(status).trim());
      }
      if (search && String(search).trim()) {
        const kw = `%${String(search).trim()}%`;
        whereClauses.push('(hd.ma_hoa_don LIKE ? OR hd.ten_nguoi_nhan LIKE ? OR hd.sdt_nguoi_nhan LIKE ?)');
        params.push(kw, kw, kw);
      }

      const whereSql = whereClauses.length > 0 ? `WHERE ${whereClauses.join(' AND ')}` : '';
      const hasPagination = page !== undefined || limit !== undefined;

      let orders;
      let meta = null;

      if (hasPagination) {
        const pageNum = Math.max(1, parseInt(page || '1', 10) || 1);
        const limitNum = Math.min(100, Math.max(1, parseInt(limit || '20', 10) || 20));
        const offset = (pageNum - 1) * limitNum;

        const [countRows] = await pool.query(
          `SELECT COUNT(*) AS total FROM HOA_DON hd ${whereSql}`,
          params
        );
        const total = countRows[0]?.total || 0;

        [orders] = await pool.query(
          `SELECT hd.*, tt.phuong_thuc, tt.trang_thai as trang_thai_tt
           FROM HOA_DON hd
           LEFT JOIN THANH_TOAN tt ON hd.id = tt.hoa_don_id
           ${whereSql}
           ORDER BY hd.id DESC
           LIMIT ? OFFSET ?`,
          [...params, limitNum, offset]
        );

        meta = {
          page: pageNum,
          limit: limitNum,
          total,
          totalPages: Math.ceil(total / limitNum)
        };
      } else {
        [orders] = await pool.query(
          `SELECT hd.*, tt.phuong_thuc, tt.trang_thai as trang_thai_tt
           FROM HOA_DON hd
           LEFT JOIN THANH_TOAN tt ON hd.id = tt.hoa_don_id
           ${whereSql}
           ORDER BY hd.id DESC`,
          params
        );
      }

      if (orders.length === 0) {
        const emptyResp = { success: true, count: 0, data: [], orders: [] };
        if (meta) emptyResp.meta = meta;
        return res.json(emptyResp);
      }

      const orderIds = orders.map(o => o.id);
      const [allItems] = await pool.query(
        `SELECT *, hoa_don_id as don_hang_id FROM CHI_TIET_HOA_DON WHERE hoa_don_id IN (?) ORDER BY id ASC`,
        [orderIds]
      );

      // Nhóm chi tiết món theo don_hang_id
      const itemsByOrderId = new Map();
      for (const it of allItems) {
        if (!itemsByOrderId.has(it.don_hang_id)) {
          itemsByOrderId.set(it.don_hang_id, []);
        }

        let toppingsList = [];
        try {
          if (typeof it.danh_sach_topping === 'string') {
            const parsed = JSON.parse(it.danh_sach_topping);
            toppingsList = Array.isArray(parsed) ? parsed.map(t => typeof t === 'object' && t.name ? t.name : t) : [];
          } else if (Array.isArray(it.danh_sach_topping)) {
            toppingsList = it.danh_sach_topping.map(t => typeof t === 'object' && t.name ? t.name : t);
          }
        } catch (e) {
          toppingsList = [];
        }

        itemsByOrderId.get(it.don_hang_id).push({
          name: it.ten_san_pham,
          size: it.kich_thuoc,
          sugar: it.muc_duong,
          ice: it.muc_da,
          toppings: toppingsList,
          unitPrice: parseFloat(it.don_gia),
          quantity: it.so_luong,
          subtotal: parseFloat(it.thanh_tien),
          totalPrice: parseFloat(it.thanh_tien)
        });
      }

      const formattedOrders = orders.map(dh => ({
        id: dh.ma_hoa_don || dh.ma_don_hang,
        orderId: dh.ma_hoa_don || dh.ma_don_hang,
        invoiceId: dh.ma_hoa_don || dh.ma_don_hang,
        ma_hoa_don: dh.ma_hoa_don || dh.ma_don_hang,
        ma_don_hang: dh.ma_hoa_don || dh.ma_don_hang,
        dbId: dh.id,
        customerName: dh.ten_nguoi_nhan,
        phone: dh.sdt_nguoi_nhan,
        customerPhone: dh.sdt_nguoi_nhan,
        address: dh.dia_chi_giao_hang,
        customerAddress: dh.dia_chi_giao_hang,
        note: dh.ghi_chu,
        notes: dh.ghi_chu,
        itemsTotal: parseFloat(dh.tong_tien_mon || 0),
        shippingFee: parseFloat(dh.phi_van_chuyen || 0),
        discount: parseFloat(dh.so_tien_giam_gia || 0),
        discountAmount: parseFloat(dh.so_tien_giam_gia || 0),
        totalAmount: parseFloat(dh.tong_thanh_toan || 0),
        status: dh.trang_thai_don_hang,
        orderStatus: dh.trang_thai_don_hang,
        paymentMethod: dh.phuong_thuc || 'cod',
        paymentStatus: (dh.trang_thai_tt === 'da_thanh_toan' || dh.trang_thai_tt === 'thanh_cong') ? 'paid' : 'pending',
        createdAt: dh.ngay_dat,
        items: itemsByOrderId.get(dh.id) || []
      }));

      const resp = { 
        success: true, 
        count: formattedOrders.length, 
        data: formattedOrders,
        orders: formattedOrders
      };
      if (meta) resp.meta = meta;
      return res.json(resp);

    } catch (error) {
      console.error('Error fetching orders:', error);
      return res.status(500).json({ success: false, message: error.message });
    }
  },

  // GET /api/orders/:id -> Tra cứu 1 đơn hàng theo mã đơn, dbId hoặc số điện thoại
  // GET /api/orders/:id -> Tra cứu 1 đơn hàng theo mã đơn, dbId hoặc số điện thoại
  async getById(req, res) {
    try {
      const searchKey = String(req.params.id || '').trim();
      const isNum = /^\d+$/.test(searchKey);
      const numId = isNum ? parseInt(searchKey) : -1;

      const [orders] = await pool.query(
        `SELECT hd.*, tt.phuong_thuc, tt.trang_thai as trang_thai_tt
         FROM HOA_DON hd
         LEFT JOIN THANH_TOAN tt ON hd.id = tt.hoa_don_id
         WHERE hd.ma_hoa_don = ? OR hd.ma_don_hang = ? OR hd.id = ? OR hd.sdt_nguoi_nhan = ?
         ORDER BY hd.id DESC LIMIT 1`,
        [searchKey, searchKey, numId, searchKey]
      );

      if (orders.length === 0) {
        return res.status(404).json({ success: false, message: `Không tìm thấy hóa đơn "${searchKey}"` });
      }

      const dh = orders[0];
      const [items] = await pool.query(
        `SELECT *, hoa_don_id as don_hang_id FROM CHI_TIET_HOA_DON WHERE hoa_don_id = ? ORDER BY id ASC`,
        [dh.id]
      );

      const formattedItems = items.map(it => {
        let toppingsList = [];
        try {
          if (typeof it.danh_sach_topping === 'string') {
            const parsed = JSON.parse(it.danh_sach_topping);
            toppingsList = Array.isArray(parsed) ? parsed.map(t => typeof t === 'object' && t.name ? t.name : t) : [];
          } else if (Array.isArray(it.danh_sach_topping)) {
            toppingsList = it.danh_sach_topping.map(t => typeof t === 'object' && t.name ? t.name : t);
          }
        } catch (e) {
          toppingsList = [];
        }

        return {
          name: it.ten_san_pham,
          size: it.kich_thuoc,
          sugar: it.muc_duong,
          ice: it.muc_da,
          toppings: toppingsList,
          unitPrice: parseFloat(it.don_gia),
          quantity: it.so_luong,
          subtotal: parseFloat(it.thanh_tien),
          totalPrice: parseFloat(it.thanh_tien)
        };
      });

      const formattedOrder = {
        id: dh.ma_hoa_don || dh.ma_don_hang,
        orderId: dh.ma_hoa_don || dh.ma_don_hang,
        invoiceId: dh.ma_hoa_don || dh.ma_don_hang,
        ma_hoa_don: dh.ma_hoa_don || dh.ma_don_hang,
        ma_don_hang: dh.ma_hoa_don || dh.ma_don_hang,
        dbId: dh.id,
        customerName: dh.ten_nguoi_nhan,
        phone: dh.sdt_nguoi_nhan,
        customerPhone: dh.sdt_nguoi_nhan,
        address: dh.dia_chi_giao_hang,
        customerAddress: dh.dia_chi_giao_hang,
        note: dh.ghi_chu,
        notes: dh.ghi_chu,
        itemsTotal: parseFloat(dh.tong_tien_mon || 0),
        shippingFee: parseFloat(dh.phi_van_chuyen || 0),
        discount: parseFloat(dh.so_tien_giam_gia || 0),
        discountAmount: parseFloat(dh.so_tien_giam_gia || 0),
        totalAmount: parseFloat(dh.tong_thanh_toan || 0),
        status: dh.trang_thai_don_hang,
        orderStatus: dh.trang_thai_don_hang,
        paymentMethod: dh.phuong_thuc || 'cod',
        paymentStatus: (dh.trang_thai_tt === 'da_thanh_toan' || dh.trang_thai_tt === 'thanh_cong') ? 'paid' : 'pending',
        createdAt: dh.ngay_dat,
        items: formattedItems
      };

      return res.json({
        success: true,
        
        order: formattedOrder,
        data: formattedOrder
      });

    } catch (error) {
      console.error('Error fetching order by ID:', error);
      return res.status(500).json({ success: false, message: error.message });
    }
  },

  // PUT /api/orders/:id -> Chỉnh sửa toàn diện thông tin đơn hàng
  async update(req, res) {
    try {
      const orderId = String(req.params.id || '').trim();
      const isNum = /^\d+$/.test(orderId);
      const numId = isNum ? parseInt(orderId) : -1;
      const { customerName, customerPhone, customerAddress, note, orderStatus, paymentStatus } = req.body;

      // Cập nhật thông tin trong bảng HOA_DON (ưu tiên trang_thai_hoa_don, fallback trang_thai_don_hang)
      try {
        await pool.query(
          `UPDATE HOA_DON 
           SET ten_nguoi_nhan = COALESCE(?, ten_nguoi_nhan),
               sdt_nguoi_nhan = COALESCE(?, sdt_nguoi_nhan),
               dia_chi_giao_hang = COALESCE(?, dia_chi_giao_hang),
               ghi_chu = COALESCE(?, ghi_chu),
               trang_thai_hoa_don = COALESCE(?, trang_thai_hoa_don)
           WHERE ma_hoa_don = ? OR ma_don_hang = ? OR id = ?`,
          [customerName, customerPhone, customerAddress, note, orderStatus, orderId, orderId, numId]
        );
      } catch (updErr) {
        await pool.query(
          `UPDATE HOA_DON 
           SET ten_nguoi_nhan = COALESCE(?, ten_nguoi_nhan),
               sdt_nguoi_nhan = COALESCE(?, sdt_nguoi_nhan),
               dia_chi_giao_hang = COALESCE(?, dia_chi_giao_hang),
               ghi_chu = COALESCE(?, ghi_chu),
               trang_thai_don_hang = COALESCE(?, trang_thai_don_hang)
           WHERE ma_hoa_don = ? OR ma_don_hang = ? OR id = ?`,
          [customerName, customerPhone, customerAddress, note, orderStatus, orderId, orderId, numId]
        );
      }

      // Cập nhật trạng thái thanh toán nếu có
      if (paymentStatus) {
        const payStatusDb = (paymentStatus === 'paid' || paymentStatus === 'da_thanh_toan') ? 'da_thanh_toan' : 'cho_thanh_toan';
        await pool.query(
          `UPDATE THANH_TOAN tt
           JOIN HOA_DON hd ON tt.hoa_don_id = hd.id
           SET tt.trang_thai = ?
           WHERE hd.ma_hoa_don = ? OR hd.ma_don_hang = ? OR hd.id = ?`,
          [payStatusDb, orderId, orderId, numId]
        );
      }

      return res.json({ success: true, message: `Đã cập nhật thông tin hóa đơn #${orderId} thành công!` });
    } catch (error) {
      console.error('Lỗi khi chỉnh sửa hóa đơn:', error);
      return res.status(500).json({ success: false, message: error.message });
    }
  },

  // PUT /api/orders/:id/status -> Update status
  async updateStatus(req, res) {
    try {
      const orderId = String(req.params.id || '').trim();
      const isNum = /^\d+$/.test(orderId);
      const numId = isNum ? parseInt(orderId) : -1;
      const { status: inputStatus, orderStatus, paymentStatus } = req.body;
      const rawStatus = inputStatus || orderStatus;

      if (!rawStatus && !paymentStatus) return res.status(400).json({ success: false, message: 'Trạng thái là bắt buộc!' });

      let status = rawStatus;
      if (status) {
        const statusMap = {
          'processing': 'preparing',
          'dang_pha_che': 'preparing',
          'delivering': 'shipping',
          'dang_giao': 'shipping',
          'completed': 'completed',
          'hoan_thanh': 'completed',
          'cancelled': 'cancelled',
          'da_huy': 'cancelled',
          'confirmed': 'confirmed',
          'da_xac_nhan': 'confirmed',
          'pending': 'pending'
        };
        status = statusMap[status] || status;
        try {
          await pool.query(
            `UPDATE HOA_DON SET trang_thai_hoa_don = ? WHERE ma_hoa_don = ? OR ma_don_hang = ? OR id = ?`,
            [status, orderId, orderId, numId]
          );
        } catch (statusErr) {
          await pool.query(
            `UPDATE HOA_DON SET trang_thai_don_hang = ? WHERE ma_hoa_don = ? OR ma_don_hang = ? OR id = ?`,
            [status, orderId, orderId, numId]
          );
        }
      }

      if (paymentStatus) {
        const payStatusDb = (paymentStatus === 'paid' || paymentStatus === 'da_thanh_toan') ? 'da_thanh_toan' : 'cho_thanh_toan';
        await pool.query(
          `UPDATE THANH_TOAN tt
           JOIN HOA_DON hd ON tt.hoa_don_id = hd.id
           SET tt.trang_thai = ?
           WHERE hd.ma_hoa_don = ? OR hd.ma_don_hang = ? OR hd.id = ?`,
          [payStatusDb, orderId, orderId, numId]
        );
      }

      const time = new Date().toLocaleTimeString('vi-VN');
      console.log(`\n========================================================================`);
      console.log(`🔔 [THÔNG BÁO MÁY CHỦ] [${time}]`);
      console.log(`   👤 Tác nhân:  Nhân Viên Quản Lý / Pha Chế / Thu Ngân`);
      console.log(`   ⚡ Thao tác:  CẬP NHẬT TRẠNG THÁI HÓA ĐƠN #${orderId}`);
      if (status) console.log(`   📊 Trạng thái: [${status.toUpperCase()}]`);
      if (paymentStatus) console.log(`   💳 Thanh toán:     [${paymentStatus.toUpperCase()}]`);
      console.log(`========================================================================\n`);

      sseHub.broadcast('order:updated', {
        orderId,
        status: status || null,
        paymentStatus: paymentStatus || null
      });

      return res.json({ success: true, message: `Cập nhật trạng thái hóa đơn sang ${status || paymentStatus} thành công!` });

    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  },

  // DELETE /api/orders/:id -> Xóa hóa đơn khỏi MySQL
  async delete(req, res) {
    const connection = await pool.getConnection();
    try {
      await connection.beginTransaction();
      const orderId = String(req.params.id || '').trim();
      const isNum = /^\d+$/.test(orderId);
      const numId = isNum ? parseInt(orderId) : -1;

      // Tìm DB id từ mã đơn hoặc id số
      const [orderRows] = await connection.query(
        'SELECT id FROM HOA_DON WHERE ma_hoa_don = ? OR ma_don_hang = ? OR id = ?',
        [orderId, orderId, numId]
      );

      if (orderRows.length === 0) {
        connection.release();
        return res.status(404).json({ success: false, message: `Không tìm thấy hóa đơn "${orderId}"` });
      }

      const dbId = orderRows[0].id;

      // Xóa theo cascade (THANH_TOAN và CHI_TIET_HOA_DON đã có ON DELETE CASCADE)
      await connection.query('DELETE FROM HOA_DON WHERE id = ?', [dbId]);

      await connection.commit();
      connection.release();

      const time = new Date().toLocaleTimeString('vi-VN');
      console.log(`\n========================================================================`);
      console.log(`🔔 [THÔNG BÁO MÁY CHỦ] [${time}]`);
      console.log(`   👤 Tác nhân:  Quản Lý (Admin)`);
      console.log(`   ⚡ Thao tác:  XÓA HÓA ĐƠN KHỎI HỆ THỐNG`);
      console.log(`   🗑️ Hóa đơn:   #${orderId} (DB ID: ${dbId})`);
      console.log(`========================================================================\n`);

      return res.json({ success: true, message: `Đã xóa hóa đơn ${orderId} thành công!` });
    } catch (error) {
      await connection.rollback();
      connection.release();
      console.error('Error deleting order:', error);
      return res.status(500).json({ success: false, message: error.message });
    }
  },

  // GET /api/orders/customer/:phone -> Lấy toàn bộ hóa đơn theo SĐT
  async getByPhone(req, res) {
    try {
      const phone = req.params.phone.trim();

      const [orders] = await pool.query(
        `SELECT hd.*, tt.phuong_thuc, tt.trang_thai as trang_thai_tt
         FROM HOA_DON hd
         LEFT JOIN THANH_TOAN tt ON hd.id = tt.hoa_don_id
         WHERE hd.sdt_nguoi_nhan = ?
         ORDER BY hd.id DESC
         LIMIT 20`,
        [phone]
      );

      if (orders.length === 0) {
        return res.status(404).json({ success: false, message: `Chưa có hóa đơn nào cho số điện thoại ${phone}` });
      }

      const formattedOrders = orders.map(dh => ({
        id: dh.ma_hoa_don || dh.ma_don_hang,
        orderId: dh.ma_hoa_don || dh.ma_don_hang,
        invoiceId: dh.ma_hoa_don || dh.ma_don_hang,
        ma_hoa_don: dh.ma_hoa_don || dh.ma_don_hang,
        ma_don_hang: dh.ma_hoa_don || dh.ma_don_hang,
        dbId: dh.id,
        customerName: dh.ten_nguoi_nhan,
        phone: dh.sdt_nguoi_nhan,
        customerPhone: dh.sdt_nguoi_nhan,
        address: dh.dia_chi_giao_hang,
        customerAddress: dh.dia_chi_giao_hang,
        note: dh.ghi_chu,
        itemsTotal: parseFloat(dh.tong_tien_mon || 0),
        shippingFee: parseFloat(dh.phi_van_chuyen || 0),
        discount: parseFloat(dh.so_tien_giam_gia || 0),
        totalAmount: parseFloat(dh.tong_thanh_toan || 0),
        status: dh.trang_thai_don_hang,
        orderStatus: dh.trang_thai_don_hang,
        paymentMethod: dh.phuong_thuc || 'cod',
        paymentStatus: (dh.trang_thai_tt === 'da_thanh_toan' || dh.trang_thai_tt === 'thanh_cong') ? 'paid' : 'pending',
        createdAt: dh.ngay_dat
      }));

      return res.json({ success: true, count: formattedOrders.length, orders: formattedOrders, data: formattedOrders });
    } catch (error) {
      console.error('Error fetching orders by phone:', error);
      return res.status(500).json({ success: false, message: error.message });
    }
  }
};

module.exports = orderController;
