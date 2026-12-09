using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace TeaJoy.Api.Models;

[Table("nha_cung_cap")]
public class NhaCungCap
{
    [Key]
    [Column("id")]
    public long Id { get; set; }

    [Required, MaxLength(20)]
    [Column("ma_ncc")]
    public string MaNcc { get; set; } = string.Empty;

    [Required, MaxLength(150)]
    [Column("ten_nha_cung_cap")]
    public string TenNhaCungCap { get; set; } = string.Empty;

    [MaxLength(100)]
    [Column("nguoi_dai_dien")]
    public string? NguoiDaiDien { get; set; }

    [Required, MaxLength(15)]
    [Column("so_dien_thoai")]
    public string SoDienThoai { get; set; } = string.Empty;

    [MaxLength(100)]
    [Column("email")]
    public string? Email { get; set; }

    [MaxLength(255)]
    [Column("dia_chi")]
    public string? DiaChi { get; set; }

    [Column("danh_muc_nguyen_lieu")]
    public string? DanhMucNguyenLieu { get; set; }

    [MaxLength(20)]
    [Column("trang_thai")]
    public string TrangThai { get; set; } = "dang_hop_tac";

    [Column("ngay_tao")]
    public DateTime NgayTao { get; set; } = DateTime.UtcNow;

    [Column("ngay_cap_nhat")]
    public DateTime NgayCapNhat { get; set; } = DateTime.UtcNow;
}

[Table("san_pham")]
public class SanPham
{
    [Key]
    [Column("id")]
    public long Id { get; set; }

    [Required, MaxLength(30)]
    [Column("ma_sku")]
    public string MaSku { get; set; } = string.Empty;

    [Column("nha_cung_cap_id")]
    public long? NhaCungCapId { get; set; }

    [MaxLength(30)]
    [Column("danh_muc")]
    public string DanhMuc { get; set; } = "tra-sua";

    [Required, MaxLength(150)]
    [Column("ten_san_pham")]
    public string TenSanPham { get; set; } = string.Empty;

    [Column("mo_ta")]
    public string? MoTa { get; set; }

    [Column("gia_goc", TypeName = "numeric(12,2)")]
    public decimal GiaGoc { get; set; }

    [Column("gia_khuyen_mai", TypeName = "numeric(12,2)")]
    public decimal? GiaKhuyenMai { get; set; }

    [Required, MaxLength(500)]
    [Column("hinh_anh_url")]
    public string HinhAnhUrl { get; set; } = string.Empty;

    [Column("so_luong_ton")]
    public int SoLuongTon { get; set; } = 100;

    [Column("da_ban")]
    public int DaBan { get; set; }

    [Column("danh_gia_tb", TypeName = "numeric(3,1)")]
    public decimal DanhGiaTb { get; set; } = 5.0m;

    [Column("trang_thai")]
    public bool TrangThai { get; set; } = true;

    [Column("ngay_tao")]
    public DateTime NgayTao { get; set; } = DateTime.UtcNow;

    [Column("ngay_cap_nhat")]
    public DateTime NgayCapNhat { get; set; } = DateTime.UtcNow;
}

[Table("topping")]
public class Topping
{
    [Key]
    [Column("id")]
    public long Id { get; set; }

    [Required, MaxLength(30)]
    [Column("ma_topping")]
    public string MaTopping { get; set; } = string.Empty;

    [Required, MaxLength(100)]
    [Column("ten_topping")]
    public string TenTopping { get; set; } = string.Empty;

    [MaxLength(255)]
    [Column("hinh_anh_url")]
    public string? HinhAnhUrl { get; set; }

    [Column("gia_them", TypeName = "numeric(12,2)")]
    public decimal GiaThem { get; set; }

    [Column("trang_thai")]
    public bool TrangThai { get; set; } = true;

    [Column("ngay_tao")]
    public DateTime NgayTao { get; set; } = DateTime.UtcNow;
}

[Table("vouchers")]
public class Voucher
{
    [Key]
    [Column("id")]
    public long Id { get; set; }

    [Required, MaxLength(30)]
    [Column("ma_voucher")]
    public string MaVoucher { get; set; } = string.Empty;

    [Required, MaxLength(20)]
    [Column("loai_giam")]
    public string LoaiGiam { get; set; } = "tien_mat";

    [Column("gia_tri_giam", TypeName = "numeric(12,2)")]
    public decimal GiaTriGiam { get; set; }

    [Column("giam_toi_da", TypeName = "numeric(12,2)")]
    public decimal? GiamToiDa { get; set; }

    [Column("don_hang_toi_thieu", TypeName = "numeric(12,2)")]
    public decimal DonHangToiThieu { get; set; }

    [Column("so_luong_phat_hanh")]
    public int SoLuongPhatHanh { get; set; } = 1000;

    [Column("so_luong_da_dung")]
    public int SoLuongDaDung { get; set; }

    [Column("ngay_bat_dau")]
    public DateTime NgayBatDau { get; set; } = DateTime.UtcNow;

    [Column("ngay_ket_thuc")]
    public DateTime NgayKetThuc { get; set; } = DateTime.UtcNow.AddYears(1);

    [MaxLength(255)]
    [Column("mo_ta")]
    public string? MoTa { get; set; }

    [Column("trang_thai")]
    public bool TrangThai { get; set; } = true;

    [Column("ngay_tao")]
    public DateTime NgayTao { get; set; } = DateTime.UtcNow;
}
