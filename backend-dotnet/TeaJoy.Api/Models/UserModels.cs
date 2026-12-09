using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace TeaJoy.Api.Models;

[Table("tai_khoan")]
public class TaiKhoan
{
    [Key]
    [Column("id")]
    public long Id { get; set; }

    [Required, MaxLength(50)]
    [Column("ten_dang_nhap")]
    public string TenDangNhap { get; set; } = string.Empty;

    [Required, MaxLength(255)]
    [Column("mat_khau_hash")]
    public string MatKhauHash { get; set; } = string.Empty;

    [MaxLength(100)]
    [Column("email")]
    public string? Email { get; set; }

    [Required, MaxLength(15)]
    [Column("so_dien_thoai")]
    public string SoDienThoai { get; set; } = string.Empty;

    [Required, MaxLength(20)]
    [Column("vai_tro")]
    public string VaiTro { get; set; } = "khach_hang";

    [Required, MaxLength(20)]
    [Column("trang_thai")]
    public string TrangThai { get; set; } = "hoat_dong";

    [Column("refresh_token")]
    public string? RefreshToken { get; set; }

    [Column("lan_dang_nhap_cuoi")]
    public DateTime? LanDangNhapCuoi { get; set; }

    [Column("ngay_tao")]
    public DateTime NgayTao { get; set; } = DateTime.UtcNow;

    [Column("ngay_cap_nhat")]
    public DateTime NgayCapNhat { get; set; } = DateTime.UtcNow;

    public NhanVien? NhanVien { get; set; }
    public KhachHang? KhachHang { get; set; }
}

[Table("nhan_vien")]
public class NhanVien
{
    [Key]
    [Column("id")]
    public long Id { get; set; }

    [Column("tai_khoan_id")]
    public long TaiKhoanId { get; set; }

    [Required, MaxLength(20)]
    [Column("ma_nhan_vien")]
    public string MaNhanVien { get; set; } = string.Empty;

    [Required, MaxLength(100)]
    [Column("ho_ten")]
    public string HoTen { get; set; } = string.Empty;

    [Required, MaxLength(50)]
    [Column("chuc_vu")]
    public string ChucVu { get; set; } = string.Empty;

    [MaxLength(20)]
    [Column("cccd")]
    public string? Cccd { get; set; }

    [Column("ngay_sinh")]
    public DateTime? NgaySinh { get; set; }

    [MaxLength(10)]
    [Column("gioi_tinh")]
    public string GioiTinh { get; set; } = "nam";

    [MaxLength(255)]
    [Column("dia_chi")]
    public string? DiaChi { get; set; }

    [Column("luong_co_ban", TypeName = "numeric(12,2)")]
    public decimal LuongCoBan { get; set; }

    [Column("ngay_vao_lam")]
    public DateTime NgayVaoLam { get; set; } = DateTime.UtcNow.Date;

    [MaxLength(20)]
    [Column("trang_thai_lam_viec")]
    public string TrangThaiLamViec { get; set; } = "dang_lam";

    [Column("ngay_tao")]
    public DateTime NgayTao { get; set; } = DateTime.UtcNow;

    [Column("ngay_cap_nhat")]
    public DateTime NgayCapNhat { get; set; } = DateTime.UtcNow;

    public TaiKhoan? TaiKhoan { get; set; }
}

[Table("khach_hang")]
public class KhachHang
{
    [Key]
    [Column("id")]
    public long Id { get; set; }

    [Column("tai_khoan_id")]
    public long TaiKhoanId { get; set; }

    [Required, MaxLength(100)]
    [Column("ho_ten")]
    public string HoTen { get; set; } = string.Empty;

    [MaxLength(255)]
    [Column("dia_chi_mac_dinh")]
    public string? DiaChiMacDinh { get; set; }

    [Column("diem_tich_luy")]
    public int DiemTichLuy { get; set; }

    [MaxLength(20)]
    [Column("hang_thanh_vien")]
    public string HangThanhVien { get; set; } = "dong";

    [Column("tong_chi_tieu", TypeName = "numeric(15,2)")]
    public decimal TongChiTieu { get; set; }

    [Column("so_don_da_mua")]
    public int SoDonDaMua { get; set; }

    [Column("ngay_tao")]
    public DateTime NgayTao { get; set; } = DateTime.UtcNow;

    [Column("ngay_cap_nhat")]
    public DateTime NgayCapNhat { get; set; } = DateTime.UtcNow;

    public TaiKhoan? TaiKhoan { get; set; }
}
