using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TeaJoy.Api.Data;
using TeaJoy.Api.DTOs;
using TeaJoy.Api.Models;
using TeaJoy.Api.Realtime;

namespace TeaJoy.Api.Controllers;

[ApiController]
[Route("api/notifications")]
public class NotificationsController : ControllerBase
{
    private readonly AppDbContext _db;
    private readonly SseHub _sse;

    public NotificationsController(AppDbContext db, SseHub sse)
    {
        _db = db;
        _sse = sse;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var rows = await _db.ThongBao.AsNoTracking().OrderByDescending(n => n.Id).Take(100).ToListAsync();
        var data = rows.Select(n => new
        {
            id = n.MaThongBao,
            dbId = n.Id,
            orderId = n.MaHoaDon,
            customerName = n.TenKhachHang,
            customerPhone = n.SdtKhachHang ?? "",
            amount = n.SoTien,
            bankName = n.NganHang ?? "VietinBank (CN Tiên Sơn)",
            accountNumber = n.SoTaiKhoan ?? "0868870869",
            accountName = n.TenTaiKhoan ?? "NGO MANH HIEU",
            note = n.NoiDung ?? "",
            status = n.TrangThai,
            createdAt = n.NgayTao.ToString("O")
        }).ToList();

        return Ok(new { success = true, count = data.Count, unreadCount = data.Count(x => x.status == "unread"), data });
    }

    [HttpPost("transfer")]
    public async Task<IActionResult> CreateTransfer([FromBody] TransferNotificationRequest req)
    {
        var notif = new ThongBao
        {
            MaThongBao = $"NOTIF-{DateTimeOffset.UtcNow.ToUnixTimeMilliseconds()}",
            MaHoaDon = string.IsNullOrWhiteSpace(req.OrderId) ? $"TS-{Random.Shared.Next(1000, 9999)}" : req.OrderId.Trim(),
            TenKhachHang = string.IsNullOrWhiteSpace(req.CustomerName) ? "Khách Hàng" : req.CustomerName.Trim(),
            SdtKhachHang = req.CustomerPhone ?? "",
            SoTien = req.Amount,
            NganHang = string.IsNullOrWhiteSpace(req.BankName) ? "VietinBank (CN Tiên Sơn)" : req.BankName,
            SoTaiKhoan = string.IsNullOrWhiteSpace(req.AccountNumber) ? "0868870869" : req.AccountNumber,
            TenTaiKhoan = string.IsNullOrWhiteSpace(req.AccountName) ? "NGO MANH HIEU" : req.AccountName,
            NoiDung = string.IsNullOrWhiteSpace(req.Note) ? "Chuyển khoản thanh toán đơn hàng" : req.Note,
            TrangThai = "unread",
            NgayTao = DateTime.UtcNow
        };
        _db.ThongBao.Add(notif);
        await _db.SaveChangesAsync();

        var dto = new
        {
            id = notif.MaThongBao,
            dbId = notif.Id,
            orderId = notif.MaHoaDon,
            customerName = notif.TenKhachHang,
            customerPhone = notif.SdtKhachHang,
            amount = notif.SoTien,
            bankName = notif.NganHang,
            accountNumber = notif.SoTaiKhoan,
            accountName = notif.TenTaiKhoan,
            note = notif.NoiDung,
            status = notif.TrangThai,
            createdAt = notif.NgayTao.ToString("O")
        };

        await _sse.BroadcastAsync("notification:new", dto);
        return StatusCode(201, new { success = true, message = "Đã gửi thông báo chuyển khoản tới Quản lý và Nhân viên", data = dto });
    }

    [HttpPut("{id}/read")]
    public async Task<IActionResult> MarkRead(string id)
    {
        long.TryParse(id, out var numId);
        var notif = await _db.ThongBao.FirstOrDefaultAsync(n => n.MaThongBao == id || (numId > 0 && n.Id == numId));
        if (notif != null)
        {
            notif.TrangThai = "read";
            await _db.SaveChangesAsync();
        }
        return Ok(new { success = true, message = "Đã đánh dấu đã đọc" });
    }
}

[ApiController]
[Route("api/tasks")]
public class TasksController : ControllerBase
{
    private readonly AppDbContext _db;

