using System.Text.Json;
using System.Text.RegularExpressions;
using Microsoft.EntityFrameworkCore;
using TeaJoy.Api.Data;
using TeaJoy.Api.DTOs;
using TeaJoy.Api.Middleware;
using TeaJoy.Api.Models;
using TeaJoy.Api.Realtime;

namespace TeaJoy.Api.Services;

public class OrderService
{
    private static readonly Regex VnPhoneRegex = new(@"^(0|\+84)(3|5|7|8|9)[0-9]{8}$", RegexOptions.Compiled);
    private readonly AppDbContext _db;
    private readonly SseHub _sse;

    public OrderService(AppDbContext db, SseHub sse)
    {
        _db = db;
        _sse = sse;
    }

    public async Task<object> CreateOrderAsync(CreateOrderRequest req, long? authAccountId)
    {
        var clientPhone = (req.Phone ?? req.CustomerPhone ?? "").Trim();
        var clientAddress = (req.Address ?? req.CustomerAddress ?? "").Trim();
        var clientName = (req.CustomerName ?? "").Trim();
        var clientNotes = (req.Notes ?? req.Note ?? "").Trim();
        var rawDiscount = req.DiscountAmount ?? req.Discount ?? 0m;

        if (string.IsNullOrEmpty(clientName) || string.IsNullOrEmpty(clientPhone) || string.IsNullOrEmpty(clientAddress) || req.Items.Count == 0)
        {
            throw new AppException("Vui lòng cung cấp đầy đủ thông tin nhận hàng và danh sách món!", 400);
        }

        var cleanPhone = Regex.Replace(clientPhone, @"\s+", "");
        if (!VnPhoneRegex.IsMatch(cleanPhone))
        {
            throw new AppException("Số điện thoại nhận hàng không hợp lệ! Vui lòng nhập đúng 10 số (bắt đầu bằng 03, 05, 07, 08, 09).", 400);
        }

        var isRelational = _db.Database.IsRelational();
        await using var tx = isRelational ? await _db.Database.BeginTransactionAsync() : null;

        try
        {
            var finalOrderCode = !string.IsNullOrWhiteSpace(req.OrderId)
                ? req.OrderId.Trim()
                : !string.IsNullOrWhiteSpace(req.OrderCode)
                    ? req.OrderCode.Trim()
                    : $"TS-{Random.Shared.Next(1000, 9999)}";

            // Nạp danh sách Topping để đối chiếu giá trên server
            var activeToppings = await _db.Topping
                .Where(t => t.TrangThai)
                .ToDictionaryAsync(t => t.TenTopping.Trim().ToLowerInvariant(), t => t.GiaThem);

            var allProducts = await _db.SanPham.ToListAsync();
            var details = new List<ChiTietHoaDon>();
            decimal itemsTotal = 0m;

            foreach (var item in req.Items)
            {
                var qty = Math.Max(1, item.Quantity);
                var rawSize = (item.Size ?? "M").Trim().ToUpperInvariant();
                var dbSize = rawSize is "L" or "XL" ? "L" : "M";
                decimal sizeExtra = rawSize is "L" or "XL" ? 10000m : 0m;

                var prodRef = (item.ProductId ?? item.Sku ?? "").Trim();
                var prodName = (item.Name ?? item.ProductName ?? "").Trim();
                long.TryParse(prodRef, out var numProdId);

                var matchedProduct = allProducts.FirstOrDefault(p =>
                    (!string.IsNullOrEmpty(prodRef) && p.MaSku.Equals(prodRef, StringComparison.OrdinalIgnoreCase)) ||
                    (numProdId > 0 && p.Id == numProdId) ||
                    (!string.IsNullOrEmpty(prodName) && p.TenSanPham.Equals(prodName, StringComparison.OrdinalIgnoreCase)));

                long? productId = matchedProduct?.Id ?? (allProducts.FirstOrDefault()?.Id);
                string finalProdName = !string.IsNullOrEmpty(prodName) ? prodName : (matchedProduct?.TenSanPham ?? "Trà Sữa Đô Đô");

                var toppingNames = new List<object>();
                decimal toppingTotal = 0m;

                if (item.Toppings != null)
                {
                    foreach (var tEl in item.Toppings)
                    {
                        string tName = "";
                        decimal? clientTPrice = null;
                        if (tEl.ValueKind == JsonValueKind.String)
                        {
                            tName = tEl.GetString() ?? "";
                        }
                        else if (tEl.ValueKind == JsonValueKind.Object)
                        {
                            if (tEl.TryGetProperty("name", out var nProp)) tName = nProp.GetString() ?? "";
                            else if (tEl.TryGetProperty("ten_topping", out var nProp2)) tName = nProp2.GetString() ?? "";
                            if (tEl.TryGetProperty("price", out var pProp) && pProp.TryGetDecimal(out var pv)) clientTPrice = pv;
                        }

                        var cleanTName = tName.Trim();
                        if (!string.IsNullOrEmpty(cleanTName))
                        {
                            toppingNames.Add(new { name = cleanTName });
                            if (activeToppings.TryGetValue(cleanTName.ToLowerInvariant(), out var dbPrice))
                            {
                                toppingTotal += dbPrice;
                            }
                            else if (clientTPrice.HasValue)
                            {
                                toppingTotal += Math.Max(0m, clientTPrice.Value);
                            }
                        }
                    }
                }

                decimal unitPrice = matchedProduct != null
                    ? matchedProduct.GiaGoc + sizeExtra + toppingTotal
                    : Math.Max(0m, item.UnitPrice ?? item.Price ?? 0m);

                decimal lineTotal = unitPrice * qty;
                itemsTotal += lineTotal;

                details.Add(new ChiTietHoaDon
                {
                    SanPhamId = productId,
                    TenSanPham = finalProdName,
                    KichThuoc = dbSize,
                    MucDuong = item.Sugar ?? "100%",
                    MucDa = item.Ice ?? "100%",
                    DanhSachTopping = JsonSerializer.Serialize(toppingNames),
                    DonGia = unitPrice,
                    SoLuong = qty,
                    ThanhTien = lineTotal
                });
            }

            decimal finalShipping = req.ShippingFee.HasValue ? Math.Max(0m, req.ShippingFee.Value) : 15000m;

            // Xác thực Voucher phía server
            long? voucherId = null;
            decimal finalDiscount = Math.Min(itemsTotal, Math.Max(0m, rawDiscount));

            if (!string.IsNullOrWhiteSpace(req.VoucherCode))
            {
                var cleanCode = req.VoucherCode.Trim().ToUpperInvariant();
                var now = DateTime.UtcNow;
                var voucher = await _db.Vouchers.FirstOrDefaultAsync(v =>
                    v.MaVoucher == cleanCode &&
                    v.TrangThai &&
                    v.NgayBatDau <= now &&
                    v.NgayKetThuc >= now);

                if (voucher != null &&
                    voucher.SoLuongDaDung < voucher.SoLuongPhatHanh &&
                    itemsTotal >= voucher.DonHangToiThieu)
                {
                    decimal computed = voucher.LoaiGiam == "phan_tram"
                        ? (itemsTotal * voucher.GiaTriGiam) / 100m
                        : voucher.GiaTriGiam;

                    if (voucher.LoaiGiam == "phan_tram" && voucher.GiamToiDa.HasValue && computed > voucher.GiamToiDa.Value)
                    {
                        computed = voucher.GiamToiDa.Value;
                    }

                    voucherId = voucher.Id;
                    voucher.SoLuongDaDung += 1;
                    finalDiscount = Math.Min(itemsTotal, Math.Max(0m, computed));
                }
            }

            decimal totalAmount = Math.Max(0m, itemsTotal + finalShipping - finalDiscount);

            // Gắn khách hàng nếu tìm được từ JWT hoặc SĐT
            long? khachHangId = null;
            if (authAccountId.HasValue)
            {
                khachHangId = await _db.KhachHang
                    .Where(kh => kh.TaiKhoanId == authAccountId.Value)
                    .Select(kh => (long?)kh.Id)
                    .FirstOrDefaultAsync();
            }
            if (!khachHangId.HasValue)
            {
                khachHangId = await _db.KhachHang
                    .Include(kh => kh.TaiKhoan)
                    .Where(kh => kh.TaiKhoan != null && kh.TaiKhoan.SoDienThoai == cleanPhone)
                    .Select(kh => (long?)kh.Id)
                    .FirstOrDefaultAsync();
            }

            var payMethod = req.PaymentMethod?.Trim().ToLowerInvariant() switch
            {
                "vietqr" or "chuyen_khoan" => "vietqr",
                _ => "cod"
            };

            var hoaDon = new HoaDon
            {
                MaHoaDon = finalOrderCode,
                KhachHangId = khachHangId,
                TenNguoiNhan = clientName,
                SdtNguoiNhan = clientPhone,
                DiaChiGiaoHang = clientAddress,
                GhiChu = clientNotes,
                VoucherId = voucherId,
                TongTienMon = itemsTotal,
                PhiVanChuyen = finalShipping,
                SoTienGiamGia = finalDiscount,
                TongThanhToan = totalAmount,
                TrangThaiHoaDon = "pending",
                NgayLap = DateTime.UtcNow,
                NgayCapNhat = DateTime.UtcNow,
                ChiTiet = details,
                ThanhToan = new ThanhToan
                {
                    PhuongThuc = payMethod,
                    SoTien = totalAmount,
                    TrangThai = "cho_thanh_toan",
                    NgayTao = DateTime.UtcNow
                }
            };

            _db.HoaDon.Add(hoaDon);
            await _db.SaveChangesAsync();

            if (tx != null) await tx.CommitAsync();

            await _sse.BroadcastAsync("order:created", new
            {
                orderId = finalOrderCode,
                dbId = hoaDon.Id,
                customerName = clientName,
                customerPhone = clientPhone,
                amount = totalAmount,
                totalAmount,
                paymentMethod = payMethod,
                createdAt = hoaDon.NgayLap.ToString("O")
            });

            return new
            {
                orderId = finalOrderCode,
                id = finalOrderCode,
                dbId = hoaDon.Id,
                totalAmount,
                itemsTotal,
                discountAmount = finalDiscount
            };
        }
        catch
        {
            if (tx != null) await tx.RollbackAsync();
            throw;
        }
    }

