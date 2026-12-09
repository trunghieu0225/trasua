using System.Security.Claims;
using System.Text;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using TeaJoy.Api.Data;
using TeaJoy.Api.Middleware;
using TeaJoy.Api.Realtime;
using TeaJoy.Api.Services;

var builder = WebApplication.CreateBuilder(args);

// 1. Database Provider (PostgreSQL mặc định, hỗ trợ InMemory cho dev/test)
var dbProvider = builder.Configuration["Database:Provider"] ?? "PostgreSQL";
if (dbProvider.Equals("InMemory", StringComparison.OrdinalIgnoreCase))
{
    builder.Services.AddDbContext<AppDbContext>(opt =>
        opt.UseInMemoryDatabase("TeaJoyInMemoryDb"));
}
else
{
    var connStr = builder.Configuration.GetConnectionString("DefaultConnection")
        ?? "Host=localhost;Port=5432;Database=teajoy_store;Username=postgres;Password=postgres";
    builder.Services.AddDbContext<AppDbContext>(opt =>
        opt.UseNpgsql(connStr));
}

// 2. JWT Authentication & Authorization
var jwtSecret = builder.Configuration["Jwt:Secret"] ?? "teajoy_dotnet_super_secret_key_2026_32chars_min";
var jwtIssuer = builder.Configuration["Jwt:Issuer"] ?? "TeaJoy.Api";
var jwtAudience = builder.Configuration["Jwt:Audience"] ?? "TeaJoy.Clients";

builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer = true,
            ValidateAudience = true,
            ValidateLifetime = true,
            ValidateIssuerSigningKey = true,
            ValidIssuer = jwtIssuer,
            ValidAudience = jwtAudience,
            IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtSecret)),
            RoleClaimType = ClaimTypes.Role,
            NameClaimType = ClaimTypes.NameIdentifier
        };
    });

builder.Services.AddAuthorization();

// 3. CORS cho Next.js (:3000), React Vite (:5173) và môi trường dev
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowFrontend", policy =>
    {
        policy.AllowAnyOrigin()
              .AllowAnyMethod()
              .AllowAnyHeader();
    });
});

// 4. DI Services, Realtime Hub, Controllers & Swagger
builder.Services.AddSingleton<SseHub>();
builder.Services.AddScoped<JwtService>();
builder.Services.AddScoped<OrderService>();

builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

// 5. Tự động tạo schema (nếu chưa có) và Seed dữ liệu mẫu
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    await db.Database.EnsureCreatedAsync();
    await DbSeeder.SeedAsync(db);
}

app.UseMiddleware<GlobalExceptionMiddleware>();
app.UseSwagger();
app.UseSwaggerUI();

app.UseCors("AllowFrontend");
app.UseAuthentication();
app.UseAuthorization();

// 6. Health & Realtime SSE endpoints
app.MapGet("/api/health", (SseHub sse) => Results.Ok(new
{
    status = "ok",
    service = "TeaJoy ASP.NET Core 9 + PostgreSQL API",
    provider = dbProvider,
    sseClients = sse.ClientCount,
    timestamp = DateTime.UtcNow.ToString("O")
}));

app.MapGet("/api", () => Results.Ok(new
{
    success = true,
    message = "🧋 Trà Sữa Đô Đô ASP.NET Core 9 Web API đang hoạt động!",
    swagger = "/swagger",
    health = "/api/health",
    events = "/api/events"
}));

app.MapGet("/api/events", async (HttpContext ctx, SseHub sse) =>
{
    await sse.SubscribeAsync(ctx);
});

app.MapControllers();

app.Run();
