using System.Security.Claims;
using System.Text.Json;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TeaJoy.Api.Data;
using TeaJoy.Api.DTOs;
using TeaJoy.Api.Models;
using TeaJoy.Api.Services;

namespace TeaJoy.Api.Controllers;

[ApiController]
[Route("api/orders")]
[Route("api/invoices")]
[Route("api/hoa-don")]
public class OrdersController : ControllerBase
{
    private readonly AppDbContext _db;
    private readonly OrderService _orderService;

    public OrdersController(AppDbContext db, OrderService orderService)
    {
        _db = db;
        _orderService = orderService;
    }

    [Authorize(Roles = "admin,staff")]
    [HttpGet]
    public async Task<IActionResult> GetAll([FromQuery] string? status, [FromQuery] string? search, [FromQuery] int? page, [FromQuery] int? limit)
    {
        var query = _db.HoaDon
            .AsNoTracking()
            .Include(h => h.ChiTiet)
            .Include(h => h.ThanhToan)
            .AsQueryable();

        if (!string.IsNullOrWhiteSpace(status) && status != "all")
        {
            var st = status.Trim();
            query = query.Where(h => h.TrangThaiHoaDon == st);
        }

        if (!string.IsNullOrWhiteSpace(search))
        {
            var kw = search.Trim().ToLowerInvariant();
            query = query.Where(h =>
                h.MaHoaDon.ToLower().Contains(kw) ||
                h.TenNguoiNhan.ToLower().Contains(kw) ||
                h.SdtNguoiNhan.Contains(kw));
        }

        query = query.OrderByDescending(h => h.Id);

        if (page.HasValue || limit.HasValue)
        {
            var pageNum = Math.Max(1, page ?? 1);
            var limitNum = Math.Clamp(limit ?? 20, 1, 100);
            var total = await query.CountAsync();
            var rows = await query.Skip((pageNum - 1) * limitNum).Take(limitNum).ToListAsync();
            var formatted = rows.Select(FormatOrder).ToList();

            return Ok(new
            {
                success = true,
                count = formatted.Count,
                data = formatted,
                orders = formatted,
                meta = new { page = pageNum, limit = limitNum, total, totalPages = (int)Math.Ceiling(total / (double)limitNum) }
            });
        }

        var allRows = await query.ToListAsync();
        var list = allRows.Select(FormatOrder).ToList();
        return Ok(new { success = true, count = list.Count, data = list, orders = list });
    }

