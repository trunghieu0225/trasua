using System.Text.Json;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TeaJoy.Api.Data;
using TeaJoy.Api.Models;

namespace TeaJoy.Api.Controllers;

[ApiController]
[Route("api/customers")]
public class CustomersController : ControllerBase
{
    private readonly AppDbContext _db;

    public CustomersController(AppDbContext db)
    {
        _db = db;
    }

    [Authorize(Roles = "admin,staff")]
    [HttpGet]
    public async Task<IActionResult> GetAll([FromQuery] string? search)
    {
        var query = _db.KhachHang.AsNoTracking().Include(k => k.TaiKhoan).AsQueryable();

        if (!string.IsNullOrWhiteSpace(search))
        {
            var kw = search.Trim().ToLowerInvariant();
            query = query.Where(k =>
                k.HoTen.ToLower().Contains(kw) ||
                (k.TaiKhoan != null && (k.TaiKhoan.SoDienThoai.Contains(kw) || k.TaiKhoan.TenDangNhap.ToLower().Contains(kw))));
        }

        var rows = await query.OrderByDescending(k => k.Id).ToListAsync();
        var data = rows.Select(k => new
        {
            id = k.Id,
            tai_khoan_id = k.TaiKhoanId,
            fullName = k.HoTen,
            ho_ten = k.HoTen,
            username = k.TaiKhoan?.TenDangNhap ?? "",
            phone = k.TaiKhoan?.SoDienThoai ?? "",
            so_dien_thoai = k.TaiKhoan?.SoDienThoai ?? "",
            email = k.TaiKhoan?.Email ?? "",
            address = k.DiaChiMacDinh ?? "",
            points = k.DiemTichLuy,
            diem_tich_luy = k.DiemTichLuy,
            tier = k.HangThanhVien,
            hang_thanh_vien = k.HangThanhVien,
            totalSpent = k.TongChiTieu,
            orderCount = k.SoDonDaMua,
            status = k.TaiKhoan?.TrangThai ?? "hoat_dong"
        }).ToList();

        return Ok(new { success = true, count = data.Count, data });
    }

    [HttpGet("profile/{accountId}")]
    public async Task<IActionResult> GetProfile(long accountId)
    {
        var kh = await _db.KhachHang.AsNoTracking().Include(k => k.TaiKhoan)
            .FirstOrDefaultAsync(k => k.TaiKhoanId == accountId || k.Id == accountId);

        if (kh == null) return NotFound(new { success = false, message = "Không tìm thấy hồ sơ khách hàng!" });

        return Ok(new
        {
            success = true,
            data = new
            {
                id = kh.Id,
                tai_khoan_id = kh.TaiKhoanId,
                fullName = kh.HoTen,
                phone = kh.TaiKhoan?.SoDienThoai ?? "",
                email = kh.TaiKhoan?.Email ?? "",
                address = kh.DiaChiMacDinh ?? "",
                points = kh.DiemTichLuy,
                tier = kh.HangThanhVien,
                totalSpent = kh.TongChiTieu,
                orderCount = kh.SoDonDaMua
            }
        });
    }

