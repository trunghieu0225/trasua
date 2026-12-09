using Microsoft.EntityFrameworkCore;
using TeaJoy.Api.Models;

namespace TeaJoy.Api.Data;

public static class DbSeeder
{
    // BCrypt hash cho mật khẩu mặc định "123456"
    private const string DemoPasswordHash = "$2a$10$5Ygh58vcQdeMR2eCeYkAgu9O2PeFl9N8qnINdu4X6KS8MPJTryetW";

    public static async Task SeedAsync(AppDbContext db)
    {
        if (!await db.TaiKhoan.AnyAsync())
        {
            db.TaiKhoan.AddRange(
                new TaiKhoan { Id = 1, TenDangNhap = "admin", MatKhauHash = DemoPasswordHash, Email = "admin@dodo.vn", SoDienThoai = "0901234567", VaiTro = "admin", TrangThai = "hoat_dong" },
                new TaiKhoan { Id = 2, TenDangNhap = "thungan", MatKhauHash = DemoPasswordHash, Email = "thungan@dodo.vn", SoDienThoai = "0912345678", VaiTro = "nhan_vien", TrangThai = "hoat_dong" },
                new TaiKhoan { Id = 3, TenDangNhap = "phache", MatKhauHash = DemoPasswordHash, Email = "phache@dodo.vn", SoDienThoai = "0933445566", VaiTro = "nhan_vien", TrangThai = "hoat_dong" },
                new TaiKhoan { Id = 4, TenDangNhap = "phucle", MatKhauHash = DemoPasswordHash, Email = "phucle@gmail.com", SoDienThoai = "0987654321", VaiTro = "khach_hang", TrangThai = "hoat_dong" },
                new TaiKhoan { Id = 5, TenDangNhap = "linhdan", MatKhauHash = DemoPasswordHash, Email = "danlinh@gmail.com", SoDienThoai = "0912345699", VaiTro = "khach_hang", TrangThai = "hoat_dong" },
                new TaiKhoan { Id = 6, TenDangNhap = "minhanh", MatKhauHash = DemoPasswordHash, Email = "minhanh@gmail.com", SoDienThoai = "0978998877", VaiTro = "khach_hang", TrangThai = "hoat_dong" }
            );
            await db.SaveChangesAsync();

            db.NhanVien.AddRange(
                new NhanVien { Id = 1, TaiKhoanId = 1, MaNhanVien = "NV-001", HoTen = "Đỗ Trung Hiếu (Quản Lý)", ChucVu = "Quản Lý Cửa Hàng", Cccd = "079090001122", NgaySinh = new DateTime(1992, 5, 15, 0, 0, 0, DateTimeKind.Utc), GioiTinh = "nam", LuongCoBan = 15000000m, NgayVaoLam = new DateTime(2026, 1, 1, 0, 0, 0, DateTimeKind.Utc), TrangThaiLamViec = "dang_lam" },
                new NhanVien { Id = 2, TaiKhoanId = 2, MaNhanVien = "NV-002", HoTen = "Nguyễn Văn Thu Ngân", ChucVu = "Thu Ngân & Bán Hàng", Cccd = "079195003344", NgaySinh = new DateTime(1998, 8, 20, 0, 0, 0, DateTimeKind.Utc), GioiTinh = "nam", LuongCoBan = 7500000m, NgayVaoLam = new DateTime(2026, 2, 15, 0, 0, 0, DateTimeKind.Utc), TrangThaiLamViec = "dang_lam" },
                new NhanVien { Id = 3, TaiKhoanId = 3, MaNhanVien = "NV-003", HoTen = "Trần Thị Pha Chế", ChucVu = "Nhân Viên Pha Chế", Cccd = "079195005566", NgaySinh = new DateTime(2000, 1, 10, 0, 0, 0, DateTimeKind.Utc), GioiTinh = "nu", LuongCoBan = 8000000m, NgayVaoLam = new DateTime(2026, 3, 1, 0, 0, 0, DateTimeKind.Utc), TrangThaiLamViec = "dang_lam" }
            );

            db.KhachHang.AddRange(
                new KhachHang { Id = 1, TaiKhoanId = 4, HoTen = "Lê Hoàng Phúc", DiaChiMacDinh = "123 Nguyễn Trãi, Q.5, TP.HCM", DiemTichLuy = 320, HangThanhVien = "vang", TongChiTieu = 785000m, SoDonDaMua = 11 },
                new KhachHang { Id = 2, TaiKhoanId = 5, HoTen = "Đặng Linh Đan", DiaChiMacDinh = "45 Hai Bà Trưng, Q.1, TP.HCM", DiemTichLuy = 150, HangThanhVien = "dong", TongChiTieu = 320000m, SoDonDaMua = 5 },
                new KhachHang { Id = 3, TaiKhoanId = 6, HoTen = "Trần Minh Anh", DiaChiMacDinh = "88 Lê Lợi, Q.1, TP.HCM", DiemTichLuy = 560, HangThanhVien = "kim_cuong", TongChiTieu = 1450000m, SoDonDaMua = 22 }
            );
            await db.SaveChangesAsync();
        }

        if (!await db.NhaCungCap.AnyAsync())
        {
            db.NhaCungCap.AddRange(
                new NhaCungCap { Id = 1, MaNcc = "SUP-01", TenNhaCungCap = "Công ty Trà Cao Cương Lâm Đồng", NguoiDaiDien = "Anh Cương", SoDienThoai = "0908889900", Email = "cuongtra@lamdong.vn", DiaChi = "Bảo Lộc, Lâm Đồng", DanhMucNguyenLieu = "Lá trà Ô long nướng, Trà đen Assam, Lục trà nhài", TrangThai = "dang_hop_tac" },
                new NhaCungCap { Id = 2, MaNcc = "SUP-02", TenNhaCungCap = "Sữa Tươi Thanh Trùng DalatMilk", NguoiDaiDien = "Chị Hạnh", SoDienThoai = "0903332211", Email = "hanh@dalatmilk.vn", DiaChi = "Đà Lạt, Lâm Đồng", DanhMucNguyenLieu = "Sữa tươi thanh trùng, Kem béo, Bơ phô mai", TrangThai = "dang_hop_tac" },
                new NhaCungCap { Id = 3, MaNcc = "SUP-03", TenNhaCungCap = "Nhà cung cấp Topping & Bao bì Tân Phú", NguoiDaiDien = "Anh Thắng", SoDienThoai = "0977112233", Email = "thang@tanphupack.vn", DiaChi = "Tân Phú, TP.HCM", DanhMucNguyenLieu = "Trân châu hoàng kim, Cốc giấy, Ống hút sinh học", TrangThai = "dang_hop_tac" }
            );
            await db.SaveChangesAsync();
        }

        if (!await db.SanPham.AnyAsync())
        {
            db.SanPham.AddRange(
                new SanPham { Id = 1, MaSku = "TS-01", NhaCungCapId = 1, DanhMuc = "mochi", TenSanPham = "Hồng Trà Mochi Kéo Dài", MoTa = "Món Signature trứ danh của Đô Đô với lớp topping Mochi dẻo quánh kéo dài độc quyền kết hợp nền hồng trà sữa thơm bùi chuẩn vị.", GiaGoc = 25000m, GiaKhuyenMai = 35000m, HinhAnhUrl = "images/products/hong-tra-mochi-keo-dai.jpg", SoLuongTon = 100, DaBan = 3420, DanhGiaTb = 5.0m, TrangThai = true },
                new SanPham { Id = 2, MaSku = "TS-02", NhaCungCapId = 1, DanhMuc = "mochi", TenSanPham = "Matcha Mochi Kéo Dài", MoTa = "Matcha thanh mát nguyên chất nhập khẩu quyện cùng sữa béo và lớp mochi dẻo mềm kéo sợi dai ngọt thơm lừng.", GiaGoc = 25000m, GiaKhuyenMai = 35000m, HinhAnhUrl = "images/products/matcha-mochi-keo-dai.jpg", SoLuongTon = 85, DaBan = 2280, DanhGiaTb = 4.9m, TrangThai = true },
                new SanPham { Id = 3, MaSku = "TS-03", NhaCungCapId = 1, DanhMuc = "mochi", TenSanPham = "Sữa Tươi Đường Đen Mochi Kéo Dài", MoTa = "Sữa tươi thanh trùng béo ngậy sốt đường đen đậm vị cùng lớp mochi dẻo dai béo ngậy gây nghiện ngay ngụm đầu tiên.", GiaGoc = 25000m, GiaKhuyenMai = 35000m, HinhAnhUrl = "images/products/sua-tuoi-duong-den-mochi.jpg", SoLuongTon = 90, DaBan = 2750, DanhGiaTb = 4.9m, TrangThai = true },
                new SanPham { Id = 4, MaSku = "TS-04", NhaCungCapId = 1, DanhMuc = "mochi", TenSanPham = "Ô Long Mochi Kéo Dài", MoTa = "Trà Ô long nhài thanh thoát phối cùng mochi dẻo quánh kéo dài đặc trưng Đô Đô thơm lừng hấp dẫn.", GiaGoc = 25000m, GiaKhuyenMai = 35000m, HinhAnhUrl = "images/products/olong-nhai-sua-dodo.jpg", SoLuongTon = 75, DaBan = 1320, DanhGiaTb = 4.8m, TrangThai = true },
                new SanPham { Id = 5, MaSku = "TS-05", NhaCungCapId = 1, DanhMuc = "mochi-lanh", TenSanPham = "Matcha Mochi Nếp Lạnh", MoTa = "Vị matcha thanh mát kết hợp cùng mochi nếp lạnh dẻo quánh nhai mát lạnh cực cuốn.", GiaGoc = 25000m, GiaKhuyenMai = 35000m, HinhAnhUrl = "images/products/matcha-mochi-nep-lanh.jpg", SoLuongTon = 70, DaBan = 1650, DanhGiaTb = 4.8m, TrangThai = true },
                new SanPham { Id = 6, MaSku = "TS-06", NhaCungCapId = 1, DanhMuc = "mochi-lanh", TenSanPham = "Socola Mochi Nếp Lạnh", MoTa = "Vị cacao socola đậm đà hòa quyện cùng mochi nếp lạnh dẻo quánh mềm tan trong miệng.", GiaGoc = 25000m, GiaKhuyenMai = 35000m, HinhAnhUrl = "images/products/socola-mochi-nep-lanh.jpg", SoLuongTon = 65, DaBan = 1420, DanhGiaTb = 4.8m, TrangThai = true },
                new SanPham { Id = 7, MaSku = "TS-07", NhaCungCapId = 1, DanhMuc = "tiramisu", TenSanPham = "Hồng Trà Tiramisu Ovaltine", MoTa = "Hồng trà sữa thơm phức phủ lớp kem Tiramisu phô mai béo mặn chuẩn Ý và rắc bột Ovaltine giòn rụm trên bề mặt.", GiaGoc = 25000m, GiaKhuyenMai = 35000m, HinhAnhUrl = "images/products/hong-tra-tiramisu-ovaltine.jpg", SoLuongTon = 95, DaBan = 1980, DanhGiaTb = 4.9m, TrangThai = true },
                new SanPham { Id = 8, MaSku = "TS-08", NhaCungCapId = 1, DanhMuc = "tiramisu", TenSanPham = "Matcha Tiramisu Ovaltine", MoTa = "Vị chát dịu của matcha phối cùng kem Tiramisu béo mặn và vụn Ovaltine thơm lừng đánh thức vị giác.", GiaGoc = 25000m, GiaKhuyenMai = 35000m, HinhAnhUrl = "images/products/matcha-tiramisu-ovaltine.jpg", SoLuongTon = 60, DaBan = 1420, DanhGiaTb = 4.8m, TrangThai = true },
                new SanPham { Id = 9, MaSku = "TS-09", NhaCungCapId = 1, DanhMuc = "tiramisu", TenSanPham = "Socola Tiramisu Ovaltine", MoTa = "Socola béo đậm kết hợp kem Tiramisu mặn ngọt và lớp bột Ovaltine giòn thơm nức mũi.", GiaGoc = 25000m, GiaKhuyenMai = 35000m, HinhAnhUrl = "images/products/socola-tiramisu-ovaltine.jpg", SoLuongTon = 85, DaBan = 2150, DanhGiaTb = 4.9m, TrangThai = true },
                new SanPham { Id = 10, MaSku = "TS-10", NhaCungCapId = 1, DanhMuc = "tiramisu", TenSanPham = "Ô Long Nhài Sữa Tiramisu", MoTa = "Olong nhài thanh tao hòa cùng sữa tươi và kem Tiramisu phô mai béo ngậy Ovaltine.", GiaGoc = 25000m, GiaKhuyenMai = 35000m, HinhAnhUrl = "images/products/olong-nhai-sua-dodo.jpg", SoLuongTon = 70, DaBan = 1100, DanhGiaTb = 4.8m, TrangThai = true },
                new SanPham { Id = 11, MaSku = "TS-11", NhaCungCapId = 1, DanhMuc = "tra-sua", TenSanPham = "Trà Sữa Đô Đô Truyền Thống", MoTa = "Vị trà sữa nguyên bản Đô Đô thơm nồng đượm vị lá trà, béo ngậy vừa vặn với mức giá sinh viên chỉ 21K.", GiaGoc = 21000m, GiaKhuyenMai = null, HinhAnhUrl = "images/products/tra-sua-dodo-truyen-thong.jpg", SoLuongTon = 150, DaBan = 4120, DanhGiaTb = 4.9m, TrangThai = true },
                new SanPham { Id = 12, MaSku = "TS-12", NhaCungCapId = 1, DanhMuc = "tra-sua", TenSanPham = "Ô Long Nhài Sữa Đô Đô", MoTa = "Trà Olong thanh khiết quyện cùng hương hoa nhài thơm thoang thoảng và sữa béo thanh tao.", GiaGoc = 25000m, GiaKhuyenMai = null, HinhAnhUrl = "images/products/olong-nhai-sua-dodo.jpg", SoLuongTon = 80, DaBan = 2310, DanhGiaTb = 4.9m, TrangThai = true },
                new SanPham { Id = 13, MaSku = "TS-13", NhaCungCapId = 1, DanhMuc = "tra-sua", TenSanPham = "Trà Sữa Socola Đậm Đà", MoTa = "Cacao nguyên chất hòa cùng sữa thơm nồng đậm đà, vị ngọt đắng quyến rũ.", GiaGoc = 23000m, GiaKhuyenMai = null, HinhAnhUrl = "images/products/tra-sua-socola-dam-da.jpg", SoLuongTon = 70, DaBan = 1350, DanhGiaTb = 4.7m, TrangThai = true },
                new SanPham { Id = 14, MaSku = "TS-14", NhaCungCapId = 1, DanhMuc = "tra-sua", TenSanPham = "Trà Sữa Matcha Nguyên Chất", MoTa = "Matcha nguyên chất Nhật Bản hòa cùng sữa tươi thanh trùng béo nhẹ thơm ngon thanh mát.", GiaGoc = 25000m, GiaKhuyenMai = null, HinhAnhUrl = "images/products/matcha-mochi-keo-dai.jpg", SoLuongTon = 80, DaBan = 1580, DanhGiaTb = 4.8m, TrangThai = true },
                new SanPham { Id = 15, MaSku = "TS-15", NhaCungCapId = 1, DanhMuc = "tra-sua", TenSanPham = "Sữa Tươi Trân Châu Đường Đen", MoTa = "Sữa tươi thanh trùng béo ngậy quyện vị caramel đường đen ngọt đậm cùng trân châu đen dẻo bùi.", GiaGoc = 25000m, GiaKhuyenMai = null, HinhAnhUrl = "images/products/sua-tuoi-duong-den-mochi.jpg", SoLuongTon = 100, DaBan = 2100, DanhGiaTb = 4.9m, TrangThai = true },
                new SanPham { Id = 16, MaSku = "TS-16", NhaCungCapId = 1, DanhMuc = "cookies", TenSanPham = "Hồng Trà Sữa Cookies", MoTa = "Hồng trà sữa đậm đà rắc vụn bánh cookies giòn rụm tạo cảm giác nhai vui miệng thích thú.", GiaGoc = 25000m, GiaKhuyenMai = 35000m, HinhAnhUrl = "images/products/hong-tra-sua-cookies.jpg", SoLuongTon = 75, DaBan = 1780, DanhGiaTb = 4.8m, TrangThai = true },
                new SanPham { Id = 17, MaSku = "TS-17", NhaCungCapId = 1, DanhMuc = "cookies", TenSanPham = "Socola Cookies Đậm Vị", MoTa = "Trà sữa socola đậm đà rắc vụn bánh cookies giòn thơm tạo lớp phủ ngọt ngào hấp dẫn.", GiaGoc = 25000m, GiaKhuyenMai = 35000m, HinhAnhUrl = "images/products/hong-tra-sua-cookies.jpg", SoLuongTon = 60, DaBan = 980, DanhGiaTb = 4.7m, TrangThai = true },
                new SanPham { Id = 18, MaSku = "TS-18", NhaCungCapId = 1, DanhMuc = "cookies", TenSanPham = "Matcha Cookies Thơm Bùi", MoTa = "Matcha thanh mát hòa cùng vụn cookies thơm bùi giòn tan tạo sự kết hợp tuyệt vời.", GiaGoc = 25000m, GiaKhuyenMai = 35000m, HinhAnhUrl = "images/products/hong-tra-sua-cookies.jpg", SoLuongTon = 65, DaBan = 850, DanhGiaTb = 4.7m, TrangThai = true },
                new SanPham { Id = 19, MaSku = "TS-19", NhaCungCapId = 1, DanhMuc = "matcha-special", TenSanPham = "Matcha Kem Pink Caramel", MoTa = "Matcha nguyên chất xay mịn kết hợp lớp kem caramel hồng đặc biệt béo ngậy thơm lừng.", GiaGoc = 35000m, GiaKhuyenMai = null, HinhAnhUrl = "images/products/matcha-tiramisu-ovaltine.jpg", SoLuongTon = 50, DaBan = 620, DanhGiaTb = 4.9m, TrangThai = true },
                new SanPham { Id = 20, MaSku = "TS-20", NhaCungCapId = 1, DanhMuc = "matcha-special", TenSanPham = "Matcha Trân Châu Bạch Ngọc", MoTa = "Matcha thanh mát kết hợp trân châu bạch ngọc trong suốt dẻo mướt đẹp mắt tinh tế.", GiaGoc = 30000m, GiaKhuyenMai = null, HinhAnhUrl = "images/products/matcha-mochi-nep-lanh.jpg", SoLuongTon = 60, DaBan = 780, DanhGiaTb = 4.8m, TrangThai = true },
                new SanPham { Id = 21, MaSku = "TC-01", NhaCungCapId = 1, DanhMuc = "tra-trai-cay", TenSanPham = "Trà Xoài Đào Thanh Mát", MoTa = "Hương vị trà xoài nhiệt đới kết hợp cốt đào thơm lừng mang đến cảm giác sảng khoái mát lạnh.", GiaGoc = 23000m, GiaKhuyenMai = null, HinhAnhUrl = "images/products/tra-xoai-dao-thanh-mat.jpg", SoLuongTon = 90, DaBan = 1560, DanhGiaTb = 4.9m, TrangThai = true },
                new SanPham { Id = 22, MaSku = "TC-02", NhaCungCapId = 1, DanhMuc = "tra-trai-cay", TenSanPham = "Trà Mơ Xanh Muối", MoTa = "Trà mơ xanh chua ngọt đậm vị chấm phá chút vị mặn thanh độc đáo giải nhiệt tức thì.", GiaGoc = 23000m, GiaKhuyenMai = null, HinhAnhUrl = "images/products/tra-mo-xanh-muoi.jpg", SoLuongTon = 70, DaBan = 1180, DanhGiaTb = 4.7m, TrangThai = true },
                new SanPham { Id = 23, MaSku = "TC-03", NhaCungCapId = 1, DanhMuc = "tra-trai-cay", TenSanPham = "Trà Khế Thạch Đào", MoTa = "Vị chua thanh dịu ngọt từ trái khế mọng nước hòa quyện cùng thạch đào giòn sần sật đã khát ngày hè.", GiaGoc = 23000m, GiaKhuyenMai = null, HinhAnhUrl = "images/products/tra-khe-thach-dao.png", SoLuongTon = 90, DaBan = 1340, DanhGiaTb = 4.8m, TrangThai = true },
                new SanPham { Id = 24, MaSku = "TC-04", NhaCungCapId = 1, DanhMuc = "tra-trai-cay", TenSanPham = "Trà Chanh Thơm Thạch Đào", MoTa = "Vị chanh vàng thơm mát kết hợp vị dứa nhiệt đới và thạch đào giòn thơm sảng khoái.", GiaGoc = 23000m, GiaKhuyenMai = null, HinhAnhUrl = "images/products/tra-chanh-thom-thach-dao.png", SoLuongTon = 80, DaBan = 1220, DanhGiaTb = 4.8m, TrangThai = true }
            );
            await db.SaveChangesAsync();
        }

        if (!await db.Topping.AnyAsync())
        {
            db.Topping.AddRange(
                new Topping { Id = 1, MaTopping = "top-1", TenTopping = "Mochi Kéo Dài (Signature Đô Đô)", GiaThem = 6000m, HinhAnhUrl = "images/toppings/mochi-keo-dai.jpg", TrangThai = true },
                new Topping { Id = 2, MaTopping = "top-2", TenTopping = "Mochi Nếp Lạnh Dẻo", GiaThem = 6000m, HinhAnhUrl = "images/toppings/mochi-nep-lanh.png", TrangThai = true },
                new Topping { Id = 3, MaTopping = "top-3", TenTopping = "Kem Tiramisu Phô Mai", GiaThem = 8000m, HinhAnhUrl = "images/toppings/kem-tiramisu.png", TrangThai = true },
                new Topping { Id = 4, MaTopping = "top-4", TenTopping = "Vụn Kẹo Ovaltine Giòn Rụm", GiaThem = 5000m, HinhAnhUrl = "images/toppings/vun-cookies.jpg", TrangThai = true },
                new Topping { Id = 5, MaTopping = "top-5", TenTopping = "Vụn Bánh Cookies Thơm Bùi", GiaThem = 5000m, HinhAnhUrl = "images/toppings/vun-cookies.jpg", TrangThai = true },
                new Topping { Id = 6, MaTopping = "top-6", TenTopping = "Trân Châu Đen Dẻo", GiaThem = 5000m, HinhAnhUrl = "images/toppings/tran-chau-den.jpg", TrangThai = true },
                new Topping { Id = 7, MaTopping = "top-7", TenTopping = "Trân Châu Hoàng Kim / Bạch Ngọc", GiaThem = 5000m, HinhAnhUrl = "images/toppings/tran-chau-trang.jpg", TrangThai = true },
                new Topping { Id = 8, MaTopping = "top-8", TenTopping = "Pudding Trứng Mịn Dẻo", GiaThem = 5000m, HinhAnhUrl = "images/toppings/pudding-trung.jpg", TrangThai = true },
                new Topping { Id = 9, MaTopping = "top-9", TenTopping = "Thạch Đào Giòn / Thạch Thủy Tinh", GiaThem = 5000m, HinhAnhUrl = "images/toppings/tran-chau-trang.jpg", TrangThai = true },
                new Topping { Id = 10, MaTopping = "top-10", TenTopping = "Kem Sữa Macchiato", GiaThem = 8000m, HinhAnhUrl = "images/toppings/kem-sua.jpg", TrangThai = true }
            );
            await db.SaveChangesAsync();
        }

        if (!await db.Vouchers.AnyAsync())
        {
            var start = new DateTime(2026, 1, 1, 0, 0, 0, DateTimeKind.Utc);
            var end = new DateTime(2026, 12, 31, 23, 59, 59, DateTimeKind.Utc);
            db.Vouchers.AddRange(
                new Voucher { Id = 1, MaVoucher = "BANMOI10", LoaiGiam = "phan_tram", GiaTriGiam = 10m, GiamToiDa = 20000m, DonHangToiThieu = 50000m, SoLuongPhatHanh = 1000, SoLuongDaDung = 142, NgayBatDau = start, NgayKetThuc = end, MoTa = "Giảm 10% cho bạn mới", TrangThai = true },
                new Voucher { Id = 2, MaVoucher = "FREESHIP", LoaiGiam = "tien_mat", GiaTriGiam = 15000m, GiamToiDa = null, DonHangToiThieu = 80000m, SoLuongPhatHanh = 2000, SoLuongDaDung = 560, NgayBatDau = start, NgayKetThuc = end, MoTa = "Miễn phí vận chuyển 15k", TrangThai = true },
                new Voucher { Id = 3, MaVoucher = "DODO20", LoaiGiam = "tien_mat", GiaTriGiam = 20000m, GiamToiDa = null, DonHangToiThieu = 100000m, SoLuongPhatHanh = 500, SoLuongDaDung = 89, NgayBatDau = start, NgayKetThuc = end, MoTa = "Giảm ngay 20.000đ cho đơn từ 100k", TrangThai = true },
                new Voucher { Id = 4, MaVoucher = "UPSIZET4", LoaiGiam = "tien_mat", GiaTriGiam = 6000m, GiamToiDa = null, DonHangToiThieu = 25000m, SoLuongPhatHanh = 1000, SoLuongDaDung = 0, NgayBatDau = start, NgayKetThuc = end, MoTa = "Ưu đãi Thứ 4: Free Upsize Size M lên Size L", TrangThai = true }
            );
            await db.SaveChangesAsync();
        }

        if (!await db.BaiViet.AnyAsync())
        {
            db.BaiViet.Add(new BaiViet
            {
                Id = 1,
                TacGiaId = 1,
                TieuDe = "Bí Quyết Chọn Lá Trà Ô Long Chuẩn Vị Tại Bảo Lộc",
                Slug = "bi-quyet-chon-la-tra-o-long",
                LoaiBaiViet = "tin_tuc",
                AnhDaiDien = "https://images.unsplash.com/photo-1558857563-b37fcdd72460?auto=format&fit=crop&w=1200&q=80",
                TomTat = "Khám phá quy trình thu hái búp trà 1 tôm 2 lá...",
                NoiDung = "<p>Chi tiết bài viết giới thiệu về nguồn gốc lá trà tự nhiên...</p>",
                TrangThai = "xuat_ban"
            });
            await db.SaveChangesAsync();
        }

        if (!await db.Reviews.AnyAsync())
        {
            db.Reviews.AddRange(
                new Review { Id = 1, KhachHangId = 1, SanPhamId = 1, SoSao = 5, NoiDung = "Trà sữa hồng trà mochi đỉnh của chóp luôn, lớp mochi kéo dài dẻo quánh nhai siêu cuốn! Giá 25k quá hời.", PhanHoiAdmin = "Cảm ơn bạn Phúc nhiều nha! Đô Đô rất vui vì bạn yêu thích món signature Mochi Kéo Dài độc quyền của quán ạ ❤️", TrangThaiHienThi = true },
                new Review { Id = 2, KhachHangId = 2, SanPhamId = 1, SoSao = 4, NoiDung = "Trà sữa thơm béo, mochi ngon nhưng hôm nay giao hàng hơi lâu tầm 35 phút đá bị tan bớt chút.", PhanHoiAdmin = "Đô Đô chân thành xin lỗi bạn Đan về sự chậm trễ trong khâu giao hàng giờ cao điểm ạ!", TrangThaiHienThi = true },
                new Review { Id = 3, KhachHangId = 3, SanPhamId = 2, SoSao = 5, NoiDung = "Matcha đậm vị chuẩn Nhật, không bị ngọt gắt, mochi kéo dài bùi bùi chấm 10/10.", TrangThaiHienThi = true },
                new Review { Id = 4, KhachHangId = 1, SanPhamId = 3, SoSao = 5, NoiDung = "Sữa tươi đường đen mochi ngon nhức nách, trân châu mềm dẻo. Sẽ ủng hộ quán dài dài!", TrangThaiHienThi = true },
                new Review { Id = 5, KhachHangId = 2, SanPhamId = 7, SoSao = 3, NoiDung = "Hồng trà tiramisu lớp phô mai béo ngon nhưng vụn ovaltine hơi ít so với hình chụp menu.", TrangThaiHienThi = true }
            );
            await db.SaveChangesAsync();
        }

        if (!await db.NhiemVuNhanVien.AnyAsync())
        {
            db.NhiemVuNhanVien.AddRange(
                new NhiemVuNhanVien { MaNhiemVu = "TASK-101", TieuDe = "Ủ cốt trà đen và trà nhài tươi", MoTa = "Nấu 10L trà đen và 5L trà lài chuẩn nhiệt độ 85°C phục vụ ca sáng", MaNhanVien = "NV-02", TenNhanVien = "Trần Văn Pha Chế", DoUuTien = "cao", CaLam = "Ca Sáng (07:00 - 12:00)", HanHoanThanh = "08:00", TrangThai = "hoan_thanh" },
                new NhiemVuNhanVien { MaNhiemVu = "TASK-102", TieuDe = "Nấu trân châu đen & làm Mochi kéo dài", MoTa = "Nấu 3 mẻ trân châu hoàng kim và 2 mẻ mochi dẻo mềm đóng hộp giữ ấm", MaNhanVien = "NV-02", TenNhanVien = "Trần Văn Pha Chế", DoUuTien = "cao", CaLam = "Ca Sáng (07:00 - 12:00)", HanHoanThanh = "08:30", TrangThai = "dang_lam" },
                new NhiemVuNhanVien { MaNhiemVu = "TASK-103", TieuDe = "Kiểm tra tem nhãn và giấy in nhiệt POS 80mm", MoTa = "Lắp cuộn giấy in mới cho quầy thu ngân và máy pha chế", MaNhanVien = "NV-01", TenNhanVien = "Lê Thị Thu Ngân", DoUuTien = "trung_binh", CaLam = "Ca Sáng (07:00 - 12:00)", HanHoanThanh = "09:00", TrangThai = "hoan_thanh" },
                new NhiemVuNhanVien { MaNhiemVu = "TASK-104", TieuDe = "Kiểm kê kho lạnh và lập phiếu nhập sữa", MoTa = "Đối chiếu số lượng sữa thanh trùng DalatMilk và báo quản lý đặt thêm", MaNhanVien = "NV-01", TenNhanVien = "Lê Thị Thu Ngân", DoUuTien = "trung_binh", CaLam = "Ca Chiều (12:00 - 17:00)", HanHoanThanh = "16:00", TrangThai = "chua_lam" },
                new NhiemVuNhanVien { MaNhiemVu = "TASK-105", TieuDe = "Vệ sinh máy dập nắp và bồn rửa quầy bar", MoTa = "Lau chùi máy dập nắp tự động, tháo phễu vệ sinh và lau sàn quầy", MaNhanVien = "NV-02", TenNhanVien = "Trần Văn Pha Chế", DoUuTien = "cao", CaLam = "Ca Tối (17:00 - 22:30)", HanHoanThanh = "22:15", TrangThai = "chua_lam" }
            );
            await db.SaveChangesAsync();
        }

        if (!await db.KhieuNai.AnyAsync())
        {
            db.KhieuNai.AddRange(
                new KhieuNai { MaKhieuNai = "KN-1001", MaHoaDon = "TS-8492", TenKhachHang = "Nguyễn Thùy Linh", SoDienThoai = "0912345678", LoaiKhieuNai = "chat_luong", NoiDung = "Ly Trà Sữa Mochi hôm qua quán quên cho topping dừa nướng dù em đã chọn thêm.", TrangThai = "pending", PhanHoi = "" },
                new KhieuNai { MaKhieuNai = "KN-1002", MaHoaDon = "TS-7721", TenKhachHang = "Hoàng Anh Tuấn", SoDienThoai = "0988776655", LoaiKhieuNai = "giao_hang", NoiDung = "Shipper giao hơi trễ 15 phút do trời mưa, nhưng trà sữa vẫn giữ lạnh tốt.", TrangThai = "resolved", PhanHoi = "Quán đã gọi điện xin lỗi và gửi tặng voucher 20k cho anh Tuấn." }
            );
            await db.SaveChangesAsync();
        }

        if (!await db.TinNhanChat.AnyAsync())
        {
            db.TinNhanChat.Add(new TinNhanChat
            {
                MaTinNhan = "MSG-1",
                SessionId = "general",
                NguoiGui = "bot",
                TenNguoiGui = "Trợ Lý Đô Đô 🧋",
                NoiDung = "Xin chào bạn! Trà Sữa ĐÔ ĐÔ hân hạnh phục vụ. Bạn có thể hỏi về các món trà sữa đặc sắc, ưu đãi hôm nay hoặc nhờ hỗ trợ đơn hàng nhé!"
            });
            await db.SaveChangesAsync();
        }

        if (db.Database.IsNpgsql())
        {
            await db.Database.ExecuteSqlRawAsync(@"
                SELECT setval(pg_get_serial_sequence('tai_khoan', 'id'), COALESCE((SELECT MAX(id) FROM tai_khoan), 1));
                SELECT setval(pg_get_serial_sequence('nhan_vien', 'id'), COALESCE((SELECT MAX(id) FROM nhan_vien), 1));
                SELECT setval(pg_get_serial_sequence('khach_hang', 'id'), COALESCE((SELECT MAX(id) FROM khach_hang), 1));
                SELECT setval(pg_get_serial_sequence('nha_cung_cap', 'id'), COALESCE((SELECT MAX(id) FROM nha_cung_cap), 1));
                SELECT setval(pg_get_serial_sequence('san_pham', 'id'), COALESCE((SELECT MAX(id) FROM san_pham), 1));
                SELECT setval(pg_get_serial_sequence('topping', 'id'), COALESCE((SELECT MAX(id) FROM topping), 1));
                SELECT setval(pg_get_serial_sequence('vouchers', 'id'), COALESCE((SELECT MAX(id) FROM vouchers), 1));
                SELECT setval(pg_get_serial_sequence('bai_viet', 'id'), COALESCE((SELECT MAX(id) FROM bai_viet), 1));
                SELECT setval(pg_get_serial_sequence('reviews', 'id'), COALESCE((SELECT MAX(id) FROM reviews), 1));
            ");
        }
    }
}
