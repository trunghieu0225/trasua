const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const sseHub = require('./realtime/sseHub');
const requestLogger = require('./middlewares/requestLogger');
const { notFoundHandler, errorHandler } = require('./middlewares/errorMiddleware');

const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products');
const toppingRoutes = require('./routes/toppings');
const orderRoutes = require('./routes/orders');
const voucherRoutes = require('./routes/vouchers');
const reviewRoutes = require('./routes/reviews');
const customerRoutes = require('./routes/customers');
const supplierRoutes = require('./routes/suppliers');
const postRoutes = require('./routes/posts');
const staffRoutes = require('./routes/staff');
const reportRoutes = require('./routes/reports');
const notificationRoutes = require('./routes/notifications');
const taskRoutes = require('./routes/tasks');
const complaintRoutes = require('./routes/complaints');
const messageRoutes = require('./routes/messages');

const app = express();
const PUBLIC_DIR = path.resolve(__dirname, '..', 'public');

// Bảo mật HTTP Header cơ bản
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  next();
});

// Enable CORS for frontend clients
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Parse JSON request bodies
app.use(express.json());

// Middleware ghi log các truy vấn thay đổi dữ liệu
app.use(requestLogger);

// Mount toàn bộ API routes theo prefix (/api và /api/v1)
function mountApiRoutes(prefix) {
  // Realtime Server-Sent Events (SSE)
  app.get(`${prefix}/events`, sseHub.subscribe);

  // Audit log endpoint
  app.post(`${prefix}/audit`, (req, res) => {
    const { actor, role, action, detail } = req.body || {};
    const time = new Date().toLocaleTimeString('vi-VN');

    console.log(`\n========================================================================`);
    console.log(`🔔 [THÔNG BÁO MÁY CHỦ] [${time}]`);
    console.log(`   👤 Tác nhân:  ${actor || 'Khách Hàng'} ${role ? `[${role}]` : ''}`);
    console.log(`   ⚡ Thao tác:  ${action || 'Thực hiện thao tác'}`);
    if (detail) {
      console.log(`   📝 Chi tiết:  ${detail}`);
    }
    console.log(`========================================================================\n`);

    return res.json({ success: true, message: 'Đã hiển thị thông báo thao tác trên máy chủ' });
  });

  // Root API Welcome Endpoint
  app.get(`${prefix}`, (req, res) => {
    res.json({
      success: true,
      message: '🧋 Trà Sữa Đô Đô RESTful Backend API Server đang chạy thành công!',
      version: 'v1',
      endpoints: {
        health: `GET ${prefix}/health`,
        events: `GET ${prefix}/events`,
        auth: `${prefix}/auth/*`,
        products: `GET ${prefix}/products`,
        toppings: `${prefix}/toppings`,
        orders: `${prefix}/orders/*`,
        vouchers: `${prefix}/vouchers/*`,
        reviews: `${prefix}/reviews/*`,
        customers: `${prefix}/customers/*`,
        suppliers: `${prefix}/suppliers/*`,
        posts: `${prefix}/posts/*`,
        staff: `${prefix}/staff/*`,
        reports: `${prefix}/reports/*`,
        notifications: `${prefix}/notifications/*`,
        tasks: `${prefix}/tasks/*`,
        complaints: `${prefix}/complaints/*`,
        messages: `${prefix}/messages/*`
      }
    });
  });

  // Root API Health Check Endpoint
  app.get(`${prefix}/health`, (req, res) => {
    res.json({
      status: 'ok',
      service: 'Trà Sữa Đô Đô RESTful Backend API',
      sseClients: sseHub.getClientCount(),
      timestamp: new Date().toISOString()
    });
  });

  // Feature Routes
  app.use(`${prefix}/auth`, authRoutes);
  app.use(`${prefix}/products`, productRoutes);
  app.use(`${prefix}/toppings`, toppingRoutes);
  app.use(`${prefix}/orders`, orderRoutes);
  app.use(`${prefix}/invoices`, orderRoutes);
  app.use(`${prefix}/hoa-don`, orderRoutes);
  app.use(`${prefix}/vouchers`, voucherRoutes);
  app.use(`${prefix}/reviews`, reviewRoutes);
  app.use(`${prefix}/customers`, customerRoutes);
  app.use(`${prefix}/suppliers`, supplierRoutes);
  app.use(`${prefix}/posts`, postRoutes);
  app.use(`${prefix}/staff`, staffRoutes);
  app.use(`${prefix}/reports`, reportRoutes);
  app.use(`${prefix}/notifications`, notificationRoutes);
  app.use(`${prefix}/tasks`, taskRoutes);
  app.use(`${prefix}/complaints`, complaintRoutes);
  app.use(`${prefix}/messages`, messageRoutes);
}

mountApiRoutes('/api');
mountApiRoutes('/api/v1');

// Phục vụ toàn bộ giao diện Frontend từ thư mục public/ tách biệt hoàn toàn với server/, database/, scripts/, tests/
app.use(express.static(PUBLIC_DIR));

app.get('/', (req, res) => {
  return res.sendFile(path.join(PUBLIC_DIR, 'index.html'));
});

// Middleware bắt 404 API & xử lý lỗi tập trung
app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
