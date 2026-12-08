# doom.js — yUlti() (satır 3381)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function yUlti(c, p, r, y, asagi)
{
    if (!asagi || r.ulti) return;
    if (!hazir(p, r, y)) return;

    var w = p.getWorld();
    var h = bakilan(p, r, 28);

    if (!h)
    {
        bildir(p, "\u00a77Hukum icin bir hedefe bak");

        return;
    }

    harca(r, y.tur, y.bedel);
    bekle(r, y);

    var k = konum(h);

    r.ulti = { e: h, t0: r.t, k: k, boy: boy(h) };
    r.sonHedef = h;

    iksirVer(h, "slowness", 100, 6);
    iksirVer(h, "blindness", 100, 0);

    // Botlar hedefin cevresine toplanir
    for (var i = 0; i < r.botlar.length; i++)
    {
        var a = i * 6.2832 / r.botlar.length + 0.5;
        var yer = yerAyarla(w, nokta(k.x + Math.cos(a) * 4.5, k.y, k.z + Math.sin(a) * 4.5));

        try
        {
            r.botlar[i].e.setPosition(yer.x, yer.y, yer.z);
            r.botlar[i].e.setTarget(h);
            par(w, "portal", yer.x, yer.y + 0.9, yer.z, 16, 0.3, 0.6, 0.3, 0.3);
        }
        catch (err) {}
    }

    ses(w, "entity.wither.spawn", k, 0.5, 0.6);
    ses(w, "entity.evocation_illager.prepare_wololo", govde(p), 0.9, 0.6);
    bildir(p, "\u00a72\u00a7lJUDGMENT");
}
```