    public TasksController(AppDbContext db)
    {
        _db = db;
    }

    [Authorize(Roles = "admin,staff")]
    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var rows = await _db.NhiemVuNhanVien.AsNoTracking().OrderByDescending(t => t.Id).ToListAsync();
        var data = rows.Select(MapTask).ToList();
        return Ok(new
        {
            success = true,
            stats = new
            {
                total = data.Count,
                completed = rows.Count(t => t.TrangThai == "hoan_thanh"),
                inProgress = rows.Count(t => t.TrangThai == "dang_lam"),
                pending = rows.Count(t => t.TrangThai == "chua_lam")
            },
            data
        });
    }

    [Authorize(Roles = "admin")]
    [HttpPost]
    public async Task<IActionResult> Create([FromBody] CreateTaskRequest req)
    {
        if (string.IsNullOrWhiteSpace(req.Title))
        {
            return BadRequest(new { success = false, message = "Vui lòng nhập tên nhiệm vụ!" });
        }

        var task = new NhiemVuNhanVien
        {
            MaNhiemVu = $"TASK-{DateTimeOffset.UtcNow.ToUnixTimeMilliseconds() % 100000}",
            TieuDe = req.Title.Trim(),
            MoTa = req.Description ?? "",
            MaNhanVien = req.AssignedTo ?? "NV-02",
            TenNhanVien = req.StaffName ?? "Nhân Viên",
            DoUuTien = req.Priority ?? "trung_binh",
            CaLam = req.Shift ?? "Ca Sáng (07:00 - 12:00)",
            HanHoanThanh = req.Deadline ?? "12:00",
            TrangThai = "chua_lam"
        };
        _db.NhiemVuNhanVien.Add(task);
        await _db.SaveChangesAsync();

        return StatusCode(201, new { success = true, message = "Thêm nhiệm vụ mới thành công!", data = MapTask(task) });
    }

    [Authorize(Roles = "admin,staff")]
    [HttpPut("{id}")]
    [HttpPut("{id}/status")]
    public async Task<IActionResult> Update(string id, [FromBody] CreateTaskRequest req)
    {
        long.TryParse(id, out var numId);
        var task = await _db.NhiemVuNhanVien.FirstOrDefaultAsync(t => t.MaNhiemVu == id || t.MaNhiemVu == $"TSK-{id}" || (numId > 0 && t.Id == numId));
        if (task == null) return NotFound(new { success = false, message = "Không tìm thấy nhiệm vụ!" });

        if (!string.IsNullOrWhiteSpace(req.Title)) task.TieuDe = req.Title.Trim();
        if (req.Description != null) task.MoTa = req.Description;
        if (!string.IsNullOrWhiteSpace(req.AssignedTo)) task.MaNhanVien = req.AssignedTo;
        if (!string.IsNullOrWhiteSpace(req.StaffName)) task.TenNhanVien = req.StaffName;
        if (!string.IsNullOrWhiteSpace(req.Priority)) task.DoUuTien = req.Priority;
        if (!string.IsNullOrWhiteSpace(req.Shift)) task.CaLam = req.Shift;
        if (!string.IsNullOrWhiteSpace(req.Deadline)) task.HanHoanThanh = req.Deadline;
        if (!string.IsNullOrWhiteSpace(req.Status)) task.TrangThai = req.Status;
        task.NgayCapNhat = DateTime.UtcNow;

        await _db.SaveChangesAsync();
        return Ok(new { success = true, message = "Cập nhật nhiệm vụ thành công!", data = MapTask(task) });
    }

    [Authorize(Roles = "admin")]
    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(string id)
    {
        long.TryParse(id, out var numId);
        var task = await _db.NhiemVuNhanVien.FirstOrDefaultAsync(t => t.MaNhiemVu == id || (numId > 0 && t.Id == numId));
        if (task == null) return NotFound(new { success = false, message = "Không tìm thấy nhiệm vụ để xóa!" });

        _db.NhiemVuNhanVien.Remove(task);
        await _db.SaveChangesAsync();
        return Ok(new { success = true, message = "Đã xóa nhiệm vụ thành công!" });
    }

    private static object MapTask(NhiemVuNhanVien t) => new
    {
        id = t.MaNhiemVu,
        dbId = t.Id,
        title = t.TieuDe,
        description = t.MoTa ?? "",
        assignedTo = t.MaNhanVien ?? "NV-02",
        staffName = t.TenNhanVien ?? "Nhân Viên",
        priority = t.DoUuTien,
        shift = t.CaLam ?? "",
        deadline = t.HanHoanThanh ?? "",
        status = t.TrangThai,
        createdAt = t.NgayTao.ToString("O")
    };
}

