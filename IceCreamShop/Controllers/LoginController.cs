using System.Security.Claims;
using IceCreamShop.Models;
using IceCreamShop.Services;
using Microsoft.AspNetCore.Mvc;

namespace IceCreamShop.Controllers;

[ApiController]
[Route("[controller]")]
public class LoginController : ControllerBase
{
    [HttpPost]
    public ActionResult<string> Login(User user)
    {
        var dt = DateTime.Now;

        if (user.Username != "test"
            || user.Password != $"t{dt.Year}#{dt.Day}!")
        {
            return Unauthorized();
        }

        var claims = new List<Claim>
        {
            // Claim name must match the one read in ActiveUserService.
            new Claim("Id", "11235813"),
        };

        var token = IceCreamTokenService.GetToken(claims);

        return new OkObjectResult(IceCreamTokenService.WriteToken(token));
    }
}
