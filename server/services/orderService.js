const { pool } = require('../config/db');
const sseHub = require('../realtime/sseHub');

const SIZE_SURCHARGE = {
  M: 0,
  L: 10000,
  XL: 10000
};

/**
 * Xác định đơn giá chuẩn phía Server từ bảng SAN_PHAM + TOPPING + Size.
 * Nếu món không có trong DB (vd: món test/POS tự do), fallback về đơn giá client gửi.
 */
async function resolveItemPricing(connection, item, toppingPriceMap) {
  const qty = Math.max(1, parseInt(item.quantity || 1, 10) || 1);
  const rawSize = String(item.size || 'M').trim().toUpperCase();
  const dbSize = rawSize === 'L' || rawSize === 'XL' ? 'L' : 'M';
  const sizeExtra = SIZE_SURCHARGE[rawSize] || 0;

  const prodRef = item.productId || item.sku || '';
  const prodName = (item.name || item.productName || item.ten_san_pham || '').trim();
  const numericRef = /^\d+$/.test(String(prodRef)) ? parseInt(prodRef, 10) : -1;

  const [pRows] = await connection.query(
    `SELECT id, ten_san_pham, gia_goc FROM SAN_PHAM
     WHERE ma_sku = ? OR id = ? OR ten_san_pham = ?
     LIMIT 1`,
    [String(prodRef), numericRef, prodName]
  );

  let productId = 1;
  let productName = prodName || 'Trà Sữa Đô Đô';
  let unitPrice = Math.max(0, parseFloat(item.unitPrice || item.price || 0) || 0);

  if (pRows.length > 0) {
    productId = pRows[0].id;
    productName = prodName || pRows[0].ten_san_pham;
    const basePrice = parseFloat(pRows[0].gia_goc || 0);

    let toppingTotal = 0;
    const toppingsArr = Array.isArray(item.toppings) ? item.toppings : [];
    for (const t of toppingsArr) {
      const tName = (typeof t === 'object' && t !== null ? (t.name || t.ten_topping || '') : String(t || '')).trim();
      const tKey = tName.toLowerCase();
      if (tKey && toppingPriceMap.has(tKey)) {
        toppingTotal += toppingPriceMap.get(tKey);
      } else if (typeof t === 'object' && t !== null && t.price !== undefined) {
        toppingTotal += Math.max(0, parseFloat(t.price) || 0);
      }
    }

    unitPrice = basePrice + sizeExtra + toppingTotal;
  }

  return {
    productId,
    productName,
    dbSize,
    sugar: item.sugar || '100%',
    ice: item.ice || '100%',
    toppingsJson: item.toppings
      ? JSON.stringify(item.toppings.map(t => (typeof t === 'string' ? { name: t } : t)))
      : '[]',
    unitPrice,
    qty,
    itemTotal: unitPrice * qty
  };
}

/**
 * Xác thực & tính giảm giá Voucher phía Server, tăng lượt sử dụng nếu hợp lệ.
 */
async function resolveVoucherDiscount(connection, voucherCode, itemsTotal, clientDiscount) {
  if (voucherCode && String(voucherCode).trim()) {
    const cleanCode = String(voucherCode).trim().toUpperCase();
    const [vRows] = await connection.query(
      `SELECT * FROM VOUCHERS
       WHERE ma_voucher = ? AND trang_thai = TRUE
         AND NOW() BETWEEN ngay_bat_dau AND ngay_ket_thuc
       LIMIT 1`,
      [cleanCode]
    );

    if (vRows.length > 0) {
      const voucher = vRows[0];
      if (
        voucher.so_luong_da_dung < voucher.so_luong_phat_hanh &&
        itemsTotal >= parseFloat(voucher.don_hang_toi_thieu || 0)
      ) {
        let computed = 0;
        if (voucher.loai_giam === 'phan_tram') {
          computed = (itemsTotal * parseFloat(voucher.gia_tri_giam)) / 100;
          if (voucher.giam_toi_da && computed > parseFloat(voucher.giam_toi_da)) {
            computed = parseFloat(voucher.giam_toi_da);
          }
        } else {
          computed = parseFloat(voucher.gia_tri_giam || 0);
        }

        await connection.query(
          `UPDATE VOUCHERS SET so_luong_da_dung = so_luong_da_dung + 1 WHERE id = ?`,
          [voucher.id]
        );

        return {
          voucherId: voucher.id,
          discountAmount: Math.min(itemsTotal, Math.max(0, computed))
        };
      }
    }
  }

  // Fallback giới hạn hợp lệ nếu client không truyền voucherCode hợp lệ
  const safeDiscount = Math.min(itemsTotal, Math.max(0, parseFloat(clientDiscount) || 0));
  return { voucherId: null, discountAmount: safeDiscount };
}