[ApiController]
[Route("api/complaints")]
public class ComplaintsController : ControllerBase
{
    private readonly AppDbContext _db;
    private readonly SseHub _sse;

    public ComplaintsController(AppDbContext db, SseHub sse)
    {
        _db = db;
        _sse = sse;
    }

    [Authorize(Roles = "admin,staff")]
    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var rows = await _db.KhieuNai.AsNoTracking().OrderByDescending(c => c.Id).ToListAsync();
        return Ok(new { success = true, data = rows.Select(MapComplaint).ToList() });
    }

    [HttpPost]
    public async Task<IActionResult> Create([FromBody] CreateComplaintRequest req)
    {
        if (string.IsNullOrWhiteSpace(req.Content))
        {
            return BadRequest(new { success = false, message = "Vui lòng nhập nội dung khiếu nại!" });
        }

        var c = new KhieuNai
        {
            MaKhieuNai = $"KN-{DateTimeOffset.UtcNow.ToUnixTimeMilliseconds() % 100000}",
            MaHoaDon = string.IsNullOrWhiteSpace(req.OrderId) ? "Vãng lai" : req.OrderId.Trim(),
            TenKhachHang = string.IsNullOrWhiteSpace(req.CustomerName) ? "Khách Hàng" : req.CustomerName.Trim(),
            SoDienThoai = req.Phone ?? "",
            LoaiKhieuNai = req.Category ?? "chat_luong",
            NoiDung = req.Content.Trim(),
            TrangThai = "pending",
            PhanHoi = ""
        };
        _db.KhieuNai.Add(c);
        await _db.SaveChangesAsync();

        var dto = MapComplaint(c);
        await _sse.BroadcastAsync("complaint:new", dto);
        return StatusCode(201, new { success = true, message = "Cảm ơn quý khách! Khiếu nại đã được gửi tới Quản lý.", data = dto });
    }

    [Authorize(Roles = "admin,staff")]
    [HttpPut("{id}/resolve")]
    public async Task<IActionResult> Resolve(string id, [FromBody] ResolveComplaintRequest req)
    {
        long.TryParse(id, out var numId);
        var c = await _db.KhieuNai.FirstOrDefaultAsync(x => x.MaKhieuNai == id || x.MaKhieuNai == $"KN-{id}" || (numId > 0 && x.Id == numId));
        if (c == null) return NotFound(new { success = false, message = "Không tìm thấy phiếu khiếu nại!" });

        c.TrangThai = "resolved";
        c.PhanHoi = req.ResponseText ?? req.Response ?? "Đã liên hệ khách hàng và giải quyết thỏa đáng.";
        c.NgayCapNhat = DateTime.UtcNow;
        await _db.SaveChangesAsync();

        return Ok(new { success = true, message = "Đã cập nhật giải quyết khiếu nại!", data = MapComplaint(c) });
    }

    private static object MapComplaint(KhieuNai c) => new
    {
        id = c.MaKhieuNai,
        dbId = c.Id,
        orderId = c.MaHoaDon ?? "Vãng lai",
        customerName = c.TenKhachHang,
        phone = c.SoDienThoai ?? "",
        category = c.LoaiKhieuNai,
        content = c.NoiDung,
        status = c.TrangThai,
        response = c.PhanHoi ?? "",
        createdAt = c.NgayTao.ToString("O")
    };
}

[ApiController]
[Route("api/messages")]
public class MessagesController : ControllerBase
{
    private readonly AppDbContext _db;
    private readonly SseHub _sse;

