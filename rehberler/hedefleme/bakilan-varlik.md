# Rehber: Bakılan varlığı bulma: rayTrace

[← Hedef bulma](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](bakilan-varlik-2.md)

`rayTrace(mesafe)` oyuncunun gözünden baktığı yöne ışın yollar ve ilk çarptığı şeyi döndürür.

```javascript
function bakilanOyuncu(p, mesafe)
{
    try
    {
        var ray = p.rayTrace(mesafe);

        if (ray && ray.isEntity())
        {
            var e = ray.getEntity();

            if (e && e.isPlayer() && !e.isSame(p)) return e;
        }
    }
    catch (err)
    {
        mappet.getLogger().error("bakilanOyuncu rayTrace hatasi: " + err);
    }

    return null;
}
```

Sonuç nesnesi ([IScriptRayTrace](../../api/IScriptRayTrace/index.md)):

- `isEntity()`: bir varlığa çarptı. `getEntity()` o varlığı verir.
- `isBlock()`: bir bloğa çarptı. `getBlock()` bloğun tam sayı koordinatını verir.
- `isMissed()`: mesafe içinde hiçbir şey yok.
- `getHitPosition()`: çarpma noktasının ondalıklı koordinatı. Patlama, parçacık ve ışınlanma için bu kullanılır.

Bir noktayı hedef alan güçlerde ıskalama durumunda bakış yönünde en uzak noktayı kullan (`nukleerpat.js`):

```javascript
var ray = p.rayTrace(MENZIL);
var hedef;

if (ray && !ray.isMissed())
{
    hedef = ray.getHitPosition();
}
else
{
    var goz = p.getPosition().add(mappet.vector(0, p.getEyeHeight(), 0));

    hedef = goz.add(p.getLook().multiply(MENZIL));
}
```

`getPosition()`, `getLook()` ve `mappet.vector` [ScriptVector](../../api/ScriptVector/index.md) döndürür; `add`, `subtract`, `multiply`, `length`, `normalize` yöntemleri ve `x`, `y`, `z` alanları vardır.

Sınırlar:

- Işın araya giren ilk şeyde durur. Hedef bir bloğun arkasındaysa blok döner; bu çoğu güçte istenen davranıştır (duvar arkası hedef alınmaz).
