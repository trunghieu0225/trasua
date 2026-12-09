using System.Text.Json;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TeaJoy.Api.Data;
using TeaJoy.Api.Models;

namespace TeaJoy.Api.Controllers;

[ApiController]
[Route("api/suppliers")]
public class SuppliersController : ControllerBase
{
    private readonly AppDbContext _db;

    public SuppliersController(AppDbContext db)
    {
        _db = db;
    }

    [Authorize(Roles = "admin,staff")]
    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var rows = await _db.NhaCungCap.AsNoTracking().OrderByDescending(s => s.Id).ToListAsync();
        return Ok(new { success = true, data = rows });
    }

    [Authorize(Roles = "admin")]
    [HttpPost]
    public async Task<IActionResult> Create([FromBody] JsonElement body)
    {
        var maNcc = GetStr(body, "ma_ncc") ?? $"SUP-{DateTimeOffset.UtcNow.ToUnixTimeMilliseconds() % 10000}";
        var ten = GetStr(body, "ten_nha_cung_cap", "name") ?? "";
        var sdt = GetStr(body, "so_dien_thoai", "phone") ?? "";
        if (string.IsNullOrWhiteSpace(ten) || string.IsNullOrWhiteSpace(sdt))
        {
            return BadRequest(new { success = false, message = "Vui lòng nhập tên nhà cung cấp và số điện thoại!" });
        }

        var sup = new NhaCungCap
        {
            MaNcc = maNcc.Trim(),
            TenNhaCungCap = ten.Trim(),
            NguoiDaiDien = GetStr(body, "nguoi_dai_dien"),
            SoDienThoai = sdt.Trim(),
            Email = GetStr(body, "email"),
            DiaChi = GetStr(body, "dia_chi", "address"),
            DanhMucNguyenLieu = GetStr(body, "danh_muc_nguyen_lieu"),
            TrangThai = "dang_hop_tac"
        };
        _db.NhaCungCap.Add(sup);
        await _db.SaveChangesAsync();

        return StatusCode(201, new { success = true, supplierId = sup.Id, data = sup });
    }

    [Authorize(Roles = "admin")]
    [HttpPut("{id}")]
    public async Task<IActionResult> Update(long id, [FromBody] JsonElement body)
    {
        var sup = await _db.NhaCungCap.FindAsync(id);
        if (sup == null) return NotFound(new { success = false, message = "Không tìm thấy nhà cung cấp!" });

        var ten = GetStr(body, "ten_nha_cung_cap", "name");
        if (!string.IsNullOrWhiteSpace(ten)) sup.TenNhaCungCap = ten.Trim();
        var sdt = GetStr(body, "so_dien_thoai", "phone");
        if (!string.IsNullOrWhiteSpace(sdt)) sup.SoDienThoai = sdt.Trim();
        var diaChi = GetStr(body, "dia_chi", "address");
        if (diaChi != null) sup.DiaChi = diaChi;
        sup.NgayCapNhat = DateTime.UtcNow;

        await _db.SaveChangesAsync();
        return Ok(new { success = true, data = sup, message = "Cập nhật nhà cung cấp thành công!" });
    }

    [Authorize(Roles = "admin")]
    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(long id)
    {
        var sup = await _db.NhaCungCap.FindAsync(id);
        if (sup == null) return NotFound(new { success = false, message = "Không tìm thấy nhà cung cấp!" });

        _db.NhaCungCap.Remove(sup);
        await _db.SaveChangesAsync();
        return Ok(new { success = true, message = "Đã xóa nhà cung cấp thành công!" });
    }

    private static string? GetStr(JsonElement el, params string[] keys)
    {
        foreach (var k in keys)
        {
            if (el.TryGetProperty(k, out var val) && val.ValueKind == JsonValueKind.String)
                return val.GetString();
        }
        return null;
    }
}

[ApiController]
[Route("api/posts")]
public class PostsController : ControllerBase
{
    private readonly AppDbContext _db;

    public PostsController(AppDbContext db)
    {
        _db = db;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var rows = await _db.BaiViet.AsNoTracking().OrderByDescending(b => b.NgayDang).ToListAsync();
        return Ok(new { success = true, data = rows });
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(long id)
    {
        var post = await _db.BaiViet.AsNoTracking().FirstOrDefaultAsync(b => b.Id == id);
        if (post == null) return NotFound(new { success = false, message = "Không tìm thấy bài viết!" });
        return Ok(new { success = true, data = post });
    }

    [Authorize(Roles = "admin,staff")]
    [HttpPost]
    public async Task<IActionResult> Create([FromBody] JsonElement body)
    {
        var title = GetStr(body, "tieu_de", "title") ?? "";
        if (string.IsNullOrWhiteSpace(title)) return BadRequest(new { success = false, message = "Tiêu đề là bắt buộc!" });

        var post = new BaiViet
        {
            TacGiaId = 1,
            TieuDe = title.Trim(),
            Slug = $"bai-viet-{DateTimeOffset.UtcNow.ToUnixTimeMilliseconds()}",
            LoaiBaiViet = "khuyen_mai",
            TomTat = GetStr(body, "tom_tat", "summary"),
            NoiDung = GetStr(body, "noi_dung", "content"),
            AnhDaiDien = GetStr(body, "anh_dai_dien", "image"),
            TrangThai = "xuat_ban"
        };
        _db.BaiViet.Add(post);
        await _db.SaveChangesAsync();
        return StatusCode(201, new { success = true, postId = post.Id, data = post });
    }

    [Authorize(Roles = "admin,staff")]
    [HttpPut("{id}")]
    public async Task<IActionResult> Update(long id, [FromBody] JsonElement body)
    {
        var post = await _db.BaiViet.FindAsync(id);
        if (post == null) return NotFound(new { success = false, message = "Không tìm thấy bài viết!" });

        var title = GetStr(body, "tieu_de", "title");
        if (!string.IsNullOrWhiteSpace(title)) post.TieuDe = title.Trim();
        var summary = GetStr(body, "tom_tat", "summary");
        if (summary != null) post.TomTat = summary;
        var content = GetStr(body, "noi_dung", "content");
        if (content != null) post.NoiDung = content;
        post.NgayCapNhat = DateTime.UtcNow;

        await _db.SaveChangesAsync();
        return Ok(new { success = true, data = post });
    }

    [Authorize(Roles = "admin,staff")]
    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(long id)
    {
        var post = await _db.BaiViet.FindAsync(id);
        if (post == null) return NotFound(new { success = false, message = "Không tìm thấy bài viết!" });

        _db.BaiViet.Remove(post);
        await _db.SaveChangesAsync();
        return Ok(new { success = true, message = "Đã xóa bài viết!" });
    }

    private static string? GetStr(JsonElement el, params string[] keys)
    {
        foreach (var k in keys)
        {
            if (el.TryGetProperty(k, out var val) && val.ValueKind == JsonValueKind.String)
                return val.GetString();
        }
        return null;
    }
}

[ApiController]
[Route("api/reports")]
[Authorize(Roles = "admin,staff")]
public class ReportsController : ControllerBase
{
    private readonly AppDbContext _db;