    public MessagesController(AppDbContext db, SseHub sse)
    {
        _db = db;
        _sse = sse;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll([FromQuery] string? sessionId)
    {
        var target = string.IsNullOrWhiteSpace(sessionId) ? "general" : sessionId.Trim();
        var rows = await _db.TinNhanChat.AsNoTracking()
            .Where(m => m.SessionId == target || m.SessionId == "general")
            .OrderBy(m => m.Id)
            .ToListAsync();

        var data = rows.Select(MapMessage).ToList();
        return Ok(new { success = true, data });
    }

    [HttpPost]
    public async Task<IActionResult> Send([FromBody] CreateMessageRequest req)
    {
        var rawMsg = req.Message ?? req.Text;
        if (string.IsNullOrWhiteSpace(rawMsg))
        {
            return BadRequest(new { success = false, message = "Tin nhắn không được để trống" });
        }

        var nowMs = DateTimeOffset.UtcNow.ToUnixTimeMilliseconds();
        var userMsg = new TinNhanChat
        {
            MaTinNhan = $"MSG-{nowMs}",
            SessionId = string.IsNullOrWhiteSpace(req.SessionId) ? "general" : req.SessionId.Trim(),
            NguoiGui = string.IsNullOrWhiteSpace(req.Sender) ? "customer" : req.Sender.Trim(),
            TenNguoiGui = string.IsNullOrWhiteSpace(req.SenderName) ? "Khách Hàng" : req.SenderName.Trim(),
            NoiDung = rawMsg.Trim(),
            NgayTao = DateTime.UtcNow
        };
        _db.TinNhanChat.Add(userMsg);

        TinNhanChat? botReply = null;
        if (userMsg.NguoiGui == "customer")
        {
            botReply = new TinNhanChat
            {
                MaTinNhan = $"MSG-{nowMs + 1}",
                SessionId = userMsg.SessionId,
                NguoiGui = "bot",
                TenNguoiGui = "Trợ Lý Đô Đô 🧋",
                NoiDung = GenerateAutoReply(userMsg.NoiDung),
                NgayTao = DateTime.UtcNow.AddMilliseconds(500)
            };
            _db.TinNhanChat.Add(botReply);
        }

        await _db.SaveChangesAsync();

        var userDto = MapMessage(userMsg);
        var botDto = botReply != null ? MapMessage(botReply) : null;
        await _sse.BroadcastAsync("chat:message", new { userMsg = userDto, autoReply = botDto });

        if (botDto != null)
        {
            return StatusCode(201, new { success = true, data = userDto, autoReply = botDto });
        }
        return StatusCode(201, new { success = true, data = userDto });
    }

    private static object MapMessage(TinNhanChat m) => new
    {
        id = m.MaTinNhan,
        dbId = m.Id,
        sessionId = m.SessionId,
        sender = m.NguoiGui,
        senderName = m.TenNguoiGui ?? "",
        message = m.NoiDung,
        createdAt = m.NgayTao.ToString("O")
    };

    private static string GenerateAutoReply(string text)
    {
        var lower = text.ToLowerInvariant();
        if (lower.Contains("menu") || lower.Contains("món") || lower.Contains("uống gì") || lower.Contains("ngon"))
            return "Hôm nay quán gợi ý bạn thử dòng Mochi Kéo Dài best-seller: Trà Sữa Tiramisu Mochi hoặc Hồng Trà Sữa Nướng nha, đang có giá cực ưu đãi đồng giá 25k đấy ạ! 🍡";
        if (lower.Contains("đơn") || lower.Contains("giao") || lower.Contains("ts-") || lower.Contains("ở đâu"))
            return "Để kiểm tra đơn hàng nhanh nhất, bạn có thể vào mục \"Tra Cứu Đơn\" trên thanh menu và nhập mã đơn hoặc Số điện thoại đặt hàng nhé! 🛵";
        if (lower.Contains("voucher") || lower.Contains("khuyến mãi") || lower.Contains("giảm giá"))
            return "Mã hot hôm nay: Nhập \"BANMOI10\" để được giảm 10% cho đơn từ 50k, hoặc vào mục \"🎁 Vòng Quay\" ở đầu trang để quay thưởng nhận mã giảm tới 20k nhé! 🎟️";
        return "Dạ Trà Sữa Đô Đô đã nhận được tin nhắn của bạn! Nhân viên sẽ phản hồi bạn trong giây lát nhé ạ 🥰";
    }
}
