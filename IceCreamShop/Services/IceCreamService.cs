using IceCreamShop.Interfaces;
using IceCreamShop.Models;
using Microsoft.Extensions.DependencyInjection;

namespace IceCreamShop.Services;

public class IceCreamService : IIceCreamService
{
    private readonly IIceCreamRepository _repository;
    private readonly int _activeUserId;

    public IceCreamService(IIceCreamRepository repository, IActiveUser activeUser)
    {
        _repository = repository;
        _activeUserId = activeUser.ActiveUser?.Id
            ?? throw new InvalidOperationException("Active user is required");
    }

    public List<IceCream> GetAll()
        => _repository
            .GetAll()
            .Where(iceCream => iceCream.UserId == _activeUserId)
            .ToList();

    public IceCream? Get(int id)
    {
        var iceCream = _repository.Get(id);
        return iceCream?.UserId == _activeUserId ? iceCream : null;
    }

    public void Add(IceCream iceCream)
    {
        iceCream.UserId = _activeUserId;
        _repository.Add(iceCream);
    }

    public void Delete(int id)
    {
        var iceCream = Get(id);
        if (iceCream is null)
        {
            return;
        }

        if (iceCream.UserId != _activeUserId)
        {
            return;
        }

        _repository.Delete(id);
    }

    public void Update(IceCream iceCream)
    {
        if (iceCream.UserId != _activeUserId)
        {
            return;
        }

        var existing = _repository.Get(iceCream.Id);
        if (existing?.UserId != _activeUserId)
        {
            return;
        }

        _repository.Update(iceCream);
    }

    public int Count => GetAll().Count;
}

public static partial class IceCreamShopExtensions
{
    public static IServiceCollection AddIceCream(this IServiceCollection services)
    {
        services.AddSingleton<IIceCreamRepository, IceCreamRepository>();
        services.AddScoped<IIceCreamService, IceCreamService>();
        return services;
    }
}