    public ReportsController(AppDbContext db)
    {
        _db = db;
    }

    [HttpGet("summary")]
    [HttpGet("dashboard")]
    public async Task<IActionResult> GetSummary()
    {
        var orders = await _db.HoaDon.AsNoTracking().ToListAsync();
        var totalCustomers = await _db.KhachHang.CountAsync();
        var totalStaff = await _db.NhanVien.CountAsync(n => n.TrangThaiLamViec == "dang_lam");
        var totalProducts = await _db.SanPham.CountAsync();
        var lowStock = await _db.SanPham.CountAsync(p => p.SoLuongTon <= 15);

        return Ok(new
        {
            success = true,
            data = new
            {
                tong_doanh_thu = orders.Sum(o => o.TongThanhToan),
                tong_don_hang = orders.Count,
                tong_hoa_don = orders.Count,
                doanh_thu_thuc_te = orders.Where(o => o.TrangThaiHoaDon == "completed").Sum(o => o.TongThanhToan),
                don_hoan_thanh = orders.Count(o => o.TrangThaiHoaDon == "completed"),
                don_da_huy = orders.Count(o => o.TrangThaiHoaDon == "cancelled"),
                don_dang_xu_ly = orders.Count(o => o.TrangThaiHoaDon is "pending" or "confirmed" or "preparing" or "shipping"),
                tong_khach_hang = totalCustomers,
                tong_nhan_vien = totalStaff,
                tong_san_pham = totalProducts,
                san_pham_sap_het = lowStock
            }
        });
    }

    [HttpGet("revenue")]
    [HttpGet("revenue-by-day")]
    public async Task<IActionResult> GetRevenue()
    {
        var cutoff = DateTime.UtcNow.Date.AddDays(-7);
        var orders = await _db.HoaDon.AsNoTracking()
            .Where(h => h.NgayLap >= cutoff && h.TrangThaiHoaDon != "cancelled")
            .ToListAsync();

        var grouped = orders
            .GroupBy(h => h.NgayLap.Date)
            .OrderBy(g => g.Key)
            .Select(g => new
            {
                ngay = g.Key.ToString("yyyy-MM-dd"),
                label = g.Key.DayOfWeek.ToString(),
                doanh_thu = g.Sum(x => x.TongThanhToan),
                so_don = g.Count()
            })
            .ToList();

        return Ok(new { success = true, data = grouped });
    }

    [HttpGet("top-products")]
    public async Task<IActionResult> GetTopProducts()
    {
        var items = await _db.ChiTietHoaDon.AsNoTracking().ToListAsync();
        var prodMap = await _db.SanPham.AsNoTracking().ToDictionaryAsync(p => p.Id);

        var top = items
            .GroupBy(i => new { i.SanPhamId, i.TenSanPham })
            .Select(g =>
            {
                prodMap.TryGetValue(g.Key.SanPhamId ?? 0, out var sp);
                return new
                {
                    san_pham_id = g.Key.SanPhamId,
                    ten_san_pham = g.Key.TenSanPham,
                    hinh_anh_url = sp?.HinhAnhUrl,
                    danh_muc = sp?.DanhMuc ?? "tra-sua",
                    da_ban = g.Sum(x => x.SoLuong),
                    tong_doanh_thu = g.Sum(x => x.ThanhTien)
                };
            })
            .OrderByDescending(x => x.da_ban)
            .Take(5)
            .ToList();

        return Ok(new { success = true, data = top });
    }

    [HttpGet("categories")]
    public async Task<IActionResult> GetCategorySales()
    {
        var items = await _db.ChiTietHoaDon.AsNoTracking().ToListAsync();
        var prodMap = await _db.SanPham.AsNoTracking().ToDictionaryAsync(p => p.Id);

        var result = items
            .GroupBy(i => (i.SanPhamId.HasValue && prodMap.TryGetValue(i.SanPhamId.Value, out var sp)) ? sp.DanhMuc : "Khác")
            .Select(g => new
            {
                danh_muc = g.Key,
                so_luong = g.Sum(x => x.SoLuong),
                tong_tien = g.Sum(x => x.ThanhTien)
            })
            .ToList();

        return Ok(new { success = true, data = result });
    }
}
