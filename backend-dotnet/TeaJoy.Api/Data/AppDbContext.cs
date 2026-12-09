using Microsoft.EntityFrameworkCore;
using TeaJoy.Api.Models;

namespace TeaJoy.Api.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
    {
    }

    public DbSet<TaiKhoan> TaiKhoan => Set<TaiKhoan>();
    public DbSet<NhanVien> NhanVien => Set<NhanVien>();
    public DbSet<KhachHang> KhachHang => Set<KhachHang>();
    public DbSet<NhaCungCap> NhaCungCap => Set<NhaCungCap>();
    public DbSet<SanPham> SanPham => Set<SanPham>();
    public DbSet<Topping> Topping => Set<Topping>();
    public DbSet<Voucher> Vouchers => Set<Voucher>();
    public DbSet<HoaDon> HoaDon => Set<HoaDon>();
    public DbSet<ChiTietHoaDon> ChiTietHoaDon => Set<ChiTietHoaDon>();
    public DbSet<ThanhToan> ThanhToan => Set<ThanhToan>();
    public DbSet<BaiViet> BaiViet => Set<BaiViet>();
    public DbSet<Review> Reviews => Set<Review>();
    public DbSet<ThongBao> ThongBao => Set<ThongBao>();
    public DbSet<NhiemVuNhanVien> NhiemVuNhanVien => Set<NhiemVuNhanVien>();
    public DbSet<KhieuNai> KhieuNai => Set<KhieuNai>();
    public DbSet<TinNhanChat> TinNhanChat => Set<TinNhanChat>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<TaiKhoan>(e =>
        {
            e.HasIndex(x => x.TenDangNhap).IsUnique();
            e.HasIndex(x => x.SoDienThoai).IsUnique();
            e.HasOne(x => x.NhanVien).WithOne(nv => nv.TaiKhoan).HasForeignKey<NhanVien>(nv => nv.TaiKhoanId).OnDelete(DeleteBehavior.Cascade);
            e.HasOne(x => x.KhachHang).WithOne(kh => kh.TaiKhoan).HasForeignKey<KhachHang>(kh => kh.TaiKhoanId).OnDelete(DeleteBehavior.Cascade);
        });

        modelBuilder.Entity<NhanVien>().HasIndex(x => x.MaNhanVien).IsUnique();
        modelBuilder.Entity<NhaCungCap>().HasIndex(x => x.MaNcc).IsUnique();
        modelBuilder.Entity<SanPham>().HasIndex(x => x.MaSku).IsUnique();
        modelBuilder.Entity<Topping>().HasIndex(x => x.MaTopping).IsUnique();
        modelBuilder.Entity<Voucher>().HasIndex(x => x.MaVoucher).IsUnique();

        modelBuilder.Entity<HoaDon>(e =>
        {
            e.HasIndex(x => x.MaHoaDon).IsUnique();
            e.HasMany(x => x.ChiTiet).WithOne(ct => ct.HoaDon).HasForeignKey(ct => ct.HoaDonId).OnDelete(DeleteBehavior.Cascade);
            e.HasOne(x => x.ThanhToan).WithOne(tt => tt.HoaDon).HasForeignKey<ThanhToan>(tt => tt.HoaDonId).OnDelete(DeleteBehavior.Cascade);
        });

        modelBuilder.Entity<BaiViet>().HasIndex(x => x.Slug).IsUnique();
        modelBuilder.Entity<ThongBao>().HasIndex(x => x.MaThongBao).IsUnique();
        modelBuilder.Entity<NhiemVuNhanVien>().HasIndex(x => x.MaNhiemVu).IsUnique();
        modelBuilder.Entity<KhieuNai>().HasIndex(x => x.MaKhieuNai).IsUnique();
        modelBuilder.Entity<TinNhanChat>().HasIndex(x => x.MaTinNhan).IsUnique();
    }
}