const orderService = {
  async createOrder(payload = {}, authUser = null) {
    const {
      orderId,
      orderCode: customOrderCode,
      customerName,
      phone,
      customerPhone,
      address,
      customerAddress,
      notes,
      note,
      items,
      paymentMethod,
      voucherCode,
      discountAmount,
      discount,
      shippingFee
    } = payload;

    const clientPhone = (phone || customerPhone || '').trim();
    const clientAddress = (address || customerAddress || '').trim();
    const clientName = (customerName || '').trim();
    const clientNotes = (notes || note || '').trim();
    const rawClientDiscount = discountAmount !== undefined ? parseFloat(discountAmount) : (parseFloat(discount) || 0);

    if (!clientName || !clientPhone || !clientAddress || !Array.isArray(items) || items.length === 0) {
      const err = new Error('Vui lòng cung cấp đầy đủ thông tin nhận hàng và danh sách món!');
      err.statusCode = 400;
      throw err;
    }

    const cleanPhone = clientPhone.replace(/\s+/g, '');
    if (!/^(0|\+84)(3|5|7|8|9)[0-9]{8}$/.test(cleanPhone)) {
      const err = new Error('Số điện thoại nhận hàng không hợp lệ! Vui lòng nhập đúng 10 số (bắt đầu bằng 03, 05, 07, 08, 09).');
      err.statusCode = 400;
      throw err;
    }

    let connection;
    try {
      connection = await pool.getConnection();
      await connection.beginTransaction();

      const finalOrderCode = orderId || customOrderCode || `TS-${Math.floor(1000 + Math.random() * 9000)}`;

      // Nạp bảng giá Topping một lần để đối chiếu
      const [toppingRows] = await connection.query(`SELECT ten_topping, gia_them FROM TOPPING WHERE trang_thai = TRUE`);
      const toppingPriceMap = new Map();
      for (const tr of toppingRows) {
        if (tr.ten_topping) {
          toppingPriceMap.set(tr.ten_topping.trim().toLowerCase(), parseFloat(tr.gia_them || 0));
        }
      }

      // Tính giá từng món từ DB
      const resolvedItems = [];
      let itemsTotal = 0;
      for (const item of items) {
        const resolved = await resolveItemPricing(connection, item, toppingPriceMap);
        resolvedItems.push(resolved);
        itemsTotal += resolved.itemTotal;
      }

      const finalShipping = shippingFee !== undefined ? Math.max(0, parseFloat(shippingFee) || 0) : 15000;
      const { voucherId, discountAmount: finalDiscount } = await resolveVoucherDiscount(
        connection,
        voucherCode,
        itemsTotal,
        rawClientDiscount
      );
      const totalAmount = Math.max(0, itemsTotal + finalShipping - finalDiscount);

      // Gắn khach_hang_id nếu tìm được từ JWT user hoặc SĐT
      let khachHangId = null;
      if (authUser && authUser.id) {
        const [khByAcc] = await connection.query(`SELECT id FROM KHACH_HANG WHERE tai_khoan_id = ? LIMIT 1`, [authUser.id]);
        if (khByAcc.length > 0) khachHangId = khByAcc[0].id;
      }
      if (!khachHangId) {
        const [khByPhone] = await connection.query(
          `SELECT kh.id FROM KHACH_HANG kh
           JOIN TAI_KHOAN tk ON kh.tai_khoan_id = tk.id
           WHERE tk.so_dien_thoai = ? LIMIT 1`,
          [cleanPhone]
        );
        if (khByPhone.length > 0) khachHangId = khByPhone[0].id;
      }

      // 1. Insert HOA_DON
      let orderResult;
      try {
        [orderResult] = await connection.query(
          `INSERT INTO HOA_DON
           (ma_hoa_don, khach_hang_id, ten_nguoi_nhan, sdt_nguoi_nhan, dia_chi_giao_hang, ghi_chu, voucher_id, tong_tien_mon, phi_van_chuyen, so_tien_giam_gia, tong_thanh_toan, trang_thai_hoa_don, ngay_lap)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', NOW())`,
          [finalOrderCode, khachHangId, clientName, clientPhone, clientAddress, clientNotes, voucherId, itemsTotal, finalShipping, finalDiscount, totalAmount]
        );
      } catch (insertErr) {
        [orderResult] = await connection.query(
          `INSERT INTO HOA_DON
           (ma_don_hang, khach_hang_id, ten_nguoi_nhan, sdt_nguoi_nhan, dia_chi_giao_hang, ghi_chu, voucher_id, tong_tien_mon, phi_van_chuyen, so_tien_giam_gia, tong_thanh_toan, trang_thai_don_hang, ngay_dat)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', NOW())`,
          [finalOrderCode, khachHangId, clientName, clientPhone, clientAddress, clientNotes, voucherId, itemsTotal, finalShipping, finalDiscount, totalAmount]
        );
      }

      const dbOrderId = orderResult.insertId;

      // 2. Insert CHI_TIET_HOA_DON
      for (const rItem of resolvedItems) {
        await connection.query(
          `INSERT INTO CHI_TIET_HOA_DON
           (hoa_don_id, san_pham_id, ten_san_pham, kich_thuoc, muc_duong, muc_da, danh_sach_topping, don_gia, so_luong, thanh_tien)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            dbOrderId,
            rItem.productId,
            rItem.productName,
            rItem.dbSize,
            rItem.sugar,
            rItem.ice,
            rItem.toppingsJson,
            rItem.unitPrice,
            rItem.qty,
            rItem.itemTotal
          ]
        );
      }

      // 3. Insert THANH_TOAN
      const payMethodMap = {
        vietqr: 'vietqr',
        chuyen_khoan: 'vietqr',
        cod: 'cod',
        tien_mat: 'cod'
      };
      const method = payMethodMap[paymentMethod] || 'cod';
      const initialStatus = 'cho_thanh_toan';

      await connection.query(
        `INSERT INTO THANH_TOAN (hoa_don_id, phuong_thuc, so_tien, trang_thai, ngay_tao)
         VALUES (?, ?, ?, ?, NOW())`,
        [dbOrderId, method, totalAmount, initialStatus]
      );

      await connection.commit();

      // Log server console
      const time = new Date().toLocaleTimeString('vi-VN');
      console.log(`\n========================================================================`);
      console.log(`🔔 [THÔNG BÁO MÁY CHỦ] [${time}]`);
      console.log(`   👤 Tác nhân:  Khách Hàng: ${clientName} (SĐT: ${clientPhone})`);
      console.log(`   ⚡ Thao tác:  ĐẶT ĐƠN HÀNG MỚI #${finalOrderCode}`);
      console.log(`   💰 Tổng tiền: ${parseFloat(totalAmount).toLocaleString('vi-VN')} ₫ | Phương thức: ${method.toUpperCase()}`);
      console.log(`   📍 Địa chỉ:   ${clientAddress}`);
      console.log(`   🧋 Danh sách: ${resolvedItems.map(i => `${i.productName} (${i.dbSize}, x${i.qty})`).join(', ')}`);
      console.log(`========================================================================\n`);

      // Đẩy sự kiện Realtime SSE
      sseHub.broadcast('order:created', {
        orderId: finalOrderCode,
        dbId: dbOrderId,
        customerName: clientName,
        customerPhone: clientPhone,
        amount: totalAmount,
        totalAmount,
        paymentMethod: method,
        createdAt: new Date().toISOString()
      });

      return {
        orderId: finalOrderCode,
        id: finalOrderCode,
        dbId: dbOrderId,
        totalAmount,
        itemsTotal,
        discountAmount: finalDiscount
      };
    } catch (error) {
      if (connection) {
        try { await connection.rollback(); } catch (e) {}
      }
      throw error;
    } finally {
      if (connection) {
        try { connection.release(); } catch (e) {}
      }
    }
  }
};

module.exports = orderService;
