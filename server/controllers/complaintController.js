const complaintService = require('../services/complaintService');

const complaintController = {
  async getAll(req, res, next) {
    try {
      const data = await complaintService.listComplaints();
      return res.json({ success: true, data });
    } catch (error) {
      return next(error);
    }
  },

  async create(req, res, next) {
    try {
      const newComplaint = await complaintService.createComplaint(req.body || {});
      console.log(`⚠️ [KHIẾU NẠI MỚI TỪ KHÁCH] [${newComplaint.id}] ${newComplaint.customerName}: ${newComplaint.content}`);
      return res.status(201).json({
        success: true,
        message: 'Cảm ơn quý khách! Khiếu nại đã được gửi tới Quản lý.',
        data: newComplaint
      });
    } catch (error) {
      return next(error);
    }
  },

  async resolve(req, res, next) {
    try {
      const responseText = req.body?.responseText || req.body?.response;
      const resolved = await complaintService.resolveComplaint(req.params.id, responseText);
      if (!resolved) {
        return res.status(404).json({ success: false, message: 'Không tìm thấy phiếu khiếu nại!' });
      }
      return res.json({
        success: true,
        message: 'Đã cập nhật giải quyết khiếu nại!',
        data: resolved
      });
    } catch (error) {
      return next(error);
    }
  }
};

module.exports = complaintController;
