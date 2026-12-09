# 🧋 TRÀ SỮA ĐÔ ĐÔ — HỆ THỐNG BÁN HÀNG & QUẢN LÝ CHUỖI TRÀ SỮA (FULLSTACK)

![Version](https://img.shields.io/badge/version-3.0.0-red.svg)
![Next.js](https://img.shields.io/badge/Next.js-App_Router-000000?style=flat&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React_%2B_Vite-POS_Admin-61DAFB?style=flat&logo=react&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=flat&logo=tailwindcss&logoColor=white)
![ASP.NET Core](https://img.shields.io/badge/ASP.NET_Core-9.0-512BD4?style=flat&logo=dotnet&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1?style=flat&logo=postgresql&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?style=flat&logo=docker&logoColor=white)

> **Trà Sữa ĐÔ ĐÔ** là hệ thống bán hàng trực tuyến và quản trị POS/CRM cho chuỗi cửa hàng trà sữa thương hiệu **ĐÔ ĐÔ**, xây dựng theo kiến trúc **3-Tier Modular Monolith** hiện đại.

---

## 🏗️ CÔNG NGHỆ & KIẾN TRÚC

| Tầng | Thư mục | Công nghệ | Cổng |
| :--- | :--- | :--- | :--- |
| **Storefront (Khách hàng)** | `frontend-store/` | **Next.js (App Router) + TypeScript + Tailwind CSS** | `3000` |
| **Admin POS & CRM** | `frontend-admin/` | **React + Vite + TypeScript + Tailwind CSS + Nginx** | `5173` |
| **Backend REST API** | `backend-dotnet/DoDo.Api/` | **C# ASP.NET Core 9 + EF Core 9 + JWT RBAC + Swagger + SSE** | `5000` |
| **Cơ sở dữ liệu** | `database/postgresql/` | **PostgreSQL 16** (16 bảng chuẩn hóa + seed data) | `5432` |

*(Ghi chú: Phiên bản HTML/JS + Node.js/Express + MySQL ban đầu vẫn được giữ trong `public/`, `server/` và `database/dodo.sql` để tham khảo.)*

---

## ✨ CHỨC NĂNG NỔI BẬT

### 🛍️ 1. Web Bán Hàng Khách Hàng (`frontend-store/`)
* **Trang chủ & Thực đơn chuẩn SEO:** Lọc theo Series (Mochi Kéo Dài, Tiramisu Ovaltine, Cookies, Trà Hoa Quả...), tìm kiếm & sắp xếp giá/lượt bán.
* **Tùy biến ly trà sữa:** Chọn Size (`M` / `L`), % Đường, % Đá, nhiều Topping tính giá tự động & gửi đánh giá sản phẩm.
* **Thanh toán VietQR & Voucher:** Áp dụng mã giảm giá (`BANMOI10`, `FREESHIP`, `DODO20`), tạo mã QR chuyển khoản động VietinBank và gửi thông báo tới quầy.
* **Tra cứu đơn hàng, Khiếu nại & Live Chat:** Theo dõi tiến độ đơn theo thời gian thực, hủy đơn khi chờ xử lý và trò chuyện với Trợ Lý Đô Đô.
* **Thành viên & Tích điểm:** Đăng ký tặng ngay 50 điểm, tự động cộng điểm & nâng hạng (`Đồng → Bạc → Vàng → Kim Cương`) khi đơn hoàn thành.

### 💼 2. Cổng Quản Trị POS & CRM (`frontend-admin/`)
* **Dashboard Báo cáo KPI:** Doanh thu thực tế, biểu đồ doanh thu 7 ngày, Top 5 món bán chạy, cảnh báo tồn kho.
* **Quản lý Hóa đơn & In Bill 80mm:** Xử lý đơn 1-click (`Xác nhận → Pha chế → Hoàn thành / Hủy`), tạo đơn POS tại quầy, in hóa đơn nhiệt 80mm.
* **Thông báo Realtime SSE:** Kênh `EventSource` (`/api/events`) nhận thông báo đơn mới, chuyển khoản VietQR & khiếu nại kèm chuông "Ting Ting".
* **Quản lý toàn diện:** Sản phẩm & Topping, Khách hàng CRM & Khiếu nại, Đánh giá, Nhân sự & Phân công nhiệm vụ theo ca, Nhà cung cấp, Voucher & Bài viết, Xuất báo cáo CSV.
* **Phân quyền RBAC:** Tài khoản `admin` có nút **Xem Cửa Hàng**; tài khoản `staff` (Thu ngân / Pha chế) ẩn nút này và chỉ làm việc trong cổng POS.

---

## 📁 CẤU TRÚC THƯ MỤC DỰ ÁN

```text
trasua-main/
├── frontend-store/            # Web bán hàng Next.js (App Router + Tailwind)
├── frontend-admin/            # Cổng quản trị Admin POS React + Vite + Nginx
├── backend-dotnet/
│   └── DoDo.Api/              # Backend API C# ASP.NET Core 9 + EF Core 9
├── database/
│   ├── postgresql/schema.sql  # Schema PostgreSQL 16 (16 bảng) + dữ liệu mẫu
│   ├── dodo.sql               # Schema MySQL (legacy)
│   └── migrations/            # Script migration bổ sung
├── public/                    # Frontend HTML/CSS/JS thuần (legacy)
├── server/                    # Backend Node.js/Express (legacy)
├── scripts/                   # Script tiện ích chạy & đồng bộ Git
├── tests/                     # Bộ kiểm thử Use Cases
├── docker-compose.yml         # Chạy trọn bộ 4 container (Postgres, .NET, Next.js, Admin)
├── ARCHITECTURE.md            # Tài liệu kiến trúc chi tiết
└── README.md
```

---

## ⚡ HƯỚNG DẪN KHỞI CHẠY NHANH

### Cách 1: Chạy trọn bộ bằng Docker (Khuyên dùng — 1 lệnh duy nhất)
Yêu cầu: Đã bật **Docker Desktop**.

```powershell
docker compose up -d --build
```

Sau khi chạy lần đầu, từ các lần sau bạn chỉ cần mở **Docker Desktop** và bấm nút **▶ Start** trên stack `trasua-main` (khi nào sửa code mới cần chạy lại `docker compose up -d --build`).

---

### Cách 2: Chạy từng dịch vụ trên máy (Dev mode)

1. **Khởi động PostgreSQL (qua Docker):**
   ```powershell
   docker compose up -d postgres
   ```
   *(Hoặc nếu chưa bật PostgreSQL, thêm `$env:Database__Provider="InMemory"` ở Terminal 1 để dùng DB trên RAM.)*

2. **Mở 3 tab Terminal tại thư mục gốc:**
   * **Terminal 1 — Backend ASP.NET Core 9 (`:5000`):**
     ```powershell
     dotnet run --project backend-dotnet/DoDo.Api/DoDo.Api.csproj --urls http://localhost:5000
     ```
   * **Terminal 2 — Storefront Next.js (`:3000`):**
     ```powershell
     cd frontend-store
     npm run dev
     ```
   * **Terminal 3 — Admin POS React + Vite (`:5173`):**
     ```powershell
     cd frontend-admin
     npm run dev
     ```

---

## 🌐 ĐỊA CHỈ TRUY CẬP & TÀI KHOẢN DEMO

| Phân hệ | Địa chỉ |
| :--- | :--- |
| **🛍️ Web Bán Hàng (Next.js)** | http://localhost:3000 |
| **💼 Trang Quản Trị POS (React + Vite)** | http://localhost:5173 |
| **📖 Swagger API Docs (.NET 9)** | http://localhost:5000/swagger |
| **🩺 Health Check API** | http://localhost:5000/api/health |

**Tài khoản mẫu (Mật khẩu chung: `123456`):**
* **👑 Quản Lý (Admin):** `admin` / `123456`
* **💼 Thu Ngân (Staff):** `thungan` / `123456`
* **🧋 Pha Chế (Staff):** `phache` / `123456`
* **🛍️ Khách Hàng:** `phucle` / `123456` *(hoặc đăng ký tài khoản mới)*

---

© 2026 **Trà Sữa ĐÔ ĐÔ**. All rights reserved.
