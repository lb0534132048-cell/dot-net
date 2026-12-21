using IceCreamShop.Models;

namespace IceCreamShop.Interfaces;

public interface IActiveUser
{
    User? ActiveUser { get; }
}