    [HttpGet("customer/{phone}")]
    public async Task<IActionResult> GetByPhone(string phone)
    {
        var clean = phone.Trim();
        var rows = await _db.HoaDon
            .AsNoTracking()
            .Include(h => h.ChiTiet)
            .Include(h => h.ThanhToan)
            .Where(h => h.SdtNguoiNhan == clean)
            .OrderByDescending(h => h.Id)
            .Take(20)
            .ToListAsync();

        if (rows.Count == 0)
        {
            return NotFound(new { success = false, message = $"Chưa có hóa đơn nào cho số điện thoại {clean}" });
        }

        var formatted = rows.Select(FormatOrder).ToList();
        return Ok(new { success = true, count = formatted.Count, orders = formatted, data = formatted });
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(string id)
    {
        var key = id.Trim();
        long.TryParse(key, out var numId);

        var order = await _db.HoaDon
            .AsNoTracking()
            .Include(h => h.ChiTiet)
            .Include(h => h.ThanhToan)
            .Where(h => h.MaHoaDon == key || (numId > 0 && h.Id == numId) || h.SdtNguoiNhan == key)
            .OrderByDescending(h => h.Id)
            .FirstOrDefaultAsync();

        if (order == null)
        {
            return NotFound(new { success = false, message = $"Không tìm thấy hóa đơn \"{key}\"" });
        }

        var formatted = FormatOrder(order);
        return Ok(new { success = true, order = formatted, data = formatted });
    }

    [AllowAnonymous]
    [HttpPost]
    public async Task<IActionResult> Create([FromBody] CreateOrderRequest req)
    {
        long? accountId = long.TryParse(User.FindFirstValue(ClaimTypes.NameIdentifier), out var parsed) ? parsed : null;
        var result = await _orderService.CreateOrderAsync(req, accountId);
        return StatusCode(201, new
        {
            success = true,
            orderId = ((dynamic)result).orderId,
            id = ((dynamic)result).id,
            dbId = ((dynamic)result).dbId,
            totalAmount = ((dynamic)result).totalAmount,
            message = "Tạo đơn hàng thành công!"
        });
    }

    [AllowAnonymous]
    [HttpPut("{id}/status")]
    public async Task<IActionResult> UpdateStatus(string id, [FromBody] UpdateOrderStatusRequest req)
    {
        var rawStatus = (req.Status ?? req.OrderStatus ?? "").Trim().ToLowerInvariant();
        if (string.IsNullOrEmpty(rawStatus) && string.IsNullOrEmpty(req.PaymentStatus))
        {
            return BadRequest(new { success = false, message = "Trạng thái là bắt buộc!" });
        }

        var isCancelOnly = (rawStatus == "cancelled" || rawStatus == "da_huy") && string.IsNullOrEmpty(req.PaymentStatus);
        if (!isCancelOnly)
        {
            if (User.Identity?.IsAuthenticated != true)
            {
                return Unauthorized(new { success = false, message = "Yêu cầu đăng nhập (Thiếu JWT token xác thực)!" });
            }
            if (!User.IsInRole("admin") && !User.IsInRole("staff"))
            {
                return StatusCode(403, new { success = false, message = "Bạn không có quyền cập nhật trạng thái đơn hàng này!" });
            }
        }

        var updated = await _orderService.UpdateOrderStatusAsync(id, req.Status ?? req.OrderStatus, req.PaymentStatus);
        if (!updated)
        {
            return NotFound(new { success = false, message = $"Không tìm thấy hóa đơn \"{id}\"" });
        }

        return Ok(new { success = true, message = $"Cập nhật trạng thái hóa đơn sang {req.Status ?? req.OrderStatus ?? req.PaymentStatus} thành công!" });
    }

    [Authorize(Roles = "admin,staff")]
    [HttpPut("{id}")]
    public async Task<IActionResult> Update(string id, [FromBody] UpdateOrderRequest req)
    {
        long.TryParse(id, out var numId);
        var order = await _db.HoaDon.Include(h => h.ThanhToan)
            .FirstOrDefaultAsync(h => h.MaHoaDon == id || (numId > 0 && h.Id == numId));

        if (order == null) return NotFound(new { success = false, message = $"Không tìm thấy hóa đơn \"{id}\"" });

        if (!string.IsNullOrWhiteSpace(req.CustomerName)) order.TenNguoiNhan = req.CustomerName.Trim();
        if (!string.IsNullOrWhiteSpace(req.CustomerPhone)) order.SdtNguoiNhan = req.CustomerPhone.Trim();
        if (!string.IsNullOrWhiteSpace(req.CustomerAddress)) order.DiaChiGiaoHang = req.CustomerAddress.Trim();
        if (req.Note != null) order.GhiChu = req.Note;
        if (!string.IsNullOrWhiteSpace(req.OrderStatus)) order.TrangThaiHoaDon = req.OrderStatus.Trim();
        order.NgayCapNhat = DateTime.UtcNow;

        if (!string.IsNullOrWhiteSpace(req.PaymentStatus) && order.ThanhToan != null)
        {
            order.ThanhToan.TrangThai = req.PaymentStatus is "paid" or "da_thanh_toan" ? "da_thanh_toan" : "cho_thanh_toan";
        }

        await _db.SaveChangesAsync();
        return Ok(new { success = true, message = $"Đã cập nhật thông tin hóa đơn #{id} thành công!" });
    }

    [Authorize(Roles = "admin,staff")]
    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(string id)
    {
        long.TryParse(id, out var numId);
        var order = await _db.HoaDon.FirstOrDefaultAsync(h => h.MaHoaDon == id || (numId > 0 && h.Id == numId));
        if (order == null) return NotFound(new { success = false, message = $"Không tìm thấy hóa đơn \"{id}\"" });

        _db.HoaDon.Remove(order);
        await _db.SaveChangesAsync();
        return Ok(new { success = true, message = $"Đã xóa hóa đơn {id} thành công!" });
    }

    private static object FormatOrder(HoaDon dh)
    {
        var items = dh.ChiTiet.OrderBy(c => c.Id).Select(it =>
        {
            var toppingsList = new List<string>();
            if (!string.IsNullOrWhiteSpace(it.DanhSachTopping))
            {
                try
                {
                    using var doc = JsonDocument.Parse(it.DanhSachTopping);
                    if (doc.RootElement.ValueKind == JsonValueKind.Array)
                    {
                        foreach (var el in doc.RootElement.EnumerateArray())
                        {
                            if (el.ValueKind == JsonValueKind.String) toppingsList.Add(el.GetString() ?? "");
                            else if (el.ValueKind == JsonValueKind.Object && el.TryGetProperty("name", out var n)) toppingsList.Add(n.GetString() ?? "");
                        }
                    }
                }
                catch { }
            }

            return new
            {
                name = it.TenSanPham,
                size = it.KichThuoc,
                sugar = it.MucDuong,
                ice = it.MucDa,
                toppings = toppingsList,
                unitPrice = it.DonGia,
                quantity = it.SoLuong,
                subtotal = it.ThanhTien,
                totalPrice = it.ThanhTien
            };
        }).ToList();

        var payStatus = dh.ThanhToan?.TrangThai is "da_thanh_toan" or "thanh_cong" ? "paid" : "pending";
        return new
        {
            id = dh.MaHoaDon,
            orderId = dh.MaHoaDon,
            invoiceId = dh.MaHoaDon,
            ma_hoa_don = dh.MaHoaDon,
            ma_don_hang = dh.MaHoaDon,
            dbId = dh.Id,
            customerName = dh.TenNguoiNhan,
            phone = dh.SdtNguoiNhan,
            customerPhone = dh.SdtNguoiNhan,
            address = dh.DiaChiGiaoHang,
            customerAddress = dh.DiaChiGiaoHang,
            note = dh.GhiChu ?? "",
            notes = dh.GhiChu ?? "",
            itemsTotal = dh.TongTienMon,
            shippingFee = dh.PhiVanChuyen,
            discount = dh.SoTienGiamGia,
            discountAmount = dh.SoTienGiamGia,
            totalAmount = dh.TongThanhToan,
            status = dh.TrangThaiHoaDon,
            orderStatus = dh.TrangThaiHoaDon,
            paymentMethod = dh.ThanhToan?.PhuongThuc ?? "cod",
            paymentStatus = payStatus,
            createdAt = dh.NgayLap.ToString("O"),
            items
        };
    }
}
