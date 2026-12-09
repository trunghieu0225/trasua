-- ============================================================================
-- MIGRATION 002: CHUYỂN 4 MODULE IN-MEMORY SANG MYSQL (SINGLE SOURCE OF TRUTH)
-- Các bảng: THONG_BAO, NHIEM_VU_NHAN_VIEN, KHIEU_NAI, TIN_NHAN_CHAT
-- ============================================================================

USE `teajoy_store`;

-- 1. BẢNG THONG_BAO (Thông báo chuyển khoản VietQR & Đơn hàng mới)
CREATE TABLE IF NOT EXISTS `THONG_BAO` (
    `id` BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `ma_thong_bao` VARCHAR(50) NOT NULL UNIQUE,
    `ma_hoa_don` VARCHAR(30) NULL,
    `ten_khach_hang` VARCHAR(100) NOT NULL DEFAULT 'Khách Hàng',
    `sdt_khach_hang` VARCHAR(20) NULL,
    `so_tien` DECIMAL(12, 2) NOT NULL DEFAULT 0.00,
    `ngan_hang` VARCHAR(120) NULL,
    `so_tai_khoan` VARCHAR(50) NULL,
    `ten_tai_khoan` VARCHAR(100) NULL,
    `noi_dung` TEXT NULL,
    `trang_thai` ENUM('unread', 'read') NOT NULL DEFAULT 'unread',
    `ngay_tao` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX `idx_thongbao_trangthai` (`trang_thai`),
    INDEX `idx_thongbao_ngaytao` (`ngay_tao`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. BẢNG NHIEM_VU_NHAN_VIEN (Phân công nhiệm vụ nhân viên POS)
CREATE TABLE IF NOT EXISTS `NHIEM_VU_NHAN_VIEN` (
    `id` BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `ma_nhiem_vu` VARCHAR(30) NOT NULL UNIQUE,
    `tieu_de` VARCHAR(200) NOT NULL,
    `mo_ta` TEXT NULL,
    `ma_nhan_vien` VARCHAR(30) NULL,
    `ten_nhan_vien` VARCHAR(100) NULL,
    `do_uu_tien` ENUM('thap', 'trung_binh', 'cao') NOT NULL DEFAULT 'trung_binh',
    `ca_lam` VARCHAR(100) NULL,
    `han_hoan_thanh` VARCHAR(20) NULL,
    `trang_thai` ENUM('chua_lam', 'dang_lam', 'hoan_thanh') NOT NULL DEFAULT 'chua_lam',
    `ngay_tao` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `ngay_cap_nhat` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX `idx_nhiemvu_trangthai` (`trang_thai`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. BẢNG KHIEU_NAI (Tiếp nhận & xử lý khiếu nại khách hàng)
CREATE TABLE IF NOT EXISTS `KHIEU_NAI` (
    `id` BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `ma_khieu_nai` VARCHAR(30) NOT NULL UNIQUE,
    `ma_hoa_don` VARCHAR(30) NULL,
    `ten_khach_hang` VARCHAR(100) NOT NULL DEFAULT 'Khách Hàng',
    `so_dien_thoai` VARCHAR(20) NULL,
    `loai_khieu_nai` VARCHAR(50) NOT NULL DEFAULT 'chat_luong',
    `noi_dung` TEXT NOT NULL,
    `trang_thai` ENUM('pending', 'resolved') NOT NULL DEFAULT 'pending',
    `phan_hoi` TEXT NULL,
    `ngay_tao` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `ngay_cap_nhat` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX `idx_khieunai_trangthai` (`trang_thai`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. BẢNG TIN_NHAN_CHAT (Live Chat trực tuyến với cửa hàng)
CREATE TABLE IF NOT EXISTS `TIN_NHAN_CHAT` (
    `id` BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `ma_tin_nhan` VARCHAR(50) NOT NULL UNIQUE,
    `session_id` VARCHAR(100) NOT NULL,
    `nguoi_gui` ENUM('customer', 'staff', 'bot') NOT NULL DEFAULT 'customer',
    `ten_nguoi_gui` VARCHAR(100) NULL,
    `noi_dung` TEXT NOT NULL,
    `ngay_tao` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX `idx_chat_session` (`session_id`),
    INDEX `idx_chat_ngaytao` (`ngay_tao`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- SEED DỮ LIỆU MẪU BAN ĐẦU (Tương thích với dữ liệu khởi tạo cũ)
INSERT IGNORE INTO `NHIEM_VU_NHAN_VIEN` (`ma_nhiem_vu`, `tieu_de`, `mo_ta`, `ma_nhan_vien`, `ten_nhan_vien`, `do_uu_tien`, `ca_lam`, `han_hoan_thanh`, `trang_thai`) VALUES
('TASK-101', 'Ủ cốt trà đen và trà nhài tươi', 'Nấu 10L trà đen và 5L trà lài chuẩn nhiệt độ 85°C phục vụ ca sáng', 'NV-02', 'Trần Văn Pha Chế', 'cao', 'Ca Sáng (07:00 - 12:00)', '08:00', 'hoan_thanh'),
('TASK-102', 'Nấu trân châu đen & làm Mochi kéo dài', 'Nấu 3 mẻ trân châu hoàng kim và 2 mẻ mochi dẻo mềm đóng hộp giữ ấm', 'NV-02', 'Trần Văn Pha Chế', 'cao', 'Ca Sáng (07:00 - 12:00)', '08:30', 'dang_lam'),
('TASK-103', 'Kiểm tra tem nhãn và giấy in nhiệt POS 80mm', 'Lắp cuộn giấy in mới cho quầy thu ngân và máy pha chế', 'NV-01', 'Lê Thị Thu Ngân', 'trung_binh', 'Ca Sáng (07:00 - 12:00)', '09:00', 'hoan_thanh'),
('TASK-104', 'Kiểm kê kho lạnh và lập phiếu nhập sữa', 'Đối chiếu số lượng sữa thanh trùng DalatMilk và báo quản lý đặt thêm', 'NV-01', 'Lê Thị Thu Ngân', 'trung_binh', 'Ca Chiều (12:00 - 17:00)', '16:00', 'chua_lam'),
('TASK-105', 'Vệ sinh máy dập nắp và bồn rửa quầy bar', 'Lau chùi máy dập nắp tự động, tháo phễu vệ sinh và lau sàn quầy', 'NV-02', 'Trần Văn Pha Chế', 'cao', 'Ca Tối (17:00 - 22:30)', '22:15', 'chua_lam');

INSERT IGNORE INTO `KHIEU_NAI` (`ma_khieu_nai`, `ma_hoa_don`, `ten_khach_hang`, `so_dien_thoai`, `loai_khieu_nai`, `noi_dung`, `trang_thai`, `phan_hoi`) VALUES
('KN-1001', 'TS-8492', 'Nguyễn Thùy Linh', '0912345678', 'chat_luong', 'Ly Trà Sữa Mochi hôm qua quán quên cho topping dừa nướng dù em đã chọn thêm.', 'pending', ''),
('KN-1002', 'TS-7721', 'Hoàng Anh Tuấn', '0988776655', 'giao_hang', 'Shipper giao hơi trễ 15 phút do trời mưa, nhưng trà sữa vẫn giữ lạnh tốt.', 'resolved', 'Quán đã gọi điện xin lỗi và gửi tặng voucher 20k cho anh Tuấn.');

INSERT IGNORE INTO `TIN_NHAN_CHAT` (`ma_tin_nhan`, `session_id`, `nguoi_gui`, `ten_nguoi_gui`, `noi_dung`) VALUES
('MSG-1', 'general', 'bot', 'Trợ Lý Đô Đô 🧋', 'Xin chào bạn! Trà Sữa ĐÔ ĐÔ hân hạnh phục vụ. Bạn có thể hỏi về các món trà sữa đặc sắc, ưu đãi hôm nay hoặc nhờ hỗ trợ đơn hàng nhé!');