    [Authorize(Roles = "admin,staff")]
    [HttpPost]
    public async Task<IActionResult> Create([FromBody] JsonElement body)
    {
        var fullName = GetStr(body, "fullName", "ho_ten") ?? "Khách Hàng Mới";
        var phone = GetStr(body, "phone", "so_dien_thoai") ?? "";
        var email = GetStr(body, "email");
        var address = GetStr(body, "address", "dia_chi");
        var points = body.TryGetProperty("points", out var pts) && pts.TryGetInt32(out var pv) ? pv : 0;

        if (string.IsNullOrWhiteSpace(phone))
        {
            return BadRequest(new { success = false, message = "Số điện thoại là bắt buộc!" });
        }

        var username = $"kh_{phone}_{DateTimeOffset.UtcNow.ToUnixTimeMilliseconds() % 1000}";
        var acc = new TaiKhoan
        {
            TenDangNhap = username,
            MatKhauHash = BCrypt.Net.BCrypt.HashPassword("123456"),
            Email = string.IsNullOrWhiteSpace(email) ? null : email,
            SoDienThoai = phone.Trim(),
            VaiTro = "khach_hang",
            TrangThai = "hoat_dong"
        };
        _db.TaiKhoan.Add(acc);
        await _db.SaveChangesAsync();

        var kh = new KhachHang
        {
            TaiKhoanId = acc.Id,
            HoTen = fullName.Trim(),
            DiaChiMacDinh = address,
            DiemTichLuy = points,
            HangThanhVien = "dong"
        };
        _db.KhachHang.Add(kh);
        await _db.SaveChangesAsync();

        return StatusCode(201, new { success = true, customerId = kh.Id, data = new { id = kh.Id, fullName = kh.HoTen, phone = acc.SoDienThoai, points = kh.DiemTichLuy } });
    }

    [Authorize(Roles = "admin,staff")]
    [HttpPut("{id}")]
    public async Task<IActionResult> Update(long id, [FromBody] JsonElement body)
    {
        var kh = await _db.KhachHang.Include(k => k.TaiKhoan).FirstOrDefaultAsync(k => k.Id == id || k.TaiKhoanId == id);
        if (kh == null) return NotFound(new { success = false, message = "Không tìm thấy khách hàng!" });

        var fullName = GetStr(body, "fullName", "ho_ten");
        if (!string.IsNullOrWhiteSpace(fullName)) kh.HoTen = fullName.Trim();
        var address = GetStr(body, "address", "dia_chi");
        if (address != null) kh.DiaChiMacDinh = address;
        if (body.TryGetProperty("points", out var pts) && pts.TryGetInt32(out var pv)) kh.DiemTichLuy = Math.Max(0, pv);
        kh.NgayCapNhat = DateTime.UtcNow;

        await _db.SaveChangesAsync();
        return Ok(new { success = true, message = "Cập nhật khách hàng thành công!" });
    }

    [Authorize(Roles = "admin,staff")]
    [HttpPut("{id}/points")]
    public async Task<IActionResult> UpdatePoints(long id, [FromBody] JsonElement body)
    {
        var kh = await _db.KhachHang.FirstOrDefaultAsync(k => k.Id == id || k.TaiKhoanId == id);
        if (kh == null) return NotFound(new { success = false, message = "Không tìm thấy khách hàng!" });

        if (body.TryGetProperty("points", out var pts) && pts.TryGetInt32(out var pv))
        {
            kh.DiemTichLuy = Math.Max(0, pv);
        }
        await _db.SaveChangesAsync();
        return Ok(new { success = true, points = kh.DiemTichLuy, message = "Cập nhật điểm tích lũy thành công!" });
    }

    [Authorize(Roles = "admin,staff")]
    [HttpPut("{id}/toggle-lock")]
    public async Task<IActionResult> ToggleLock(long id)
    {
        var kh = await _db.KhachHang.Include(k => k.TaiKhoan).FirstOrDefaultAsync(k => k.Id == id || k.TaiKhoanId == id);
        if (kh?.TaiKhoan == null) return NotFound(new { success = false, message = "Không tìm thấy khách hàng!" });

        kh.TaiKhoan.TrangThai = kh.TaiKhoan.TrangThai == "tam_khoa" ? "hoat_dong" : "tam_khoa";
        await _db.SaveChangesAsync();
        return Ok(new { success = true, status = kh.TaiKhoan.TrangThai, message = "Đã đổi trạng thái khóa tài khoản!" });
    }

