# eldrixkorku.js — yap_parcacik() (satır 1695)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  EFEKT: PARÇACIK
// ---------------------------------------------------
function yap_parcacik(c, h, p)
{
    var ad = String(h.getName());
    var t = tabloBul(PARCACIKLAR, p.parcacik);
    var tip = parcacikTipi(t[1]);

    if (tip === null || tip === undefined) return S + "cParçacık bulunamadı: " + t[1];

    var yon = Math.round(say(p.yon, Y_ON));
    var mesafe = say(p.mesafe, 3);
    var yuk = say(p.yuk, 1);
    var adet = sinirla(Math.round(say(p.adet, 30)), 1, 400);
    var yayilim = say(p.yayilim, 0.5);
    var tekrar = sinirla(Math.round(say(p.tekrar, 1)), 1, 40);
    var korku = (t[1] === "mobappearance");

    dongu(c, ad, 10, tekrar, function (i, e, hh)
    {
        var n = noktaBul(hh, yon, mesafe, yuk, 0, 1);
        var dunya = hh.getWorld();

        if (korku)
        {
            var pp = hh.getPosition();

            dunya.spawnParticles(hh, tip, true, Number(pp.x), Number(pp.y) + 1, Number(pp.z), 1, 0, 0, 0, 0);
            hh.playSound("entity.elder_guardian.curse", Number(pp.x), Number(pp.y) + 1, Number(pp.z), 1, 1);
        }
        else
        {
            dunya.spawnParticles(hh, tip, true, n.x, n.y, n.z, adet, yayilim, yayilim, yayilim, t[2]);
        }

        return true;
    });

    return "Parçacık (" + t[0] + ") → " + ad;
}
```
