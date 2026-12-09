using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace TeaJoy.Api.Models;

[Table("hoa_don")]
public class HoaDon
{
    [Key]
    [Column("id")]
    public long Id { get; set; }

    [Required, MaxLength(30)]
    [Column("ma_hoa_don")]
    public string MaHoaDon { get; set; } = string.Empty;

    [Column("khach_hang_id")]
    public long? KhachHangId { get; set; }

    [Required, MaxLength(100)]
    [Column("ten_nguoi_nhan")]
    public string TenNguoiNhan { get; set; } = string.Empty;

    [Required, MaxLength(15)]
    [Column("sdt_nguoi_nhan")]
    public string SdtNguoiNhan { get; set; } = string.Empty;

    [Required, MaxLength(255)]
    [Column("dia_chi_giao_hang")]
    public string DiaChiGiaoHang { get; set; } = string.Empty;

    [Column("ghi_chu")]
    public string? GhiChu { get; set; }

    [Column("voucher_id")]
    public long? VoucherId { get; set; }

    [Column("nhan_vien_id")]
    public long? NhanVienId { get; set; }

    [Column("tong_tien_mon", TypeName = "numeric(12,2)")]
    public decimal TongTienMon { get; set; }

    [Column("phi_van_chuyen", TypeName = "numeric(12,2)")]
    public decimal PhiVanChuyen { get; set; } = 15000m;

    [Column("so_tien_giam_gia", TypeName = "numeric(12,2)")]
    public decimal SoTienGiamGia { get; set; }

    [Column("tong_thanh_toan", TypeName = "numeric(12,2)")]
    public decimal TongThanhToan { get; set; }

    [Required, MaxLength(20)]
    [Column("trang_thai_hoa_don")]
    public string TrangThaiHoaDon { get; set; } = "pending";

    [Column("ngay_lap")]
    public DateTime NgayLap { get; set; } = DateTime.UtcNow;

    [Column("ngay_cap_nhat")]
    public DateTime NgayCapNhat { get; set; } = DateTime.UtcNow;

    public List<ChiTietHoaDon> ChiTiet { get; set; } = new();
    public ThanhToan? ThanhToan { get; set; }
}

[Table("chi_tiet_hoa_don")]
public class ChiTietHoaDon
{
    [Key]
    [Column("id")]
    public long Id { get; set; }

    [Column("hoa_don_id")]
    public long HoaDonId { get; set; }

    [Column("san_pham_id")]
    public long? SanPhamId { get; set; }

    [Required, MaxLength(150)]
    [Column("ten_san_pham")]
    public string TenSanPham { get; set; } = string.Empty;

    [Required, MaxLength(5)]
    [Column("kich_thuoc")]
    public string KichThuoc { get; set; } = "M";

    [Required, MaxLength(10)]
    [Column("muc_duong")]
    public string MucDuong { get; set; } = "100%";

    [Required, MaxLength(10)]
    [Column("muc_da")]
    public string MucDa { get; set; } = "100%";

    [Column("danh_sach_topping", TypeName = "jsonb")]
    public string? DanhSachTopping { get; set; }

    [Column("don_gia", TypeName = "numeric(12,2)")]
    public decimal DonGia { get; set; }

    [Column("so_luong")]
    public int SoLuong { get; set; } = 1;

    [Column("thanh_tien", TypeName = "numeric(12,2)")]
    public decimal ThanhTien { get; set; }

    public HoaDon? HoaDon { get; set; }
}

[Table("thanh_toan")]
public class ThanhToan
{
    [Key]
    [Column("id")]
    public long Id { get; set; }

    [Column("hoa_don_id")]
    public long HoaDonId { get; set; }

    [Required, MaxLength(20)]
    [Column("phuong_thuc")]
    public string PhuongThuc { get; set; } = "cod";

    [MaxLength(100)]
    [Column("ma_giao_dich_cong")]
    public string? MaGiaoDichCong { get; set; }

    [Column("so_tien", TypeName = "numeric(12,2)")]
    public decimal SoTien { get; set; }

    [Required, MaxLength(20)]
    [Column("trang_thai")]
    public string TrangThai { get; set; } = "cho_thanh_toan";

    [Column("thoi_gian_thanh_toan")]
    public DateTime? ThoiGianThanhToan { get; set; }

    [Column("du_lieu_webhook", TypeName = "jsonb")]
    public string? DuLieuWebhook { get; set; }

    [Column("ngay_tao")]
    public DateTime NgayTao { get; set; } = DateTime.UtcNow;

    public HoaDon? HoaDon { get; set; }
}
