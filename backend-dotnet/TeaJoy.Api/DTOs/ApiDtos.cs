using System.Text.Json;

namespace TeaJoy.Api.DTOs;

public record LoginRequest(string Username, string Password);

public record RegisterRequest(
    string Username,
    string Password,
    string? FullName,
    string Phone,
    string? Email
);

public record ChangePasswordRequest(
    string? Username,
    string? Phone,
    string? OldPassword,
    string NewPassword
);

public class OrderItemDto
{
    public string? ProductId { get; set; }
    public string? Sku { get; set; }
    public string? Name { get; set; }
    public string? ProductName { get; set; }
    public string? Size { get; set; } = "M";
    public string? Sugar { get; set; } = "100%";
    public string? Ice { get; set; } = "100%";
    public List<JsonElement>? Toppings { get; set; }
    public decimal? UnitPrice { get; set; }
    public decimal? Price { get; set; }
    public int Quantity { get; set; } = 1;
}

public class CreateOrderRequest
{
    public string? OrderId { get; set; }
    public string? OrderCode { get; set; }
    public string? CustomerName { get; set; }
    public string? Phone { get; set; }
    public string? CustomerPhone { get; set; }
    public string? Address { get; set; }
    public string? CustomerAddress { get; set; }
    public string? Notes { get; set; }
    public string? Note { get; set; }
    public List<OrderItemDto> Items { get; set; } = new();
    public string? PaymentMethod { get; set; } = "cod";
    public string? VoucherCode { get; set; }
    public decimal? DiscountAmount { get; set; }
    public decimal? Discount { get; set; }
    public decimal? ShippingFee { get; set; }
}

public record UpdateOrderStatusRequest(string? Status, string? OrderStatus, string? PaymentStatus);

public record UpdateOrderRequest(
    string? CustomerName,
    string? CustomerPhone,
    string? CustomerAddress,
    string? Note,
    string? OrderStatus,
    string? PaymentStatus
);

public record ProductRequest(
    string? Sku,
    string? Name,
    string? Category,
    decimal Price,
    decimal? OriginalPrice,
    decimal? OldPrice,
    string? Image,
    int? StockQty,
    string? Description,
    bool? InStock
);

public record ToppingRequest(string? Code, string Name, decimal Price, string? Image, bool? InStock);

public record ApplyVoucherRequest(string Code, decimal? TotalAmount, decimal? OrderTotal);

public record CreateVoucherRequest(
    string? MaVoucher,
    string? Code,
    string? LoaiGiam,
    string? DiscountType,
    decimal? GiaTriGiam,
    decimal? DiscountValue,
    decimal? GiamToiDa,
    decimal? DonHangToiThieu,
    int? SoLuongPhatHanh,
    DateTime? NgayBatDau,
    DateTime? NgayKetThuc,
    string? MoTa,
    bool? TrangThai
);

public record CreateReviewRequest(
    long? SanPhamId,
    string? ProductId,
    long? KhachHangId,
    string? HoTen,
    short? SoSao,
    short? Rating,
    string? NoiDung,
    string? Comment
);

public record ReplyReviewRequest(string? Reply, string? PhanHoiAdmin);

public record CreateComplaintRequest(
    string? OrderId,
    string? CustomerName,
    string? Phone,
    string? Category,
    string Content
);

public record ResolveComplaintRequest(string? ResponseText, string? Response);

public record CreateTaskRequest(
    string Title,
    string? Description,
    string? AssignedTo,
    string? StaffName,
    string? Priority,
    string? Shift,
    string? Deadline,
    string? Status
);

public record CreateMessageRequest(
    string? SessionId,
    string? Sender,
    string? SenderName,
    string? Message,
    string? Text
);

public record TransferNotificationRequest(
    string? OrderId,
    string? CustomerName,
    string? CustomerPhone,
    decimal Amount,
    string? BankName,
    string? AccountNumber,
    string? AccountName,
    string? Note
);