    public async Task<bool> UpdateOrderStatusAsync(string orderKey, string? inputStatus, string? paymentStatus)
    {
        var key = orderKey.Trim();
        long.TryParse(key, out var numId);

        var hoaDon = await _db.HoaDon
            .Include(h => h.ChiTiet)
            .Include(h => h.ThanhToan)
            .FirstOrDefaultAsync(h => h.MaHoaDon == key || (numId > 0 && h.Id == numId));

        if (hoaDon == null) return false;

        var previousStatus = hoaDon.TrangThaiHoaDon;
        string? normalizedStatus = null;

        if (!string.IsNullOrWhiteSpace(inputStatus))
        {
            normalizedStatus = inputStatus.Trim().ToLowerInvariant() switch
            {
                "processing" or "dang_pha_che" => "preparing",
                "delivering" or "dang_giao" => "shipping",
                "completed" or "hoan_thanh" => "completed",
                "cancelled" or "da_huy" => "cancelled",
                "confirmed" or "da_xac_nhan" => "confirmed",
                _ => inputStatus.Trim().ToLowerInvariant()
            };

            hoaDon.TrangThaiHoaDon = normalizedStatus;
            hoaDon.NgayCapNhat = DateTime.UtcNow;

            // Khi chuyển sang hoàn thành lần đầu: trừ tồn kho, tăng lượt bán & cộng điểm khách hàng
            if (normalizedStatus == "completed" && previousStatus != "completed")
            {
                foreach (var item in hoaDon.ChiTiet)
                {
                    if (item.SanPhamId.HasValue)
                    {
                        var prod = await _db.SanPham.FindAsync(item.SanPhamId.Value);
                        if (prod != null)
                        {
                            prod.SoLuongTon = Math.Max(0, prod.SoLuongTon - item.SoLuong);
                            prod.DaBan += item.SoLuong;
                            prod.NgayCapNhat = DateTime.UtcNow;
                        }
                    }
                }

                if (hoaDon.KhachHangId.HasValue)
                {
                    var kh = await _db.KhachHang.FindAsync(hoaDon.KhachHangId.Value);
                    if (kh != null)
                    {
                        kh.DiemTichLuy += (int)(hoaDon.TongThanhToan / 10000m);
                        kh.TongChiTieu += hoaDon.TongThanhToan;
                        kh.SoDonDaMua += 1;
                        kh.HangThanhVien = kh.TongChiTieu switch
                        {
                            >= 1000000m => "kim_cuong",
                            >= 500000m => "vang",
                            >= 200000m => "bac",
                            _ => "dong"
                        };
                        kh.NgayCapNhat = DateTime.UtcNow;
                    }
                }
            }
        }

        if (!string.IsNullOrWhiteSpace(paymentStatus) && hoaDon.ThanhToan != null)
        {
            var payDb = paymentStatus is "paid" or "da_thanh_toan" ? "da_thanh_toan" : "cho_thanh_toan";
            hoaDon.ThanhToan.TrangThai = payDb;
            if (payDb == "da_thanh_toan")
            {
                hoaDon.ThanhToan.ThoiGianThanhToan = DateTime.UtcNow;
            }
        }

        await _db.SaveChangesAsync();

        await _sse.BroadcastAsync("order:updated", new
        {
            orderId = hoaDon.MaHoaDon,
            status = normalizedStatus,
            paymentStatus
        });

        return true;
    }
}
