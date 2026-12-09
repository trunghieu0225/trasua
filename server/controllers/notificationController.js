const notificationService = require('../services/notificationService');

const notificationController = {
  async createTransfer(req, res, next) {
    try {
      const notif = await notificationService.createTransferNotification(req.body || {});

      const time = new Date().toLocaleTimeString('vi-VN');
      console.log(`\n\x07========================================================================`);
      console.log(`🔔 [THÔNG BÁO CHUYỂN KHOẢN VIETQR MỚI - GỬI QUẢN LÝ & NHÂN VIÊN] [${time}]`);
      console.log(`   💰 Số tiền nhận:   ${notif.amount.toLocaleString('vi-VN')} ₫`);
      console.log(`   👤 Khách chuyển:   ${notif.customerName} (SĐT: ${notif.customerPhone})`);
      console.log(`   📋 Mã đơn hàng:    #${notif.orderId}`);
      console.log(`   🏦 Ngân hàng nhận: ${notif.bankName} - STK: ${notif.accountNumber} (${notif.accountName})`);
      console.log(`   📝 Nội dung:       ${notif.note}`);
      console.log(`   ⚡ Quản lý/Nhân viên vui lòng kiểm tra App VietinBank và bấm xác nhận đơn!`);
      console.log(`========================================================================\n`);

      return res.status(201).json({
        success: true,
        message: 'Đã gửi thông báo chuyển khoản tới Quản lý và Nhân viên',
        data: notif
      });
    } catch (error) {
      return next(error);
    }
  },

  async getAll(req, res, next) {
    try {
      const result = await notificationService.listNotifications();
      return res.json({
        success: true,
        count: result.count,
        unreadCount: result.unreadCount,
        data: result.data
      });
    } catch (error) {
      return next(error);
    }
  },

  async markRead(req, res, next) {
    try {
      await notificationService.markAsRead(req.params.id);
      return res.json({ success: true, message: 'Đã đánh dấu đã đọc' });
    } catch (error) {
      return next(error);
    }
  }
};

module.exports = notificationController;
