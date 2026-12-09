using System.Security.Claims;
using System.Text.RegularExpressions;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TeaJoy.Api.Data;
using TeaJoy.Api.DTOs;
using TeaJoy.Api.Models;
using TeaJoy.Api.Services;

namespace TeaJoy.Api.Controllers;

[ApiController]
[Route("api/auth")]
public class AuthController : ControllerBase
{
    private static readonly Regex VnPhoneRegex = new(@"^(0|\+84)(3|5|7|8|9)[0-9]{8}$", RegexOptions.Compiled);
    private readonly AppDbContext _db;
    private readonly JwtService _jwt;

    public AuthController(AppDbContext db, JwtService jwt)
    {
        _db = db;
        _jwt = jwt;
    }

    [HttpPost("register")]
    public async Task<IActionResult> Register([FromBody] RegisterRequest req)
    {
        if (string.IsNullOrWhiteSpace(req.Username) || string.IsNullOrWhiteSpace(req.Password) || string.IsNullOrWhiteSpace(req.Phone))
        {
            return BadRequest(new { success = false, message = "Vui lòng điền đầy đủ Tên đăng nhập, Mật khẩu và Số điện thoại!" });
        }

        var cleanPhone = Regex.Replace(req.Phone.Trim(), @"\s+", "");
        if (!VnPhoneRegex.IsMatch(cleanPhone))
        {
            return BadRequest(new { success = false, message = "Số điện thoại không hợp lệ! Vui lòng nhập đúng 10 số (bắt đầu bằng 03, 05, 07, 08, 09)." });
        }

        var cleanUsername = req.Username.Trim();
        var exists = await _db.TaiKhoan.AnyAsync(t => t.TenDangNhap == cleanUsername || t.SoDienThoai == cleanPhone);
        if (exists)
        {
            return BadRequest(new { success = false, message = "Tên đăng nhập hoặc số điện thoại này đã tồn tại trên hệ thống!" });
        }

        var account = new TaiKhoan
        {
            TenDangNhap = cleanUsername,
            MatKhauHash = BCrypt.Net.BCrypt.HashPassword(req.Password),
            Email = string.IsNullOrWhiteSpace(req.Email) ? null : req.Email.Trim(),
            SoDienThoai = cleanPhone,
            VaiTro = "khach_hang",
            TrangThai = "hoat_dong",
            NgayTao = DateTime.UtcNow,
            NgayCapNhat = DateTime.UtcNow
        };
        _db.TaiKhoan.Add(account);
        await _db.SaveChangesAsync();

        var fullName = string.IsNullOrWhiteSpace(req.FullName) ? cleanUsername : req.FullName.Trim();
        var customer = new KhachHang
        {
            TaiKhoanId = account.Id,
            HoTen = fullName,
            DiemTichLuy = 50,
            HangThanhVien = "dong",
            TongChiTieu = 0m,
            SoDonDaMua = 0,
            NgayTao = DateTime.UtcNow,
            NgayCapNhat = DateTime.UtcNow
        };
        _db.KhachHang.Add(customer);
        await _db.SaveChangesAsync();

        var token = _jwt.GenerateToken(account.Id, account.TenDangNhap, "customer");
        return StatusCode(201, new
        {
            success = true,
            message = "Đăng ký tài khoản Khách Hàng thành công! Tặng bạn 50 điểm thưởng 🎁",
            user = new
            {
                id = $"USR-{account.Id}",
                dbId = account.Id,
                customerId = customer.Id,
                username = account.TenDangNhap,
                fullName,
                role = "customer",
                phone = account.SoDienThoai,
                email = account.Email ?? "",
                points = 50,
                tier = "Đồng"
            },
            token
        });
    }