    [Authorize(Roles = "admin,staff")]
    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(long id)
    {
        var kh = await _db.KhachHang.Include(k => k.TaiKhoan).FirstOrDefaultAsync(k => k.Id == id || k.TaiKhoanId == id);
        if (kh == null) return NotFound(new { success = false, message = "Không tìm thấy khách hàng!" });

        if (kh.TaiKhoan != null) _db.TaiKhoan.Remove(kh.TaiKhoan);
        else _db.KhachHang.Remove(kh);

        await _db.SaveChangesAsync();
        return Ok(new { success = true, message = "Đã xóa khách hàng thành công!" });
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
[Route("api/staff")]
public class StaffController : ControllerBase
{
    private readonly AppDbContext _db;

    public StaffController(AppDbContext db)
    {
        _db = db;
    }

    [Authorize(Roles = "admin,staff")]
    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var rows = await _db.NhanVien.AsNoTracking().Include(n => n.TaiKhoan).OrderByDescending(n => n.Id).ToListAsync();
        var data = rows.Select(nv => new
        {
            id = nv.Id,
            ma_nhan_vien = nv.MaNhanVien,
            ho_ten = nv.HoTen,
            chuc_vu = nv.ChucVu,
            cccd = nv.Cccd,
            gioi_tinh = nv.GioiTinh,
            dia_chi = nv.DiaChi,
            luong_co_ban = nv.LuongCoBan,
            ngay_vao_lam = nv.NgayVaoLam,
            trang_thai_lam_viec = nv.TrangThaiLamViec,
            tai_khoan_id = nv.TaiKhoanId,
            ten_dang_nhap = nv.TaiKhoan?.TenDangNhap ?? "",
            email = nv.TaiKhoan?.Email ?? "",
            so_dien_thoai = nv.TaiKhoan?.SoDienThoai ?? "",
            vai_tro = nv.TaiKhoan?.VaiTro ?? "nhan_vien",
            trang_thai_tai_khoan = nv.TaiKhoan?.TrangThai ?? "hoat_dong"
        }).ToList();

        return Ok(new { success = true, count = data.Count, data });
    }

    [Authorize(Roles = "admin,staff")]
    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(long id)
    {
        var nv = await _db.NhanVien.AsNoTracking().Include(n => n.TaiKhoan).FirstOrDefaultAsync(n => n.Id == id);
        if (nv == null) return NotFound(new { success = false, message = "Không tìm thấy nhân viên" });
        return Ok(new { success = true, data = nv });
    }

    [Authorize(Roles = "admin")]
    [HttpPost]
    public async Task<IActionResult> Create([FromBody] JsonElement body)
    {
        var hoTen = GetStr(body, "ho_ten", "fullName") ?? "";
        var tenDangNhap = GetStr(body, "ten_dang_nhap", "username") ?? "";
        var matKhau = GetStr(body, "mat_khau", "password") ?? "123456";
        var sdt = GetStr(body, "so_dien_thoai", "phone") ?? "";
        var chucVu = GetStr(body, "chuc_vu", "position") ?? "nhan_vien";
        var vaiTro = GetStr(body, "vai_tro") ?? "nhan_vien";
        var email = GetStr(body, "email");
        decimal luong = body.TryGetProperty("luong_co_ban", out var l1) && l1.TryGetDecimal(out var lv1) ? lv1
            : (body.TryGetProperty("luong", out var l2) && l2.TryGetDecimal(out var lv2) ? lv2 : 6000000m);

        if (string.IsNullOrWhiteSpace(hoTen) || string.IsNullOrWhiteSpace(tenDangNhap) || string.IsNullOrWhiteSpace(sdt))
        {
            return BadRequest(new { success = false, message = "Vui lòng điền đủ Họ tên, Tên đăng nhập, Số điện thoại và Chức vụ!" });
        }

        if (await _db.TaiKhoan.AnyAsync(t => t.TenDangNhap == tenDangNhap.Trim() || t.SoDienThoai == sdt.Trim()))
        {
            return BadRequest(new { success = false, message = "Tên đăng nhập hoặc số điện thoại đã tồn tại!" });
        }

        var acc = new TaiKhoan
        {
            TenDangNhap = tenDangNhap.Trim(),
            MatKhauHash = BCrypt.Net.BCrypt.HashPassword(matKhau),
            Email = string.IsNullOrWhiteSpace(email) ? null : email.Trim(),
            SoDienThoai = sdt.Trim(),
            VaiTro = vaiTro,
            TrangThai = "hoat_dong"
        };
        _db.TaiKhoan.Add(acc);
        await _db.SaveChangesAsync();

        var nv = new NhanVien
        {
            TaiKhoanId = acc.Id,
            MaNhanVien = $"NV-{DateTimeOffset.UtcNow.ToUnixTimeMilliseconds() % 100000}",
            HoTen = hoTen.Trim(),
            ChucVu = chucVu.Trim(),
            LuongCoBan = luong,
            NgayVaoLam = DateTime.UtcNow.Date,
            TrangThaiLamViec = "dang_lam"
        };
        _db.NhanVien.Add(nv);
        await _db.SaveChangesAsync();

        return StatusCode(201, new { success = true, data = new { id = nv.Id, ma_nhan_vien = nv.MaNhanVien, ho_ten = nv.HoTen, chuc_vu = nv.ChucVu }, message = "Thêm nhân viên thành công!" });
    }

    [Authorize(Roles = "admin")]
    [HttpPut("{id}")]
    public async Task<IActionResult> Update(long id, [FromBody] JsonElement body)
    {
        var nv = await _db.NhanVien.Include(n => n.TaiKhoan).FirstOrDefaultAsync(n => n.Id == id);
        if (nv == null) return NotFound(new { success = false, message = "Không tìm thấy nhân viên!" });

        var hoTen = GetStr(body, "ho_ten", "fullName");
        if (!string.IsNullOrWhiteSpace(hoTen)) nv.HoTen = hoTen.Trim();
        var chucVu = GetStr(body, "chuc_vu", "position");
        if (!string.IsNullOrWhiteSpace(chucVu)) nv.ChucVu = chucVu.Trim();
        if (body.TryGetProperty("luong_co_ban", out var l1) && l1.TryGetDecimal(out var lv1)) nv.LuongCoBan = lv1;
        else if (body.TryGetProperty("luong", out var l2) && l2.TryGetDecimal(out var lv2)) nv.LuongCoBan = lv2;
        nv.NgayCapNhat = DateTime.UtcNow;

        await _db.SaveChangesAsync();
        return Ok(new { success = true, message = "Cập nhật nhân viên thành công!" });
    }

    [Authorize(Roles = "admin")]
    [HttpPut("{id}/toggle-status")]
    public async Task<IActionResult> ToggleStatus(long id)
    {
        var nv = await _db.NhanVien.Include(n => n.TaiKhoan).FirstOrDefaultAsync(n => n.Id == id);
        if (nv?.TaiKhoan == null) return NotFound(new { success = false, message = "Không tìm thấy nhân viên!" });

        nv.TaiKhoan.TrangThai = nv.TaiKhoan.TrangThai == "tam_khoa" ? "hoat_dong" : "tam_khoa";
        await _db.SaveChangesAsync();
        return Ok(new { success = true, status = nv.TaiKhoan.TrangThai });
    }

    [Authorize(Roles = "admin")]
    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(long id)
    {
        var nv = await _db.NhanVien.Include(n => n.TaiKhoan).FirstOrDefaultAsync(n => n.Id == id);
        if (nv == null) return NotFound(new { success = false, message = "Không tìm thấy nhân viên!" });

        if (nv.TaiKhoan != null) _db.TaiKhoan.Remove(nv.TaiKhoan);
        else _db.NhanVien.Remove(nv);
        await _db.SaveChangesAsync();
        return Ok(new { success = true, message = "Đã xóa nhân viên thành công!" });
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
