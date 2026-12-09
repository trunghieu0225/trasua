-- ============================================================================
-- TEAJOY STORE (TRÀ SỮA ĐÔ ĐÔ) - POSTGRESQL 16 SCHEMA & SEED DATA
-- ============================================================================

DROP TABLE IF EXISTS tin_nhan_chat CASCADE;
DROP TABLE IF EXISTS khieu_nai CASCADE;
DROP TABLE IF EXISTS nhiem_vu_nhan_vien CASCADE;
DROP TABLE IF EXISTS thong_bao CASCADE;
DROP TABLE IF EXISTS reviews CASCADE;
DROP TABLE IF EXISTS bai_viet CASCADE;
DROP TABLE IF EXISTS thanh_toan CASCADE;
DROP TABLE IF EXISTS chi_tiet_hoa_don CASCADE;
DROP TABLE IF EXISTS hoa_don CASCADE;
DROP TABLE IF EXISTS vouchers CASCADE;
DROP TABLE IF EXISTS topping CASCADE;
DROP TABLE IF EXISTS san_pham CASCADE;
DROP TABLE IF EXISTS nha_cung_cap CASCADE;
DROP TABLE IF EXISTS khach_hang CASCADE;
DROP TABLE IF EXISTS nhan_vien CASCADE;
DROP TABLE IF EXISTS tai_khoan CASCADE;