    [HttpPost("login")]
    public async Task<IActionResult> Login([FromBody] LoginRequest req)
    {
        if (string.IsNullOrWhiteSpace(req.Username) || string.IsNullOrWhiteSpace(req.Password))
        {
            return BadRequest(new { success = false, message = "Vui lòng nhập tên đăng nhập và mật khẩu!" });
        }

        var identifier = req.Username.Trim();
        var account = await _db.TaiKhoan
            .Include(t => t.KhachHang)
            .Include(t => t.NhanVien)
            .FirstOrDefaultAsync(t => t.TenDangNhap == identifier || t.SoDienThoai == identifier);

        if (account == null)
        {
            return Unauthorized(new { success = false, message = "Tên đăng nhập hoặc mật khẩu không chính xác!" });
        }

        if (account.TrangThai == "tam_khoa")
        {
            return StatusCode(403, new { success = false, message = "Tài khoản này đang bị tạm khóa!" });
        }

        bool isMatch = false;
        if (account.MatKhauHash.StartsWith("$2a$") || account.MatKhauHash.StartsWith("$2b$") || account.MatKhauHash.StartsWith("$2y$"))
        {
            isMatch = BCrypt.Net.BCrypt.Verify(req.Password, account.MatKhauHash);
        }
        else if (req.Password == account.MatKhauHash)
        {
            isMatch = true;
            account.MatKhauHash = BCrypt.Net.BCrypt.HashPassword(req.Password);
        }

        if (!isMatch)
        {
            return Unauthorized(new { success = false, message = "Tên đăng nhập hoặc mật khẩu không chính xác!" });
        }

        account.LanDangNhapCuoi = DateTime.UtcNow;
        await _db.SaveChangesAsync();

        var role = JwtService.MapRole(account.VaiTro);
        var fullName = account.NhanVien?.HoTen ?? account.KhachHang?.HoTen ?? account.TenDangNhap;
        var token = _jwt.GenerateToken(account.Id, account.TenDangNhap, role);

        return Ok(new
        {
            success = true,
            message = $"Đăng nhập thành công! Chào mừng {fullName}",
            user = MapUserDto(account, role, fullName),
            token
        });
    }

    [Authorize]
    [HttpGet("me")]
    public async Task<IActionResult> Me()
    {
        var idClaim = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (!long.TryParse(idClaim, out var accountId))
        {
            return Unauthorized(new { success = false, message = "Chưa đăng nhập" });
        }

        var account = await _db.TaiKhoan
            .Include(t => t.KhachHang)
            .Include(t => t.NhanVien)
            .FirstOrDefaultAsync(t => t.Id == accountId);

        if (account == null)
        {
            return Unauthorized(new { success = false, message = "Phiên đăng nhập hết hạn, vui lòng đăng nhập lại" });
        }

        var role = JwtService.MapRole(account.VaiTro);
        var fullName = account.NhanVien?.HoTen ?? account.KhachHang?.HoTen ?? account.TenDangNhap;
        return Ok(new { success = true, user = MapUserDto(account, role, fullName) });
    }

    [Authorize]
    [HttpPut("change-password")]
    public async Task<IActionResult> ChangePassword([FromBody] ChangePasswordRequest req)
    {
        if (string.IsNullOrWhiteSpace(req.NewPassword) || req.NewPassword.Length < 6)
        {
            return BadRequest(new { success = false, message = "Mật khẩu mới phải có ít nhất 6 ký tự!" });
        }

        var idClaim = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (!long.TryParse(idClaim, out var accountId))
        {
            return Unauthorized(new { success = false, message = "Chưa đăng nhập!" });
        }

        var account = await _db.TaiKhoan.FindAsync(accountId);
        if (account == null)
        {
            return NotFound(new { success = false, message = "Không tìm thấy tài khoản!" });
        }

        if (!string.IsNullOrEmpty(req.OldPassword))
        {
            bool validOld = account.MatKhauHash.StartsWith("$2")
                ? BCrypt.Net.BCrypt.Verify(req.OldPassword, account.MatKhauHash)
                : req.OldPassword == account.MatKhauHash;

            if (!validOld)
            {
                return BadRequest(new { success = false, message = "Mật khẩu cũ không chính xác!" });
            }
        }

        account.MatKhauHash = BCrypt.Net.BCrypt.HashPassword(req.NewPassword);
        account.NgayCapNhat = DateTime.UtcNow;
        await _db.SaveChangesAsync();

        return Ok(new { success = true, message = "Đổi mật khẩu tài khoản thành công!" });
    }

    private static object MapUserDto(TaiKhoan account, string role, string fullName) => new
    {
        id = account.NhanVien?.MaNhanVien ?? $"USR-{account.Id}",
        dbId = account.Id,
        customerId = account.KhachHang?.Id,
        username = account.TenDangNhap,
        fullName,
        role,
        position = account.NhanVien?.ChucVu ?? (role == "admin" ? "Quản Lý Cửa Hàng" : role == "customer" ? "Khách Hàng Thân Thiết" : "Nhân Viên Cửa Hàng"),
        email = account.Email ?? "",
        phone = account.SoDienThoai,
        points = account.KhachHang?.DiemTichLuy ?? 0,
        tier = account.KhachHang?.HangThanhVien ?? "dong"
    };
}
