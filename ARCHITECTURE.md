# Kiến trúc hệ thống — Trà Sữa ĐÔ ĐÔ (3-Tier Modular Monolith)

Hệ thống **Trà Sữa ĐÔ ĐÔ** được tổ chức theo mô hình **3 tầng (3-Tier Client–Server)** kết hợp **Kiến trúc phân tầng theo module (Layered Modular Monolith)**:
- **Phiên bản hiện đại (Fullstack):** `frontend-store/` (Next.js App Router) + `frontend-admin/` (React + Vite) + `backend-dotnet/DoDo.Api/` (C# ASP.NET Core 9) + `database/postgresql/schema.sql` (PostgreSQL 16).
- **Phiên bản nhẹ (Legacy):** `public/` (HTML/CSS/JS) + `server/` (Node.js Express) + `database/dodo.sql` (MySQL 8.0).

## 1. Sơ đồ kiến trúc tổng quan

```text
┌───────────────────────────────────────────────────────────────────────────┐
│  TẦNG 1: PRESENTATION LAYER (Frontend MPA - HTML5 / CSS3 / Vanilla ES6+)  │
│  • Storefront Khách hàng: index.html, menu.html, checkout.html, ...       │
│  • Cổng quản trị POS: admin/*.html                                        │
│  • API Client tập trung: js/utils/api-config.js (Auto JWT + Base URL)     │
│  • Realtime Client: js/admin/admin-notifications.js (SSE EventSource)     │
└────────────────────────────────┬──────────────────────────────────────────┘
                                 │ HTTP/REST (/api/*, /api/v1/* + JWT)
                                 │ Server-Sent Events (/api/events)
┌────────────────────────────────▼──────────────────────────────────────────┐
│  TẦNG 2: APPLICATION LAYER (Node.js + Express - server/)                  │
│  • Entrypoint: server/index.js  ──►  Express App: server/app.js           │
│  • Middlewares (server/middlewares/):                                     │
│    - authMiddleware.js (authenticate, optionalAuthenticate, requireRole)  │
│    - requestLogger.js, errorMiddleware.js (notFoundHandler, errorHandler) │
│  • Routes (server/routes/): định tuyến RESTful + gắn RBAC                 │
│  • Controllers (server/controllers/): điều phối req/res                   │
│  • Services (server/services/): nghiệp vụ, tính giá, voucher, Transaction │
│  • Realtime Hub (server/realtime/sseHub.js): SSE broadcast                │
└────────────────────────────────┬──────────────────────────────────────────┘
                                 │ MySQL2 Connection Pool (UTF-8mb4)
┌────────────────────────────────▼──────────────────────────────────────────┐
│  TẦNG 3: DATA LAYER (MySQL 8.0 - database/)                               │
│  • Schema chính & seed: database/dodo.sql                                 │
│  • Migration bổ sung: database/migrations/002_architecture_tables.sql     │
│  • Các bảng nghiệp vụ: TAI_KHOAN, NHAN_VIEN, KHACH_HANG, SAN_PHAM,        │
│    TOPPING, VOUCHERS, HOA_DON, CHI_TIET_HOA_DON, THANH_TOAN, BAI_VIET,    │
│    REVIEWS, THONG_BAO, NHIEM_VU_NHAN_VIEN, KHIEU_NAI, TIN_NHAN_CHAT       │
└───────────────────────────────────────────────────────────────────────────┘
```

## 2. Cấu trúc các lớp phía Backend (`server/`)

| Lớp | Thư mục / File | Trách nhiệm chính |
| :--- | :--- | :--- |
| **Bootstrap** | `server/index.js`, `server/app.js` | Tách cấu hình Express khỏi `app.listen()`, phục vụ tĩnh duy nhất từ thư mục `public/` để chặn lộ `server/`, `database/`, `scripts/`, `tests/`, `.env`, `.sql`. |
| **Middlewares** | `server/middlewares/` | Xác thực JWT (`authenticate`, `optionalAuthenticate`), phân quyền RBAC (`requireRole`), log thao tác (`requestLogger`) và xử lý lỗi tập trung (`notFoundHandler`, `errorHandler`). |
| **Routes** | `server/routes/` | Mount song song `/api/*` và `/api/v1/*`. Bảo vệ các API quản trị theo vai trò `admin` / `staff`. |
| **Controllers** | `server/controllers/` | Nhận tham số HTTP, ủy quyền xử lý xuống Services và chuẩn hóa JSON trả về. |
| **Services** | `server/services/` | Chứa logic nghiệp vụ: tính lại giá món/size/topping & voucher trên server trong Transaction (`orderService.js`), quản lý thông báo, nhiệm vụ, khiếu nại và Live Chat kèm cơ chế fallback an toàn. |
| **Realtime** | `server/realtime/sseHub.js` | Kênh SSE `/api/events` đẩy các sự kiện `notification:new`, `order:created`, `order:updated`, `complaint:new`, `chat:message` theo thời gian thực. |

## 3. Phân quyền (RBAC) & Bảo mật đã chuẩn hóa

* **Xác thực mật khẩu:** Sử dụng `bcrypt` (`bcryptjs`), đã loại bỏ hoàn toàn nhánh mật khẩu mặc định cứng (`1`, `123`, `123456`). Mọi tài khoản seed dùng bcrypt hash chuẩn.
* **JWT & RBAC:**
  * `admin`: toàn quyền quản lý nhân sự, nhà cung cấp, voucher, nhiệm vụ, báo cáo.
  * `staff`: thao tác đơn hàng POS, sản phẩm, topping, bài viết, khách hàng, phản hồi đánh giá/khiếu nại.
  * `customer` / khách vãng lai: xem menu, áp voucher, đặt đơn, tra cứu đơn, hủy đơn của mình (`cancelled`), gửi đánh giá/khiếu nại/chat.
* **Toàn vẹn giá đơn hàng:** `orderService.createOrder()` tra cứu trực tiếp đơn giá từ `SAN_PHAM`, `TOPPING` và xác thực `VOUCHERS` trong MySQL Transaction.
* **An toàn tệp tĩnh:** Toàn bộ giao diện đặt trong `public/`; Express chỉ serve `public/`, tách biệt hoàn toàn khỏi mã nguồn Backend (`server/`), file cấu hình `.env`, SQL (`database/`), `scripts/` và `tests/`.

## 4. Cấu trúc thư mục dự án

```text
trasua-main/
├── public/       # Toàn bộ Frontend: *.html, admin/, css/, js/, images/
├── server/       # Backend Express (config, middlewares, routes, controllers, services, realtime)
├── database/     # dodo.sql, migrations/, backups/Dump20261001.sql
├── scripts/      # run-backend.bat, auto-push-github.bat, auto-push-github.js
├── tests/        # test-all-usecases.js
├── ARCHITECTURE.md
├── README.md
└── vercel.json
```

## 5. Hướng dẫn áp dụng CSDL mới

Nếu dùng bản PostgreSQL (khuyên dùng), chạy qua `docker compose up -d` hoặc nạp `database/postgresql/schema.sql` vào database `dodo_store`.

Nếu máy bạn dùng bản MySQL legacy và đã có database từ trước, chạy bổ sung file migration:

```sql
SOURCE database/migrations/002_architecture_tables.sql;
```

Hoặc import mới hoàn toàn từ `database/dodo.sql` (đã tích hợp sẵn 15 bảng và dữ liệu mẫu).
