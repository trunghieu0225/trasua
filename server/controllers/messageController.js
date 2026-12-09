const messageService = require('../services/messageService');

const messageController = {
  async getAll(req, res, next) {
    try {
      const sessionId = req.query.sessionId || 'general';
      const data = await messageService.listMessages(sessionId);
      return res.json({ success: true, data });
    } catch (error) {
      return next(error);
    }
  },

  async create(req, res, next) {
    try {
      const { userMsg, autoReply } = await messageService.sendMessage(req.body || {});
      if (autoReply) {
        return res.status(201).json({ success: true, data: userMsg, autoReply });
      }
      return res.status(201).json({ success: true, data: userMsg });
    } catch (error) {
      return next(error);
    }
  }
};

module.exports = messageController;
