using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace TeaJoy.Api.Models;

[Table("bai_viet")]
public class BaiViet
{
    [Key]
    [Column("id")]
    public long Id { get; set; }

    [Column("tac_gia_id")]
    public long TacGiaId { get; set; } = 1;

    [Required, MaxLength(255)]
    [Column("tieu_de")]
    public string TieuDe { get; set; } = string.Empty;

    [Required, MaxLength(255)]
    [Column("slug")]
    public string Slug { get; set; } = string.Empty;

    [MaxLength(30)]
    [Column("loai_bai_viet")]
    public string LoaiBaiViet { get; set; } = "tin_tuc";

    [MaxLength(500)]
    [Column("anh_dai_dien")]
    public string? AnhDaiDien { get; set; }

    [Column("tom_tat")]
    public string? TomTat { get; set; }

    [Column("noi_dung")]
    public string? NoiDung { get; set; }

    [Column("luot_xem")]
    public int LuotXem { get; set; }

    [MaxLength(20)]
    [Column("trang_thai")]
    public string TrangThai { get; set; } = "xuat_ban";

    [Column("ngay_dang")]
    public DateTime NgayDang { get; set; } = DateTime.UtcNow;

    [Column("ngay_cap_nhat")]
    public DateTime NgayCapNhat { get; set; } = DateTime.UtcNow;
}

[Table("reviews")]
public class Review
{
    [Key]
    [Column("id")]
    public long Id { get; set; }

    [Column("khach_hang_id")]
    public long KhachHangId { get; set; }

    [Column("san_pham_id")]
    public long SanPhamId { get; set; }

    [Column("hoa_don_id")]
    public long? HoaDonId { get; set; }

    [Column("so_sao")]
    public short SoSao { get; set; } = 5;

    [Column("noi_dung")]
    public string? NoiDung { get; set; }

    [Column("hinh_anh_kem_theo", TypeName = "jsonb")]
    public string? HinhAnhKemTheo { get; set; }

    [Column("phan_hoi_admin")]
    public string? PhanHoiAdmin { get; set; }

    [Column("trang_thai_hien_thi")]
    public bool TrangThaiHienThi { get; set; } = true;

    [Column("ngay_tao")]
    public DateTime NgayTao { get; set; } = DateTime.UtcNow;

    public KhachHang? KhachHang { get; set; }
    public SanPham? SanPham { get; set; }
}

[Table("thong_bao")]
public class ThongBao
{
    [Key]
    [Column("id")]
    public long Id { get; set; }

    [Required, MaxLength(50)]
    [Column("ma_thong_bao")]
    public string MaThongBao { get; set; } = string.Empty;

    [MaxLength(30)]
    [Column("ma_hoa_don")]
    public string? MaHoaDon { get; set; }

    [MaxLength(100)]
    [Column("ten_khach_hang")]
    public string TenKhachHang { get; set; } = "Khách Hàng";

    [MaxLength(20)]
    [Column("sdt_khach_hang")]
    public string? SdtKhachHang { get; set; }

    [Column("so_tien", TypeName = "numeric(12,2)")]
    public decimal SoTien { get; set; }

    [MaxLength(120)]
    [Column("ngan_hang")]
    public string? NganHang { get; set; }

    [MaxLength(50)]
    [Column("so_tai_khoan")]
    public string? SoTaiKhoan { get; set; }

    [MaxLength(100)]
    [Column("ten_tai_khoan")]
    public string? TenTaiKhoan { get; set; }

    [Column("noi_dung")]
    public string? NoiDung { get; set; }

    [MaxLength(10)]
    [Column("trang_thai")]
    public string TrangThai { get; set; } = "unread";

    [Column("ngay_tao")]
    public DateTime NgayTao { get; set; } = DateTime.UtcNow;
}

[Table("nhiem_vu_nhan_vien")]
public class NhiemVuNhanVien
{
    [Key]
    [Column("id")]
    public long Id { get; set; }

    [Required, MaxLength(30)]
    [Column("ma_nhiem_vu")]
    public string MaNhiemVu { get; set; } = string.Empty;

    [Required, MaxLength(200)]
    [Column("tieu_de")]
    public string TieuDe { get; set; } = string.Empty;

    [Column("mo_ta")]
    public string? MoTa { get; set; }

    [MaxLength(30)]
    [Column("ma_nhan_vien")]
    public string? MaNhanVien { get; set; }

    [MaxLength(100)]
    [Column("ten_nhan_vien")]
    public string? TenNhanVien { get; set; }

    [MaxLength(20)]
    [Column("do_uu_tien")]
    public string DoUuTien { get; set; } = "trung_binh";

    [MaxLength(100)]
    [Column("ca_lam")]
    public string? CaLam { get; set; }

    [MaxLength(20)]
    [Column("han_hoan_thanh")]
    public string? HanHoanThanh { get; set; }

    [MaxLength(20)]
    [Column("trang_thai")]
    public string TrangThai { get; set; } = "chua_lam";

    [Column("ngay_tao")]
    public DateTime NgayTao { get; set; } = DateTime.UtcNow;

    [Column("ngay_cap_nhat")]
    public DateTime NgayCapNhat { get; set; } = DateTime.UtcNow;
}

[Table("khieu_nai")]
public class KhieuNai
{
    [Key]
    [Column("id")]
    public long Id { get; set; }

    [Required, MaxLength(30)]
    [Column("ma_khieu_nai")]
    public string MaKhieuNai { get; set; } = string.Empty;

    [MaxLength(30)]
    [Column("ma_hoa_don")]
    public string? MaHoaDon { get; set; }

    [MaxLength(100)]
    [Column("ten_khach_hang")]
    public string TenKhachHang { get; set; } = "Khách Hàng";

    [MaxLength(20)]
    [Column("so_dien_thoai")]
    public string? SoDienThoai { get; set; }

    [MaxLength(50)]
    [Column("loai_khieu_nai")]
    public string LoaiKhieuNai { get; set; } = "chat_luong";

    [Required]
    [Column("noi_dung")]
    public string NoiDung { get; set; } = string.Empty;

    [MaxLength(20)]
    [Column("trang_thai")]
    public string TrangThai { get; set; } = "pending";

    [Column("phan_hoi")]
    public string? PhanHoi { get; set; }

    [Column("ngay_tao")]
    public DateTime NgayTao { get; set; } = DateTime.UtcNow;

    [Column("ngay_cap_nhat")]
    public DateTime NgayCapNhat { get; set; } = DateTime.UtcNow;
}

[Table("tin_nhan_chat")]
public class TinNhanChat
{
    [Key]
    [Column("id")]
    public long Id { get; set; }

    [Required, MaxLength(50)]
    [Column("ma_tin_nhan")]
    public string MaTinNhan { get; set; } = string.Empty;

    [Required, MaxLength(100)]
    [Column("session_id")]
    public string SessionId { get; set; } = "general";

    [MaxLength(20)]
    [Column("nguoi_gui")]
    public string NguoiGui { get; set; } = "customer";

    [MaxLength(100)]
    [Column("ten_nguoi_gui")]
    public string? TenNguoiGui { get; set; }

    [Required]
    [Column("noi_dung")]
    public string NoiDung { get; set; } = string.Empty;

    [Column("ngay_tao")]
    public DateTime NgayTao { get; set; } = DateTime.UtcNow;
}
