using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TeaJoy.Api.Data;
using TeaJoy.Api.DTOs;
using TeaJoy.Api.Models;

namespace TeaJoy.Api.Controllers;

[ApiController]
[Route("api/products")]
public class ProductsController : ControllerBase
{
    private readonly AppDbContext _db;

    public ProductsController(AppDbContext db)
    {
        _db = db;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll([FromQuery] string? category, [FromQuery] string? search, [FromQuery] int? page, [FromQuery] int? limit)
    {
        var query = _db.SanPham.AsNoTracking().AsQueryable();

        if (!string.IsNullOrWhiteSpace(category) && category != "all")
        {
            var cat = category.Trim();
            query = query.Where(p => p.DanhMuc == cat);
        }

        if (!string.IsNullOrWhiteSpace(search))
        {
            var kw = search.Trim().ToLowerInvariant();
            query = query.Where(p => p.TenSanPham.ToLower().Contains(kw) || p.MaSku.ToLower().Contains(kw));
        }

        query = query.OrderBy(p => p.Id);

        if (page.HasValue || limit.HasValue)
        {
            var pageNum = Math.Max(1, page ?? 1);
            var limitNum = Math.Clamp(limit ?? 20, 1, 100);
            var total = await query.CountAsync();
            var rows = await query.Skip((pageNum - 1) * limitNum).Take(limitNum).ToListAsync();
            var items = rows.Select(MapProduct).ToList();

            return Ok(new
            {
                success = true,
                count = items.Count,
                data = items,
                products = items,
                meta = new { page = pageNum, limit = limitNum, total, totalPages = (int)Math.Ceiling(total / (double)limitNum) }
            });
        }

        var allRows = await query.ToListAsync();
        var list = allRows.Select(MapProduct).ToList();
        return Ok(new { success = true, count = list.Count, data = list, products = list });
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(string id)
    {
        var key = id.Trim();
        long.TryParse(key, out var numId);
        var prod = await _db.SanPham.AsNoTracking().FirstOrDefaultAsync(p => p.MaSku == key || (numId > 0 && p.Id == numId));
        if (prod == null)
        {
            return NotFound(new { success = false, message = $"Không tìm thấy sản phẩm \"{key}\"" });
        }
        var dto = MapProduct(prod);
        return Ok(new { success = true, data = dto, product = dto });
    }

    [Authorize(Roles = "admin,staff")]
    [HttpPost]
    public async Task<IActionResult> Create([FromBody] ProductRequest req)
    {
        if (string.IsNullOrWhiteSpace(req.Name))
        {
            return BadRequest(new { success = false, message = "Vui lòng nhập tên sản phẩm!" });
        }

        var sku = string.IsNullOrWhiteSpace(req.Sku) ? $"TS-{DateTimeOffset.UtcNow.ToUnixTimeMilliseconds() % 100000}" : req.Sku.Trim();
        var prod = new SanPham
        {
            MaSku = sku,
            DanhMuc = NormalizeCategory(req.Category),
            TenSanPham = req.Name.Trim(),
            MoTa = req.Description ?? "",
            GiaGoc = req.Price,
            GiaKhuyenMai = req.OriginalPrice ?? req.OldPrice,
            HinhAnhUrl = string.IsNullOrWhiteSpace(req.Image) ? "images/products/tra-sua-dodo-truyen-thong.jpg" : req.Image.Trim(),
            SoLuongTon = req.StockQty ?? 100,
            TrangThai = req.InStock ?? true,
            NgayTao = DateTime.UtcNow,
            NgayCapNhat = DateTime.UtcNow
        };

        _db.SanPham.Add(prod);
        await _db.SaveChangesAsync();

        var dto = MapProduct(prod);
        return StatusCode(201, new { success = true, id = prod.MaSku, dbId = prod.Id, data = dto, message = "Thêm sản phẩm thành công!" });
    }

    [Authorize(Roles = "admin,staff")]
    [HttpPut("{id}")]
    public async Task<IActionResult> Update(string id, [FromBody] ProductRequest req)
    {
        var key = id.Trim();
        long.TryParse(key, out var numId);
        var prod = await _db.SanPham.FirstOrDefaultAsync(p => p.MaSku == key || (numId > 0 && p.Id == numId));
        if (prod == null)
        {
            return NotFound(new { success = false, message = "Không tìm thấy sản phẩm!" });
        }

        if (!string.IsNullOrWhiteSpace(req.Name)) prod.TenSanPham = req.Name.Trim();
        if (!string.IsNullOrWhiteSpace(req.Category)) prod.DanhMuc = NormalizeCategory(req.Category);
        if (req.Price > 0) prod.GiaGoc = req.Price;
        if (req.OriginalPrice.HasValue || req.OldPrice.HasValue) prod.GiaKhuyenMai = req.OriginalPrice ?? req.OldPrice;
        if (!string.IsNullOrWhiteSpace(req.Image)) prod.HinhAnhUrl = req.Image.Trim();
        if (req.StockQty.HasValue) prod.SoLuongTon = req.StockQty.Value;
        if (req.Description != null) prod.MoTa = req.Description;
        if (req.InStock.HasValue) prod.TrangThai = req.InStock.Value;
        prod.NgayCapNhat = DateTime.UtcNow;

        await _db.SaveChangesAsync();
        return Ok(new { success = true, data = MapProduct(prod), message = "Cập nhật sản phẩm thành công!" });
    }

    [Authorize(Roles = "admin,staff")]
    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(string id)
    {
        var key = id.Trim();
        long.TryParse(key, out var numId);
        var prod = await _db.SanPham.FirstOrDefaultAsync(p => p.MaSku == key || (numId > 0 && p.Id == numId));
        if (prod == null)
        {
            return NotFound(new { success = false, message = "Không tìm thấy sản phẩm!" });
        }

        _db.SanPham.Remove(prod);
        await _db.SaveChangesAsync();
        return Ok(new { success = true, message = "Đã xóa sản phẩm thành công!" });
    }

    private static object MapProduct(SanPham r) => new
    {
        id = r.MaSku,
        dbId = r.Id,
        sku = r.MaSku,
        category = r.DanhMuc,
        name = r.TenSanPham,
        description = r.MoTa ?? "",
        price = r.GiaGoc,
        oldPrice = r.GiaKhuyenMai,
        image = r.HinhAnhUrl,
        stockQty = r.SoLuongTon,
        soldQty = r.DaBan,
        sold = r.DaBan,
        rating = r.DanhGiaTb,
        inStock = r.TrangThai && r.SoLuongTon > 0
    };

    private static string NormalizeCategory(string? cat)
    {
        if (string.IsNullOrWhiteSpace(cat)) return "tra-sua";
        var c = cat.Trim().ToLowerInvariant().Replace('_', '-');
        if (c.Contains("mochi-lanh")) return "mochi-lanh";
        if (c.Contains("mochi")) return "mochi";
        if (c.Contains("tiramisu")) return "tiramisu";
        if (c.Contains("cookies")) return "cookies";
        if (c.Contains("matcha")) return "matcha-special";
        if (c.Contains("trai-cay") || c.Contains("hoa-qua")) return "tra-trai-cay";
        return "tra-sua";
    }
}

[ApiController]
[Route("api/toppings")]
public class ToppingsController : ControllerBase
{
    private readonly AppDbContext _db;

    public ToppingsController(AppDbContext db)
    {
        _db = db;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var list = await _db.Topping.AsNoTracking()
            .OrderBy(t => t.Id)
            .Select(t => new
            {
                id = t.MaTopping,
                dbId = t.Id,
                name = t.TenTopping,
                price = t.GiaThem,
                image = t.HinhAnhUrl,
                inStock = t.TrangThai
            })
            .ToListAsync();

        return Ok(new { success = true, count = list.Count, data = list, toppings = list });
    }

    [Authorize(Roles = "admin,staff")]
    [HttpPost]
    public async Task<IActionResult> Create([FromBody] ToppingRequest req)
    {
        var topping = new Topping
        {
            MaTopping = string.IsNullOrWhiteSpace(req.Code) ? $"top-{DateTimeOffset.UtcNow.ToUnixTimeMilliseconds() % 100000}" : req.Code.Trim(),
            TenTopping = req.Name.Trim(),
            GiaThem = req.Price,
            HinhAnhUrl = req.Image ?? "images/toppings/tran-chau-den.jpg",
            TrangThai = req.InStock ?? true,
            NgayTao = DateTime.UtcNow
        };
        _db.Topping.Add(topping);
        await _db.SaveChangesAsync();

        return StatusCode(201, new { success = true, data = new { id = topping.MaTopping, dbId = topping.Id, name = topping.TenTopping, price = topping.GiaThem, inStock = topping.TrangThai } });
    }

    [Authorize(Roles = "admin,staff")]
    [HttpPut("{id}")]
    public async Task<IActionResult> Update(string id, [FromBody] ToppingRequest req)
    {
        long.TryParse(id, out var numId);
        var topping = await _db.Topping.FirstOrDefaultAsync(t => t.MaTopping == id || (numId > 0 && t.Id == numId));
        if (topping == null) return NotFound(new { success = false, message = "Không tìm thấy topping!" });

        if (!string.IsNullOrWhiteSpace(req.Name)) topping.TenTopping = req.Name.Trim();
        topping.GiaThem = req.Price;
        if (req.InStock.HasValue) topping.TrangThai = req.InStock.Value;
        await _db.SaveChangesAsync();
        return Ok(new { success = true, message = "Cập nhật topping thành công!" });
    }

    [Authorize(Roles = "admin,staff")]
    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(string id)
    {
        long.TryParse(id, out var numId);
        var topping = await _db.Topping.FirstOrDefaultAsync(t => t.MaTopping == id || (numId > 0 && t.Id == numId));
        if (topping == null) return NotFound(new { success = false, message = "Không tìm thấy topping!" });

        _db.Topping.Remove(topping);
        await _db.SaveChangesAsync();
        return Ok(new { success = true, message = "Đã xóa topping thành công!" });
    }
}
