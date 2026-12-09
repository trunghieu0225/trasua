const taskService = require('../services/taskService');

const taskController = {
  async getAll(req, res, next) {
    try {
      const { stats, data } = await taskService.listTasks();
      return res.json({ success: true, stats, data });
    } catch (error) {
      return next(error);
    }
  },

  async create(req, res, next) {
    try {
      const newTask = await taskService.createTask(req.body || {});
      return res.status(201).json({
        success: true,
        message: 'Thêm nhiệm vụ mới thành công!',
        data: newTask
      });
    } catch (error) {
      return next(error);
    }
  },

  async update(req, res, next) {
    try {
      const updated = await taskService.updateTask(req.params.id, req.body || {});
      if (!updated) {
        return res.status(404).json({ success: false, message: 'Không tìm thấy nhiệm vụ!' });
      }
      return res.json({
        success: true,
        message: 'Cập nhật nhiệm vụ thành công!',
        data: updated
      });
    } catch (error) {
      return next(error);
    }
  },

  async remove(req, res, next) {
    try {
      const deleted = await taskService.deleteTask(req.params.id);
      if (!deleted) {
        return res.status(404).json({ success: false, message: 'Không tìm thấy nhiệm vụ để xóa!' });
      }
      return res.json({ success: true, message: 'Đã xóa nhiệm vụ thành công!' });
    } catch (error) {
      return next(error);
    }
  }
};

module.exports = taskController;
