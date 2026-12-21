using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Microsoft.IdentityModel.Tokens;

namespace IceCreamShop.Services;

public static class IceCreamTokenService
{
    private static readonly SymmetricSecurityKey Key = new(
        Encoding.UTF8.GetBytes("B7nLp3ZqVr6Ty0WxCs2DfGh8JkLm4NpQrSt9UvXy"));
    private static readonly string Issuer = "https://icecream-demo.com";

    public static SecurityToken GetToken(List<Claim> claims) =>
        new JwtSecurityToken(
            Issuer,
            Issuer,
            claims,
            expires: DateTime.Now.AddDays(30.0),
            signingCredentials: new SigningCredentials(Key, SecurityAlgorithms.HmacSha256)
        );

    public static TokenValidationParameters GetTokenValidationParameters() =>
        new()
        {
            ValidIssuer = Issuer,
            ValidAudience = Issuer,
            IssuerSigningKey = Key,
            ClockSkew = TimeSpan.Zero // remove delay of token when expire
        };

    public static string WriteToken(SecurityToken token) =>
        new JwtSecurityTokenHandler().WriteToken(token);
}
