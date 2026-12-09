using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Microsoft.IdentityModel.Tokens;

namespace TeaJoy.Api.Services;

public class JwtService
{
    private readonly IConfiguration _config;

    public JwtService(IConfiguration config)
    {
        _config = config;
    }

    public string GenerateToken(long accountId, string username, string role)
    {
        var secret = _config["Jwt:Secret"] ?? "teajoy_dotnet_super_secret_key_2026_32chars_min";
        var issuer = _config["Jwt:Issuer"] ?? "TeaJoy.Api";
        var audience = _config["Jwt:Audience"] ?? "TeaJoy.Clients";
        var expiryDays = int.TryParse(_config["Jwt:ExpiryDays"], out var days) ? days : 7;

        var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(secret));
        var credentials = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

        var claims = new[]
        {
            new Claim(JwtRegisteredClaimNames.Sub, accountId.ToString()),
            new Claim(ClaimTypes.NameIdentifier, accountId.ToString()),
            new Claim(ClaimTypes.Name, username),
            new Claim(ClaimTypes.Role, role),
            new Claim("role", role),
            new Claim("username", username)
        };

        var token = new JwtSecurityToken(
            issuer: issuer,
            audience: audience,
            claims: claims,
            expires: DateTime.UtcNow.AddDays(expiryDays),
            signingCredentials: credentials
        );

        return new JwtSecurityTokenHandler().WriteToken(token);
    }

    public static string MapRole(string dbRole) => dbRole switch
    {
        "admin" => "admin",
        "nhan_vien" => "staff",
        _ => "customer"
    };
}
