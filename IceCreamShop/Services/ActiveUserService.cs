using IceCreamShop.Interfaces;
using IceCreamShop.Models;
using Microsoft.Extensions.DependencyInjection;

namespace IceCreamShop.Services;

public class ActiveUserService : IActiveUser
{
    public User? ActiveUser { get; }

    public ActiveUserService(IHttpContextAccessor context)
    {
        // The claim name must match the one created in LoginController.
        var userId = context?.HttpContext?.User?.FindFirst("Id");
        if (userId != null)
        {
            ActiveUser = new User
            {
                Id = int.Parse(userId.Value),
                Username = "test"
            };
        }
    }
}

public static partial class IceCreamShopExtensions
{
    public static IServiceCollection AddActiveUser(this IServiceCollection services)
    {
        services.AddScoped<IActiveUser, ActiveUserService>();
        return services;
    }
}
