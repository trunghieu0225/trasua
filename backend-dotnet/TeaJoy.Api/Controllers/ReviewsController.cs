using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TeaJoy.Api.Data;
using TeaJoy.Api.DTOs;
using TeaJoy.Api.Models;

namespace TeaJoy.Api.Controllers;

[ApiController]
[Route("api/reviews")]
public class ReviewsController : ControllerBase
{
    private readonly AppDbContext _db;

    public ReviewsController(AppDbContext db)
    {
        _db = db;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll([FromQuery] string? productId, [FromQuery] int? rating)
    {
        var query = _db.Reviews
            .AsNoTracking()
            .Include(r => r.KhachHang)
            .Include(r => r.SanPham)
            .AsQueryable();

        if (!string.IsNullOrWhiteSpace(productId) && long.TryParse(productId, out var pid))
        {
            query = query.Where(r => r.SanPhamId == pid);
        }
        if (rating.HasValue && rating.Value > 0)
        {
            query = query.Where(r => r.SoSao == rating.Value);
        }

        var rows = await query.OrderByDescending(r => r.NgayTao).ToListAsync();
        var formatted = rows.Select(FormatReview).ToList();
        return Ok(new { success = true, count = formatted.Count, data = formatted });
    }

    [HttpGet("product/{productId}")]
    public async Task<IActionResult> GetByProduct(string productId)
    {
        long.TryParse(productId, out var numId);
        var prod = await _db.SanPham.AsNoTracking().FirstOrDefaultAsync(p => p.MaSku == productId || (numId > 0 && p.Id == numId));
        var targetId = prod?.Id ?? numId;

        var rows = await _db.Reviews
            .AsNoTracking()
            .Include(r => r.KhachHang)
            .Include(r => r.SanPham)
            .Where(r => r.SanPhamId == targetId && r.TrangThaiHienThi)
            .OrderByDescending(r => r.NgayTao)
            .ToListAsync();

        var formatted = rows.Select(FormatReview).ToList();
        return Ok(new { success = true, count = formatted.Count, data = formatted });
    }

    [HttpGet("customer/{identifier}")]
    public async Task<IActionResult> GetByCustomer(string identifier)
    {
        var key = identifier.Trim().ToLowerInvariant();
        var rows = await _db.Reviews
            .AsNoTracking()
            .Include(r => r.KhachHang).ThenInclude(k => k!.TaiKhoan)
            .Include(r => r.SanPham)
            .Where(r => r.KhachHang != null &&
                (r.KhachHang.HoTen.ToLower().Contains(key) ||
                 (r.KhachHang.TaiKhoan != null && (r.KhachHang.TaiKhoan.SoDienThoai == identifier || r.KhachHang.TaiKhoan.TenDangNhap == identifier))))
            .OrderByDescending(r => r.NgayTao)
            .ToListAsync();

        var formatted = rows.Select(FormatReview).ToList();
        return Ok(new { success = true, count = formatted.Count, data = formatted });
    }

    [HttpPost]
    public async Task<IActionResult> Create([FromBody] CreateReviewRequest req)
    {
        long sanPhamId = req.SanPhamId ?? 0;
        if (sanPhamId <= 0 && !string.IsNullOrWhiteSpace(req.ProductId))
        {
            long.TryParse(req.ProductId, out var parsedPid);
            var prod = await _db.SanPham.FirstOrDefaultAsync(p => p.MaSku == req.ProductId || (parsedPid > 0 && p.Id == parsedPid));
            sanPhamId = prod?.Id ?? 1;
        }
        if (sanPhamId <= 0) sanPhamId = 1;

        long khachHangId = req.KhachHangId ?? 1;
        var review = new Review
        {
            KhachHangId = khachHangId,
            SanPhamId = sanPhamId,
            SoSao = Math.Clamp((short)(req.SoSao ?? req.Rating ?? 5), (short)1, (short)5),
            NoiDung = (req.NoiDung ?? req.Comment ?? "").Trim(),
            TrangThaiHienThi = true,
            NgayTao = DateTime.UtcNow
        };
        _db.Reviews.Add(review);
        await _db.SaveChangesAsync();

        return StatusCode(201, new { success = true, reviewId = review.Id, data = new { id = review.Id, so_sao = review.SoSao, noi_dung = review.NoiDung }, message = "Cảm ơn bạn đã gửi đánh giá!" });
    }

    [Authorize]
    [HttpPut("{id}")]
    public async Task<IActionResult> Update(long id, [FromBody] CreateReviewRequest req)
    {
        var review = await _db.Reviews.FindAsync(id);
        if (review == null) return NotFound(new { success = false, message = "Không tìm thấy đánh giá!" });

        if (req.SoSao.HasValue || req.Rating.HasValue)
        {
            review.SoSao = Math.Clamp((short)(req.SoSao ?? req.Rating ?? 5), (short)1, (short)5);
        }
        if (!string.IsNullOrWhiteSpace(req.NoiDung ?? req.Comment))
        {
            review.NoiDung = (req.NoiDung ?? req.Comment)!.Trim();
        }
        await _db.SaveChangesAsync();
        return Ok(new { success = true, message = "Cập nhật đánh giá thành công!" });
    }

    [Authorize(Roles = "admin,staff")]
    [HttpPut("{id}/reply")]
    public async Task<IActionResult> Reply(long id, [FromBody] ReplyReviewRequest req)
    {
        var review = await _db.Reviews.FindAsync(id);
        if (review == null) return NotFound(new { success = false, message = "Không tìm thấy đánh giá!" });

        review.PhanHoiAdmin = (req.Reply ?? req.PhanHoiAdmin ?? "").Trim();
        await _db.SaveChangesAsync();
        return Ok(new { success = true, message = "Đã phản hồi đánh giá thành công!" });
    }

    [Authorize(Roles = "admin,staff")]
    [HttpPut("{id}/toggle-visibility")]
    public async Task<IActionResult> ToggleVisibility(long id)
    {
        var review = await _db.Reviews.FindAsync(id);
        if (review == null) return NotFound(new { success = false, message = "Không tìm thấy đánh giá!" });

        review.TrangThaiHienThi = !review.TrangThaiHienThi;
        await _db.SaveChangesAsync();
        return Ok(new { success = true, visible = review.TrangThaiHienThi, message = "Đã cập nhật trạng thái hiển thị!" });
    }

    [Authorize]
    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(long id)
    {
        var review = await _db.Reviews.FindAsync(id);
        if (review == null) return NotFound(new { success = false, message = "Không tìm thấy đánh giá!" });

        _db.Reviews.Remove(review);
        await _db.SaveChangesAsync();
        return Ok(new { success = true, message = "Đã xóa đánh giá thành công!" });
    }

    private static object FormatReview(Review r) => new
    {
        id = r.Id,
        khach_hang_id = r.KhachHangId,
        ho_ten = r.KhachHang?.HoTen ?? "Khách Hàng",
        san_pham_id = r.SanPhamId,
        ten_san_pham = r.SanPham?.TenSanPham ?? "Trà Sữa Đô Đô",
        so_sao = r.SoSao,
        rating = r.SoSao,
        noi_dung = r.NoiDung ?? "",
        comment = r.NoiDung ?? "",
        phan_hoi_admin = r.PhanHoiAdmin,
        reply = r.PhanHoiAdmin,
        trang_thai_hien_thi = r.TrangThaiHienThi,
        ngay_tao = r.NgayTao.ToString("O")
    };
}