-- 1. TAI_KHOAN
CREATE TABLE tai_khoan (
    id BIGSERIAL PRIMARY KEY,
    ten_dang_nhap VARCHAR(50) NOT NULL UNIQUE,
    mat_khau_hash VARCHAR(255) NOT NULL,
    email VARCHAR(100) UNIQUE,
    so_dien_thoai VARCHAR(15) NOT NULL UNIQUE,
    vai_tro VARCHAR(20) NOT NULL DEFAULT 'khach_hang' CHECK (vai_tro IN ('admin', 'nhan_vien', 'khach_hang')),
    trang_thai VARCHAR(20) NOT NULL DEFAULT 'hoat_dong' CHECK (trang_thai IN ('hoat_dong', 'tam_khoa', 'cho_kich_hoat')),
    refresh_token TEXT,
    lan_dang_nhap_cuoi TIMESTAMPTZ,
    ngay_tao TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    ngay_cap_nhat TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX idx_taikhoan_sdt ON tai_khoan (so_dien_thoai);
CREATE INDEX idx_taikhoan_vaitro ON tai_khoan (vai_tro);

-- 2. NHAN_VIEN
CREATE TABLE nhan_vien (
    id BIGSERIAL PRIMARY KEY,
    tai_khoan_id BIGINT NOT NULL UNIQUE REFERENCES tai_khoan (id) ON DELETE CASCADE,
    ma_nhan_vien VARCHAR(20) NOT NULL UNIQUE,
    ho_ten VARCHAR(100) NOT NULL,
    chuc_vu VARCHAR(50) NOT NULL,
    cccd VARCHAR(20) UNIQUE,
    ngay_sinh DATE,
    gioi_tinh VARCHAR(10) DEFAULT 'nam' CHECK (gioi_tinh IN ('nam', 'nu', 'khac')),
    dia_chi VARCHAR(255),
    luong_co_ban NUMERIC(12, 2) NOT NULL DEFAULT 0.00,
    ngay_vao_lam DATE NOT NULL DEFAULT CURRENT_DATE,
    trang_thai_lam_viec VARCHAR(20) NOT NULL DEFAULT 'dang_lam' CHECK (trang_thai_lam_viec IN ('dang_lam', 'nghi_phep', 'da_thoi_viec')),
    ngay_tao TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    ngay_cap_nhat TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. KHACH_HANG
CREATE TABLE khach_hang (
    id BIGSERIAL PRIMARY KEY,
    tai_khoan_id BIGINT NOT NULL UNIQUE REFERENCES tai_khoan (id) ON DELETE CASCADE,
    ho_ten VARCHAR(100) NOT NULL,
    dia_chi_mac_dinh VARCHAR(255),
    diem_tich_luy INT NOT NULL DEFAULT 0 CHECK (diem_tich_luy >= 0),
    hang_thanh_vien VARCHAR(20) NOT NULL DEFAULT 'dong' CHECK (hang_thanh_vien IN ('dong', 'bac', 'vang', 'kim_cuong')),
    tong_chi_tieu NUMERIC(15, 2) NOT NULL DEFAULT 0.00,
    so_don_da_mua INT NOT NULL DEFAULT 0,
    ngay_tao TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    ngay_cap_nhat TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX idx_khachhang_hang ON khach_hang (hang_thanh_vien);

-- 4. NHA_CUNG_CAP
CREATE TABLE nha_cung_cap (
    id BIGSERIAL PRIMARY KEY,
    ma_ncc VARCHAR(20) NOT NULL UNIQUE,
    ten_nha_cung_cap VARCHAR(150) NOT NULL,
    nguoi_dai_dien VARCHAR(100),
    so_dien_thoai VARCHAR(15) NOT NULL,
    email VARCHAR(100),
    dia_chi VARCHAR(255),
    danh_muc_nguyen_lieu TEXT,
    trang_thai VARCHAR(20) NOT NULL DEFAULT 'dang_hop_tac' CHECK (trang_thai IN ('dang_hop_tac', 'tam_dung')),
    ngay_tao TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    ngay_cap_nhat TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. SAN_PHAM
CREATE TABLE san_pham (
    id BIGSERIAL PRIMARY KEY,
    ma_sku VARCHAR(30) NOT NULL UNIQUE,
    nha_cung_cap_id BIGINT REFERENCES nha_cung_cap (id) ON DELETE SET NULL,
    danh_muc VARCHAR(30) NOT NULL DEFAULT 'tra-sua',
    ten_san_pham VARCHAR(150) NOT NULL,
    mo_ta TEXT,
    gia_goc NUMERIC(12, 2) NOT NULL,
    gia_khuyen_mai NUMERIC(12, 2),
    hinh_anh_url VARCHAR(500) NOT NULL,
    so_luong_ton INT NOT NULL DEFAULT 100,
    da_ban INT NOT NULL DEFAULT 0,
    danh_gia_tb NUMERIC(3, 1) NOT NULL DEFAULT 5.0,
    trang_thai BOOLEAN NOT NULL DEFAULT TRUE,
    ngay_tao TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    ngay_cap_nhat TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX idx_sanpham_danhmuc ON san_pham (danh_muc);
CREATE INDEX idx_sanpham_daban ON san_pham (da_ban);

-- 6. TOPPING
CREATE TABLE topping (
    id BIGSERIAL PRIMARY KEY,
    ma_topping VARCHAR(30) NOT NULL UNIQUE,
    ten_topping VARCHAR(100) NOT NULL,
    hinh_anh_url VARCHAR(255),
    gia_them NUMERIC(12, 2) NOT NULL DEFAULT 0.00,
    trang_thai BOOLEAN NOT NULL DEFAULT TRUE,
    ngay_tao TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. VOUCHERS
CREATE TABLE vouchers (
    id BIGSERIAL PRIMARY KEY,
    ma_voucher VARCHAR(30) NOT NULL UNIQUE,
    loai_giam VARCHAR(20) NOT NULL CHECK (loai_giam IN ('phan_tram', 'tien_mat')),
    gia_tri_giam NUMERIC(12, 2) NOT NULL,
    giam_toi_da NUMERIC(12, 2),
    don_hang_toi_thieu NUMERIC(12, 2) NOT NULL DEFAULT 0.00,
    so_luong_phat_hanh INT NOT NULL DEFAULT 1000,
    so_luong_da_dung INT NOT NULL DEFAULT 0,
    ngay_bat_dau TIMESTAMPTZ NOT NULL,
    ngay_ket_thuc TIMESTAMPTZ NOT NULL,
    mo_ta VARCHAR(255),
    trang_thai BOOLEAN NOT NULL DEFAULT TRUE,
    ngay_tao TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX idx_voucher_code ON vouchers (ma_voucher);
CREATE INDEX idx_voucher_hsd ON vouchers (ngay_bat_dau, ngay_ket_thuc);

-- 8. HOA_DON
CREATE TABLE hoa_don (
    id BIGSERIAL PRIMARY KEY,
    ma_hoa_don VARCHAR(30) NOT NULL UNIQUE,
    khach_hang_id BIGINT REFERENCES khach_hang (id) ON DELETE SET NULL,
    ten_nguoi_nhan VARCHAR(100) NOT NULL,
    sdt_nguoi_nhan VARCHAR(15) NOT NULL,
    dia_chi_giao_hang VARCHAR(255) NOT NULL,
    ghi_chu TEXT,
    voucher_id BIGINT REFERENCES vouchers (id) ON DELETE SET NULL,
    nhan_vien_id BIGINT REFERENCES nhan_vien (id) ON DELETE SET NULL,
    tong_tien_mon NUMERIC(12, 2) NOT NULL,
    phi_van_chuyen NUMERIC(12, 2) NOT NULL DEFAULT 15000.00,
    so_tien_giam_gia NUMERIC(12, 2) NOT NULL DEFAULT 0.00,
    tong_thanh_toan NUMERIC(12, 2) NOT NULL,
    trang_thai_hoa_don VARCHAR(20) NOT NULL DEFAULT 'pending' CHECK (trang_thai_hoa_don IN ('pending', 'confirmed', 'preparing', 'shipping', 'completed', 'cancelled')),
    ngay_lap TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    ngay_cap_nhat TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX idx_hoadon_mahd ON hoa_don (ma_hoa_don);
CREATE INDEX idx_hoadon_sdt ON hoa_don (sdt_nguoi_nhan);
CREATE INDEX idx_hoadon_trangthai ON hoa_don (trang_thai_hoa_don);
CREATE INDEX idx_hoadon_ngaylap ON hoa_don (ngay_lap);

-- 9. CHI_TIET_HOA_DON
CREATE TABLE chi_tiet_hoa_don (
    id BIGSERIAL PRIMARY KEY,
    hoa_don_id BIGINT NOT NULL REFERENCES hoa_don (id) ON DELETE CASCADE,
    san_pham_id BIGINT REFERENCES san_pham (id) ON DELETE SET NULL,
    ten_san_pham VARCHAR(150) NOT NULL,
    kich_thuoc VARCHAR(5) NOT NULL DEFAULT 'M' CHECK (kich_thuoc IN ('M', 'L')),
    muc_duong VARCHAR(10) NOT NULL DEFAULT '100%',
    muc_da VARCHAR(10) NOT NULL DEFAULT '100%',
    danh_sach_topping JSONB,
    don_gia NUMERIC(12, 2) NOT NULL,
    so_luong INT NOT NULL DEFAULT 1,
    thanh_tien NUMERIC(12, 2) NOT NULL
);
CREATE INDEX idx_chitiethoadon_hd ON chi_tiet_hoa_don (hoa_don_id);

-- 10. THANH_TOAN
CREATE TABLE thanh_toan (
    id BIGSERIAL PRIMARY KEY,
    hoa_don_id BIGINT NOT NULL UNIQUE REFERENCES hoa_don (id) ON DELETE CASCADE,
    phuong_thuc VARCHAR(20) NOT NULL CHECK (phuong_thuc IN ('vietqr', 'momo', 'zalopay', 'vnpay', 'cod')),
    ma_giao_dich_cong VARCHAR(100),
    so_tien NUMERIC(12, 2) NOT NULL,
    trang_thai VARCHAR(20) NOT NULL DEFAULT 'cho_thanh_toan' CHECK (trang_thai IN ('cho_thanh_toan', 'da_thanh_toan', 'thanh_cong', 'that_bai', 'da_hoan_tien')),
    thoi_gian_thanh_toan TIMESTAMPTZ,
    du_lieu_webhook JSONB,
    ngay_tao TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX idx_thanhtoan_trangthai ON thanh_toan (trang_thai);

-- 11. BAI_VIET
CREATE TABLE bai_viet (
    id BIGSERIAL PRIMARY KEY,
    tac_gia_id BIGINT NOT NULL REFERENCES nhan_vien (id) ON DELETE CASCADE,
    tieu_de VARCHAR(255) NOT NULL,
    slug VARCHAR(255) NOT NULL UNIQUE,
    loai_bai_viet VARCHAR(30) NOT NULL DEFAULT 'tin_tuc' CHECK (loai_bai_viet IN ('tin_tuc', 'khuyen_mai', 'banner_hero', 'thong_bao')),
    anh_dai_dien VARCHAR(500),
    tom_tat TEXT,
    noi_dung TEXT,
    luot_xem INT NOT NULL DEFAULT 0,
    trang_thai VARCHAR(20) NOT NULL DEFAULT 'xuat_ban' CHECK (trang_thai IN ('nhap', 'xuat_ban', 'an')),
    ngay_dang TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    ngay_cap_nhat TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX idx_baiviet_slug ON bai_viet (slug);
CREATE INDEX idx_baiviet_loai ON bai_viet (loai_bai_viet);

-- 12. REVIEWS
CREATE TABLE reviews (
    id BIGSERIAL PRIMARY KEY,
    khach_hang_id BIGINT NOT NULL REFERENCES khach_hang (id) ON DELETE CASCADE,
    san_pham_id BIGINT NOT NULL REFERENCES san_pham (id) ON DELETE CASCADE,
    hoa_don_id BIGINT REFERENCES hoa_don (id) ON DELETE SET NULL,
    so_sao SMALLINT NOT NULL CHECK (so_sao BETWEEN 1 AND 5),
    noi_dung TEXT,
    hinh_anh_kem_theo JSONB,
    phan_hoi_admin TEXT,
    trang_thai_hien_thi BOOLEAN NOT NULL DEFAULT TRUE,
    ngay_tao TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX idx_reviews_sanpham ON reviews (san_pham_id);

-- 13. THONG_BAO
CREATE TABLE thong_bao (
    id BIGSERIAL PRIMARY KEY,
    ma_thong_bao VARCHAR(50) NOT NULL UNIQUE,
    ma_hoa_don VARCHAR(30),
    ten_khach_hang VARCHAR(100) NOT NULL DEFAULT 'Khách Hàng',
    sdt_khach_hang VARCHAR(20),
    so_tien NUMERIC(12, 2) NOT NULL DEFAULT 0.00,
    ngan_hang VARCHAR(120),
    so_tai_khoan VARCHAR(50),
    ten_tai_khoan VARCHAR(100),
    noi_dung TEXT,
    trang_thai VARCHAR(10) NOT NULL DEFAULT 'unread' CHECK (trang_thai IN ('unread', 'read')),
    ngay_tao TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX idx_thongbao_trangthai ON thong_bao (trang_thai);
CREATE INDEX idx_thongbao_ngaytao ON thong_bao (ngay_tao);

-- 14. NHIEM_VU_NHAN_VIEN
CREATE TABLE nhiem_vu_nhan_vien (
    id BIGSERIAL PRIMARY KEY,
    ma_nhiem_vu VARCHAR(30) NOT NULL UNIQUE,
    tieu_de VARCHAR(200) NOT NULL,
    mo_ta TEXT,
    ma_nhan_vien VARCHAR(30),
    ten_nhan_vien VARCHAR(100),
    do_uu_tien VARCHAR(20) NOT NULL DEFAULT 'trung_binh' CHECK (do_uu_tien IN ('thap', 'trung_binh', 'cao')),
    ca_lam VARCHAR(100),
    han_hoan_thanh VARCHAR(20),
    trang_thai VARCHAR(20) NOT NULL DEFAULT 'chua_lam' CHECK (trang_thai IN ('chua_lam', 'dang_lam', 'hoan_thanh')),
    ngay_tao TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    ngay_cap_nhat TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX idx_nhiemvu_trangthai ON nhiem_vu_nhan_vien (trang_thai);

-- 15. KHIEU_NAI
CREATE TABLE khieu_nai (
    id BIGSERIAL PRIMARY KEY,
    ma_khieu_nai VARCHAR(30) NOT NULL UNIQUE,
    ma_hoa_don VARCHAR(30),
    ten_khach_hang VARCHAR(100) NOT NULL DEFAULT 'Khách Hàng',
    so_dien_thoai VARCHAR(20),
    loai_khieu_nai VARCHAR(50) NOT NULL DEFAULT 'chat_luong',
    noi_dung TEXT NOT NULL,
    trang_thai VARCHAR(20) NOT NULL DEFAULT 'pending' CHECK (trang_thai IN ('pending', 'resolved')),
    phan_hoi TEXT,
    ngay_tao TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    ngay_cap_nhat TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX idx_khieunai_trangthai ON khieu_nai (trang_thai);

-- 16. TIN_NHAN_CHAT
CREATE TABLE tin_nhan_chat (
    id BIGSERIAL PRIMARY KEY,
    ma_tin_nhan VARCHAR(50) NOT NULL UNIQUE,
    session_id VARCHAR(100) NOT NULL,
    nguoi_gui VARCHAR(20) NOT NULL DEFAULT 'customer' CHECK (nguoi_gui IN ('customer', 'staff', 'bot')),
    ten_nguoi_gui VARCHAR(100),
    noi_dung TEXT NOT NULL,
    ngay_tao TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX idx_chat_session ON tin_nhan_chat (session_id);
CREATE INDEX idx_chat_ngaytao ON tin_nhan_chat (ngay_tao);

-- ============================================================================
-- SEED DATA (MẬT KHẨU ĐÃ HASH BCRYPT CHO '123456')
-- ============================================================================

INSERT INTO tai_khoan (id, ten_dang_nhap, mat_khau_hash, email, so_dien_thoai, vai_tro, trang_thai) VALUES
(1, 'admin', '$2a$10$5Ygh58vcQdeMR2eCeYkAgu9O2PeFl9N8qnINdu4X6KS8MPJTryetW', 'admin@dodo.vn', '0901234567', 'admin', 'hoat_dong'),
(2, 'thungan', '$2a$10$5Ygh58vcQdeMR2eCeYkAgu9O2PeFl9N8qnINdu4X6KS8MPJTryetW', 'thungan@dodo.vn', '0912345678', 'nhan_vien', 'hoat_dong'),
(3, 'phache', '$2a$10$5Ygh58vcQdeMR2eCeYkAgu9O2PeFl9N8qnINdu4X6KS8MPJTryetW', 'phache@dodo.vn', '0933445566', 'nhan_vien', 'hoat_dong'),
(4, 'phucle', '$2a$10$5Ygh58vcQdeMR2eCeYkAgu9O2PeFl9N8qnINdu4X6KS8MPJTryetW', 'phucle@gmail.com', '0987654321', 'khach_hang', 'hoat_dong'),
(5, 'linhdan', '$2a$10$5Ygh58vcQdeMR2eCeYkAgu9O2PeFl9N8qnINdu4X6KS8MPJTryetW', 'danlinh@gmail.com', '0912345699', 'khach_hang', 'hoat_dong'),
(6, 'minhanh', '$2a$10$5Ygh58vcQdeMR2eCeYkAgu9O2PeFl9N8qnINdu4X6KS8MPJTryetW', 'minhanh@gmail.com', '0978998877', 'khach_hang', 'hoat_dong');

INSERT INTO nhan_vien (id, tai_khoan_id, ma_nhan_vien, ho_ten, chuc_vu, cccd, ngay_sinh, gioi_tinh, luong_co_ban, ngay_vao_lam, trang_thai_lam_viec) VALUES
(1, 1, 'NV-001', 'Đỗ Trung Hiếu (Quản Lý)', 'Quản Lý Cửa Hàng', '079090001122', '1992-05-15', 'nam', 15000000.00, '2026-01-01', 'dang_lam'),
(2, 2, 'NV-002', 'Nguyễn Văn Thu Ngân', 'Thu Ngân & Bán Hàng', '079195003344', '1998-08-20', 'nam', 7500000.00, '2026-02-15', 'dang_lam'),
(3, 3, 'NV-003', 'Trần Thị Pha Chế', 'Nhân Viên Pha Chế', '079195005566', '2000-01-10', 'nu', 8000000.00, '2026-03-01', 'dang_lam');

INSERT INTO khach_hang (id, tai_khoan_id, ho_ten, dia_chi_mac_dinh, diem_tich_luy, hang_thanh_vien, tong_chi_tieu, so_don_da_mua) VALUES
(1, 4, 'Lê Hoàng Phúc', '123 Nguyễn Trãi, Q.5, TP.HCM', 320, 'vang', 785000.00, 11),
(2, 5, 'Đặng Linh Đan', '45 Hai Bà Trưng, Q.1, TP.HCM', 150, 'dong', 320000.00, 5),
(3, 6, 'Trần Minh Anh', '88 Lê Lợi, Q.1, TP.HCM', 560, 'kim_cuong', 1450000.00, 22);

INSERT INTO nha_cung_cap (id, ma_ncc, ten_nha_cung_cap, nguoi_dai_dien, so_dien_thoai, email, dia_chi, danh_muc_nguyen_lieu, trang_thai) VALUES
(1, 'SUP-01', 'Công ty Trà Cao Cương Lâm Đồng', 'Anh Cương', '0908889900', 'cuongtra@lamdong.vn', 'Bảo Lộc, Lâm Đồng', 'Lá trà Ô long nướng, Trà đen Assam, Lục trà nhài', 'dang_hop_tac'),
(2, 'SUP-02', 'Sữa Tươi Thanh Trùng DalatMilk', 'Chị Hạnh', '0903332211', 'hanh@dalatmilk.vn', 'Đà Lạt, Lâm Đồng', 'Sữa tươi thanh trùng, Kem béo, Bơ phô mai', 'dang_hop_tac'),
(3, 'SUP-03', 'Nhà cung cấp Topping & Bao bì Tân Phú', 'Anh Thắng', '0977112233', 'thang@tanphupack.vn', 'Tân Phú, TP.HCM', 'Trân châu hoàng kim, Cốc giấy, Ống hút sinh học', 'dang_hop_tac');

INSERT INTO san_pham (id, ma_sku, nha_cung_cap_id, danh_muc, ten_san_pham, mo_ta, gia_goc, gia_khuyen_mai, hinh_anh_url, so_luong_ton, da_ban, danh_gia_tb, trang_thai) VALUES
(1,'TS-01',1,'mochi','Hồng Trà Mochi Kéo Dài','Món Signature trứ danh của Đô Đô với lớp topping Mochi dẻo quánh kéo dài độc quyền kết hợp nền hồng trà sữa thơm bùi chuẩn vị.',25000.00,35000.00,'images/products/hong-tra-mochi-keo-dai.jpg',100,3420,5.0,TRUE),
(2,'TS-02',1,'mochi','Matcha Mochi Kéo Dài','Matcha thanh mát nguyên chất nhập khẩu quyện cùng sữa béo và lớp mochi dẻo mềm kéo sợi dai ngọt thơm lừng.',25000.00,35000.00,'images/products/matcha-mochi-keo-dai.jpg',85,2280,4.9,TRUE),
(3,'TS-03',1,'mochi','Sữa Tươi Đường Đen Mochi Kéo Dài','Sữa tươi thanh trùng béo ngậy sốt đường đen đậm vị cùng lớp mochi dẻo dai béo ngậy gây nghiện ngay ngụm đầu tiên.',25000.00,35000.00,'images/products/sua-tuoi-duong-den-mochi.jpg',90,2750,4.9,TRUE),
(4,'TS-04',1,'mochi','Ô Long Mochi Kéo Dài','Trà Ô long nhài thanh thoát phối cùng mochi dẻo quánh kéo dài đặc trưng Đô Đô thơm lừng hấp dẫn.',25000.00,35000.00,'images/products/olong-nhai-sua-dodo.jpg',75,1320,4.8,TRUE),
(5,'TS-05',1,'mochi-lanh','Matcha Mochi Nếp Lạnh','Vị matcha thanh mát kết hợp cùng mochi nếp lạnh dẻo quánh nhai mát lạnh cực cuốn.',25000.00,35000.00,'images/products/matcha-mochi-nep-lanh.jpg',70,1650,4.8,TRUE),
(6,'TS-06',1,'mochi-lanh','Socola Mochi Nếp Lạnh','Vị cacao socola đậm đà hòa quyện cùng mochi nếp lạnh dẻo quánh mềm tan trong miệng.',25000.00,35000.00,'images/products/socola-mochi-nep-lanh.jpg',65,1420,4.8,TRUE),
(7,'TS-07',1,'tiramisu','Hồng Trà Tiramisu Ovaltine','Hồng trà sữa thơm phức phủ lớp kem Tiramisu phô mai béo mặn chuẩn Ý và rắc bột Ovaltine giòn rụm trên bề mặt.',25000.00,35000.00,'images/products/hong-tra-tiramisu-ovaltine.jpg',95,1980,4.9,TRUE),
(8,'TS-08',1,'tiramisu','Matcha Tiramisu Ovaltine','Vị chát dịu của matcha phối cùng kem Tiramisu béo mặn và vụn Ovaltine thơm lừng đánh thức vị giác.',25000.00,35000.00,'images/products/matcha-tiramisu-ovaltine.jpg',60,1420,4.8,TRUE),
(9,'TS-09',1,'tiramisu','Socola Tiramisu Ovaltine','Socola béo đậm kết hợp kem Tiramisu mặn ngọt và lớp bột Ovaltine giòn thơm nức mũi.',25000.00,35000.00,'images/products/socola-tiramisu-ovaltine.jpg',85,2150,4.9,TRUE),
(10,'TS-10',1,'tiramisu','Ô Long Nhài Sữa Tiramisu','Olong nhài thanh tao hòa cùng sữa tươi và kem Tiramisu phô mai béo ngậy Ovaltine.',25000.00,35000.00,'images/products/olong-nhai-sua-dodo.jpg',70,1100,4.8,TRUE),
(11,'TS-11',1,'tra-sua','Trà Sữa Đô Đô Truyền Thống','Vị trà sữa nguyên bản Đô Đô thơm nồng đượm vị lá trà, béo ngậy vừa vặn với mức giá sinh viên chỉ 21K.',21000.00,NULL,'images/products/tra-sua-dodo-truyen-thong.jpg',150,4120,4.9,TRUE),
(12,'TS-12',1,'tra-sua','Ô Long Nhài Sữa Đô Đô','Trà Olong thanh khiết quyện cùng hương hoa nhài thơm thoang thoảng và sữa béo thanh tao.',25000.00,NULL,'images/products/olong-nhai-sua-dodo.jpg',80,2310,4.9,TRUE),
(13,'TS-13',1,'tra-sua','Trà Sữa Socola Đậm Đà','Cacao nguyên chất hòa cùng sữa thơm nồng đậm đà, vị ngọt đắng quyến rũ.',23000.00,NULL,'images/products/tra-sua-socola-dam-da.jpg',70,1350,4.7,TRUE),
(14,'TS-14',1,'tra-sua','Trà Sữa Matcha Nguyên Chất','Matcha nguyên chất Nhật Bản hòa cùng sữa tươi thanh trùng béo nhẹ thơm ngon thanh mát.',25000.00,NULL,'images/products/matcha-mochi-keo-dai.jpg',80,1580,4.8,TRUE),
(15,'TS-15',1,'tra-sua','Sữa Tươi Trân Châu Đường Đen','Sữa tươi thanh trùng béo ngậy quyện vị caramel đường đen ngọt đậm cùng trân châu đen dẻo bùi.',25000.00,NULL,'images/products/sua-tuoi-duong-den-mochi.jpg',100,2100,4.9,TRUE),
(16,'TS-16',1,'cookies','Hồng Trà Sữa Cookies','Hồng trà sữa đậm đà rắc vụn bánh cookies giòn rụm tạo cảm giác nhai vui miệng thích thú.',25000.00,35000.00,'images/products/hong-tra-sua-cookies.jpg',75,1780,4.8,TRUE),
(17,'TS-17',1,'cookies','Socola Cookies Đậm Vị','Trà sữa socola đậm đà rắc vụn bánh cookies giòn thơm tạo lớp phủ ngọt ngào hấp dẫn.',25000.00,35000.00,'images/products/hong-tra-sua-cookies.jpg',60,980,4.7,TRUE),
(18,'TS-18',1,'cookies','Matcha Cookies Thơm Bùi','Matcha thanh mát hòa cùng vụn cookies thơm bùi giòn tan tạo sự kết hợp tuyệt vời.',25000.00,35000.00,'images/products/hong-tra-sua-cookies.jpg',65,850,4.7,TRUE),
(19,'TS-19',1,'matcha-special','Matcha Kem Pink Caramel','Matcha nguyên chất xay mịn kết hợp lớp kem caramel hồng đặc biệt béo ngậy thơm lừng.',35000.00,NULL,'images/products/matcha-tiramisu-ovaltine.jpg',50,620,4.9,TRUE),
(20,'TS-20',1,'matcha-special','Matcha Trân Châu Bạch Ngọc','Matcha thanh mát kết hợp trân châu bạch ngọc trong suốt dẻo mướt đẹp mắt tinh tế.',30000.00,NULL,'images/products/matcha-mochi-nep-lanh.jpg',60,780,4.8,TRUE),
(21,'TC-01',1,'tra-trai-cay','Trà Xoài Đào Thanh Mát','Hương vị trà xoài nhiệt đới kết hợp cốt đào thơm lừng mang đến cảm giác sảng khoái mát lạnh.',23000.00,NULL,'images/products/tra-xoai-dao-thanh-mat.jpg',90,1560,4.9,TRUE),
(22,'TC-02',1,'tra-trai-cay','Trà Mơ Xanh Muối','Trà mơ xanh chua ngọt đậm vị chấm phá chút vị mặn thanh độc đáo giải nhiệt tức thì.',23000.00,NULL,'images/products/tra-mo-xanh-muoi.jpg',70,1180,4.7,TRUE),
(23,'TC-03',1,'tra-trai-cay','Trà Khế Thạch Đào','Vị chua thanh dịu ngọt từ trái khế mọng nước hòa quyện cùng thạch đào giòn sần sật đã khát ngày hè.',23000.00,NULL,'images/products/tra-khe-thach-dao.png',90,1340,4.8,TRUE),
(24,'TC-04',1,'tra-trai-cay','Trà Chanh Thơm Thạch Đào','Vị chanh vàng thơm mát kết hợp vị dứa nhiệt đới và thạch đào giòn thơm sảng khoái.',23000.00,NULL,'images/products/tra-chanh-thom-thach-dao.png',80,1220,4.8,TRUE);

INSERT INTO topping (id, ma_topping, ten_topping, gia_them, hinh_anh_url, trang_thai) VALUES
(1,'top-1','Mochi Kéo Dài (Signature Đô Đô)',6000.00,'images/toppings/mochi-keo-dai.jpg',TRUE),
(2,'top-2','Mochi Nếp Lạnh Dẻo',6000.00,'images/toppings/mochi-nep-lanh.png',TRUE),
(3,'top-3','Kem Tiramisu Phô Mai',8000.00,'images/toppings/kem-tiramisu.png',TRUE),
(4,'top-4','Vụn Kẹo Ovaltine Giòn Rụm',5000.00,'images/toppings/vun-cookies.jpg',TRUE),
(5,'top-5','Vụn Bánh Cookies Thơm Bùi',5000.00,'images/toppings/vun-cookies.jpg',TRUE),
(6,'top-6','Trân Châu Đen Dẻo',5000.00,'images/toppings/tran-chau-den.jpg',TRUE),
(7,'top-7','Trân Châu Hoàng Kim / Bạch Ngọc',5000.00,'images/toppings/tran-chau-trang.jpg',TRUE),
(8,'top-8','Pudding Trứng Mịn Dẻo',5000.00,'images/toppings/pudding-trung.jpg',TRUE),
(9,'top-9','Thạch Đào Giòn / Thạch Thủy Tinh',5000.00,'images/toppings/tran-chau-trang.jpg',TRUE),
(10,'top-10','Kem Sữa Macchiato',8000.00,'images/toppings/kem-sua.jpg',TRUE);

INSERT INTO vouchers (id, ma_voucher, loai_giam, gia_tri_giam, giam_toi_da, don_hang_toi_thieu, so_luong_phat_hanh, so_luong_da_dung, ngay_bat_dau, ngay_ket_thuc, mo_ta, trang_thai) VALUES
(1, 'BANMOI10', 'phan_tram', 10.00, 20000.00, 50000.00, 1000, 142, '2026-01-01T00:00:00Z', '2026-12-31T23:59:59Z', 'Giảm 10% cho bạn mới', TRUE),
(2, 'FREESHIP', 'tien_mat', 15000.00, NULL, 80000.00, 2000, 560, '2026-01-01T00:00:00Z', '2026-12-31T23:59:59Z', 'Miễn phí vận chuyển 15k', TRUE),
(3, 'DODO20', 'tien_mat', 20000.00, NULL, 100000.00, 500, 89, '2026-01-01T00:00:00Z', '2026-12-31T23:59:59Z', 'Giảm ngay 20.000đ cho đơn từ 100k', TRUE),
(4, 'UPSIZET4', 'tien_mat', 6000.00, NULL, 25000.00, 1000, 0, '2026-01-01T00:00:00Z', '2026-12-31T23:59:59Z', 'Ưu đãi Thứ 4: Free Upsize Size M lên Size L', TRUE);

INSERT INTO bai_viet (id, tac_gia_id, tieu_de, slug, loai_bai_viet, anh_dai_dien, tom_tat, noi_dung, trang_thai) VALUES
(1, 1, 'Bí Quyết Chọn Lá Trà Ô Long Chuẩn Vị Tại Bảo Lộc', 'bi-quyet-chon-la-tra-o-long', 'tin_tuc', 'https://images.unsplash.com/photo-1558857563-b37fcdd72460?auto=format&fit=crop&w=1200&q=80', 'Khám phá quy trình thu hái búp trà 1 tôm 2 lá...', '<p>Chi tiết bài viết giới thiệu về nguồn gốc lá trà tự nhiên...</p>', 'xuat_ban');

INSERT INTO reviews (id, khach_hang_id, san_pham_id, hoa_don_id, so_sao, noi_dung, phan_hoi_admin, trang_thai_hien_thi, ngay_tao) VALUES
(1, 1, 1, NULL, 5, 'Trà sữa hồng trà mochi đỉnh của chóp luôn, lớp mochi kéo dài dẻo quánh nhai siêu cuốn! Giá 25k quá hời.', 'Cảm ơn bạn Phúc nhiều nha! Đô Đô rất vui vì bạn yêu thích món signature Mochi Kéo Dài độc quyền của quán ạ ❤️ Chúc bạn một ngày ngọt ngào!', TRUE, '2026-03-10T14:20:00Z'),
(2, 2, 1, NULL, 4, 'Trà sữa thơm béo, mochi ngon nhưng hôm nay giao hàng hơi lâu tầm 35 phút đá bị tan bớt chút.', 'Đô Đô chân thành xin lỗi bạn Đan về sự chậm trễ trong khâu giao hàng giờ cao điểm ạ! Quán đã nhắc nhở đội ngũ shipper tối ưu lộ trình để trà luôn mát lạnh đến tay bạn nhanh nhất.', TRUE, '2026-03-12T11:15:00Z'),
(3, 3, 2, NULL, 5, 'Matcha đậm vị chuẩn Nhật, không bị ngọt gắt, mochi kéo dài bùi bùi chấm 10/10.', NULL, TRUE, '2026-03-13T16:45:00Z'),
(4, 1, 3, NULL, 5, 'Sữa tươi đường đen mochi ngon nhức nách, trân châu mềm dẻo. Sẽ ủng hộ quán dài dài!', NULL, TRUE, '2026-03-14T08:30:00Z'),
(5, 2, 7, NULL, 3, 'Hồng trà tiramisu lớp phô mai béo ngon nhưng vụn ovaltine hơi ít so với hình chụp menu.', NULL, TRUE, '2026-03-14T09:10:00Z');

INSERT INTO nhiem_vu_nhan_vien (ma_nhiem_vu, tieu_de, mo_ta, ma_nhan_vien, ten_nhan_vien, do_uu_tien, ca_lam, han_hoan_thanh, trang_thai) VALUES
('TASK-101', 'Ủ cốt trà đen và trà nhài tươi', 'Nấu 10L trà đen và 5L trà lài chuẩn nhiệt độ 85°C phục vụ ca sáng', 'NV-02', 'Trần Văn Pha Chế', 'cao', 'Ca Sáng (07:00 - 12:00)', '08:00', 'hoan_thanh'),
('TASK-102', 'Nấu trân châu đen & làm Mochi kéo dài', 'Nấu 3 mẻ trân châu hoàng kim và 2 mẻ mochi dẻo mềm đóng hộp giữ ấm', 'NV-02', 'Trần Văn Pha Chế', 'cao', 'Ca Sáng (07:00 - 12:00)', '08:30', 'dang_lam'),
('TASK-103', 'Kiểm tra tem nhãn và giấy in nhiệt POS 80mm', 'Lắp cuộn giấy in mới cho quầy thu ngân và máy pha chế', 'NV-01', 'Lê Thị Thu Ngân', 'trung_binh', 'Ca Sáng (07:00 - 12:00)', '09:00', 'hoan_thanh'),
('TASK-104', 'Kiểm kê kho lạnh và lập phiếu nhập sữa', 'Đối chiếu số lượng sữa thanh trùng DalatMilk và báo quản lý đặt thêm', 'NV-01', 'Lê Thị Thu Ngân', 'trung_binh', 'Ca Chiều (12:00 - 17:00)', '16:00', 'chua_lam'),
('TASK-105', 'Vệ sinh máy dập nắp và bồn rửa quầy bar', 'Lau chùi máy dập nắp tự động, tháo phễu vệ sinh và lau sàn quầy', 'NV-02', 'Trần Văn Pha Chế', 'cao', 'Ca Tối (17:00 - 22:30)', '22:15', 'chua_lam');

INSERT INTO khieu_nai (ma_khieu_nai, ma_hoa_don, ten_khach_hang, so_dien_thoai, loai_khieu_nai, noi_dung, trang_thai, phan_hoi) VALUES
('KN-1001', 'TS-8492', 'Nguyễn Thùy Linh', '0912345678', 'chat_luong', 'Ly Trà Sữa Mochi hôm qua quán quên cho topping dừa nướng dù em đã chọn thêm.', 'pending', ''),
('KN-1002', 'TS-7721', 'Hoàng Anh Tuấn', '0988776655', 'giao_hang', 'Shipper giao hơi trễ 15 phút do trời mưa, nhưng trà sữa vẫn giữ lạnh tốt.', 'resolved', 'Quán đã gọi điện xin lỗi và gửi tặng voucher 20k cho anh Tuấn.');

INSERT INTO tin_nhan_chat (ma_tin_nhan, session_id, nguoi_gui, ten_nguoi_gui, noi_dung) VALUES
('MSG-1', 'general', 'bot', 'Trợ Lý Đô Đô 🧋', 'Xin chào bạn! Trà Sữa ĐÔ ĐÔ hân hạnh phục vụ. Bạn có thể hỏi về các món trà sữa đặc sắc, ưu đãi hôm nay hoặc nhờ hỗ trợ đơn hàng nhé!');

-- Đồng bộ lại sequence sau khi seed dữ liệu có ID tường minh
SELECT setval(pg_get_serial_sequence('tai_khoan', 'id'), COALESCE((SELECT MAX(id) FROM tai_khoan), 1));
SELECT setval(pg_get_serial_sequence('nhan_vien', 'id'), COALESCE((SELECT MAX(id) FROM nhan_vien), 1));
SELECT setval(pg_get_serial_sequence('khach_hang', 'id'), COALESCE((SELECT MAX(id) FROM khach_hang), 1));
SELECT setval(pg_get_serial_sequence('nha_cung_cap', 'id'), COALESCE((SELECT MAX(id) FROM nha_cung_cap), 1));
SELECT setval(pg_get_serial_sequence('san_pham', 'id'), COALESCE((SELECT MAX(id) FROM san_pham), 1));
SELECT setval(pg_get_serial_sequence('topping', 'id'), COALESCE((SELECT MAX(id) FROM topping), 1));
SELECT setval(pg_get_serial_sequence('vouchers', 'id'), COALESCE((SELECT MAX(id) FROM vouchers), 1));
SELECT setval(pg_get_serial_sequence('bai_viet', 'id'), COALESCE((SELECT MAX(id) FROM bai_viet), 1));
SELECT setval(pg_get_serial_sequence('reviews', 'id'), COALESCE((SELECT MAX(id) FROM reviews), 1));
