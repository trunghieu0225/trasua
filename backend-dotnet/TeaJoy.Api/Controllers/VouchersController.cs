using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TeaJoy.Api.Data;
using TeaJoy.Api.DTOs;
using TeaJoy.Api.Models;

namespace TeaJoy.Api.Controllers;

[ApiController]
[Route("api/vouchers")]
public class VouchersController : ControllerBase
{
    private readonly AppDbContext _db;

    public VouchersController(AppDbContext db)
    {
        _db = db;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var rows = await _db.Vouchers.AsNoTracking().OrderByDescending(v => v.NgayTao).ToListAsync();
        return Ok(new { success = true, data = rows });
    }

    [HttpPost("apply")]
    [HttpPost("check")]
    public async Task<IActionResult> Apply([FromBody] ApplyVoucherRequest req)
    {
        if (string.IsNullOrWhiteSpace(req.Code))
        {
            return BadRequest(new { success = false, message = "Vui lòng nhập mã giảm giá!" });
        }

        var code = req.Code.Trim().ToUpperInvariant();
        var now = DateTime.UtcNow;
        var voucher = await _db.Vouchers.FirstOrDefaultAsync(v =>
            v.MaVoucher == code && v.TrangThai && v.NgayBatDau <= now && v.NgayKetThuc >= now);

        if (voucher == null)
        {
            return NotFound(new { success = false, message = "Mã giảm giá không tồn tại hoặc đã hết hạn!" });
        }

        if (voucher.SoLuongDaDung >= voucher.SoLuongPhatHanh)
        {
            return BadRequest(new { success = false, message = "Mã giảm giá này đã hết lượt sử dụng!" });
        }

        var subtotal = req.TotalAmount ?? req.OrderTotal ?? 0m;
        if (subtotal < voucher.DonHangToiThieu)
        {
            return BadRequest(new { success = false, message = $"Mã giảm giá áp dụng cho đơn hàng tối thiểu từ {voucher.DonHangToiThieu:N0}đ!" });
        }

        decimal discountAmount = voucher.LoaiGiam == "phan_tram"
            ? (subtotal * voucher.GiaTriGiam) / 100m
            : voucher.GiaTriGiam;

        if (voucher.LoaiGiam == "phan_tram" && voucher.GiamToiDa.HasValue && discountAmount > voucher.GiamToiDa.Value)
        {
            discountAmount = voucher.GiamToiDa.Value;
        }

        return Ok(new
        {
            success = true,
            message = $"Đã áp dụng mã {voucher.MaVoucher} thành công!",
            discountAmount,
            voucher = new
            {
                id = voucher.Id,
                code = voucher.MaVoucher,
                discountType = voucher.LoaiGiam,
                discountValue = voucher.GiaTriGiam,
                discountAmount,
                description = voucher.MoTa
            }
        });
    }

    [Authorize(Roles = "admin")]
    [HttpPost]
    public async Task<IActionResult> Create([FromBody] CreateVoucherRequest req)
    {
        var code = (req.MaVoucher ?? req.Code ?? "").Trim().ToUpperInvariant();
        var discountType = req.LoaiGiam ?? req.DiscountType ?? "tien_mat";
        var value = req.GiaTriGiam ?? req.DiscountValue ?? 0m;

        if (string.IsNullOrEmpty(code) || value <= 0)
        {
            return BadRequest(new { success = false, message = "Vui lòng điền đầy đủ thông tin mã giảm giá!" });
        }

        var v = new Voucher
        {
            MaVoucher = code,
            LoaiGiam = discountType,
            GiaTriGiam = value,
            GiamToiDa = req.GiamToiDa,
            DonHangToiThieu = req.DonHangToiThieu ?? 0m,
            SoLuongPhatHanh = req.SoLuongPhatHanh ?? 1000,
            NgayBatDau = req.NgayBatDau ?? DateTime.UtcNow,
            NgayKetThuc = req.NgayKetThuc ?? DateTime.UtcNow.AddYears(1),
            MoTa = req.MoTa ?? "",
            TrangThai = req.TrangThai ?? true
        };
        _db.Vouchers.Add(v);
        await _db.SaveChangesAsync();

        return StatusCode(201, new { success = true, data = v, message = "Tạo mã giảm giá thành công!" });
    }

    [Authorize(Roles = "admin")]
    [HttpPut("{id}")]
    public async Task<IActionResult> Update(string id, [FromBody] CreateVoucherRequest req)
    {
        long.TryParse(id, out var numId);
        var v = await _db.Vouchers.FirstOrDefaultAsync(x => x.MaVoucher == id || (numId > 0 && x.Id == numId));
        if (v == null) return NotFound(new { success = false, message = "Không tìm thấy voucher!" });

        if (!string.IsNullOrWhiteSpace(req.LoaiGiam ?? req.DiscountType)) v.LoaiGiam = (req.LoaiGiam ?? req.DiscountType)!;
        if ((req.GiaTriGiam ?? req.DiscountValue) > 0) v.GiaTriGiam = (req.GiaTriGiam ?? req.DiscountValue)!.Value;
        if (req.GiamToiDa.HasValue) v.GiamToiDa = req.GiamToiDa;
        if (req.DonHangToiThieu.HasValue) v.DonHangToiThieu = req.DonHangToiThieu.Value;
        if (req.MoTa != null) v.MoTa = req.MoTa;
        if (req.TrangThai.HasValue) v.TrangThai = req.TrangThai.Value;

        await _db.SaveChangesAsync();
        return Ok(new { success = true, data = v, message = "Cập nhật voucher thành công!" });
    }

    [Authorize(Roles = "admin")]
    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(string id)
    {
        long.TryParse(id, out var numId);
        var v = await _db.Vouchers.FirstOrDefaultAsync(x => x.MaVoucher == id || (numId > 0 && x.Id == numId));
        if (v == null) return NotFound(new { success = false, message = "Không tìm thấy voucher!" });

        _db.Vouchers.Remove(v);
        await _db.SaveChangesAsync();
        return Ok(new { success = true, message = "Đã xóa voucher thành công!" });
    }
}
