const app = require('./app');
const { testConnection } = require('./config/db');

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, '0.0.0.0', async () => {
  console.log(`==================================================`);
  console.log(`  🧋 TRÀ SỮA ĐÔ ĐÔ - SERVER CHẠY TẠI LOCALHOST`);
  console.log(`  🏠 Website Khách Hàng: http://localhost:${PORT}/`);
  console.log(`  💼 Hệ Thống Quản Trị:  http://localhost:${PORT}/admin/`);
  console.log(`  ⚡ RESTful Backend API: http://localhost:${PORT}/api`);
  console.log(`  📡 Realtime SSE Stream: http://localhost:${PORT}/api/events`);
  console.log(`==================================================`);

  await testConnection();
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`⚠️ Cổng ${PORT} đang bận. Đang thử đóng tiến trình cũ hoặc dùng cổng phụ...`);
  } else {
    console.error('Server error:', err);
  }
});

process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err.message);
});

process.on('unhandledRejection', (reason) => {
  console.error('Unhandled Rejection:', reason);
});
