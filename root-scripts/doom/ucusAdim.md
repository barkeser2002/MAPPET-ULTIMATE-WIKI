# doom.js — ucusAdim() (satır 3931)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function ucusAdim(c, p, r, w)
{
    // Ucus ya da blink sonrasi dusme korumasi
    if (r.dusme > 0)
    {
        r.dusme--;
        p.setFallDistance(0);

        if (!r.ucus && r.dusme < 90 && p.isOnGround()) r.dusme = 0;
    }

    if (!r.ucus || !p.isFlying()) return;

    var k = r.ucusKademe;

    if (r.t % 3 === 0) fxUcus(p, r, w);
    r.tech = Math.max(0, r.tech - CFG.ucusBedel[k] / 20);
    r.sonT = r.t;

    if (r.tech <= 0)
    {
        ucusKapat(p, r);
        efekt(w, "ucus_kapa", konum(p), 1.0, 0.8);
        bildir(p, "\u00a7cTech bitti: ucus kapandi");

        return;
    }

    if (r.t % 2 !== 0) return;

    // Ayak iticileri
    var q = konum(p);
    var yaw = Number(p.getYaw()) * Math.PI / 180;
    var sx = Math.cos(yaw) * 0.16, sz = Math.sin(yaw) * 0.16;

    for (var i = -1; i <= 1; i += 2)
    {
        var x = q.x + sx * i, z = q.z + sz * i;

        toz(w, RENK.turkuaz, x, q.y - 0.05, z);
        par(w, "flame", x, q.y - 0.1, z, 1 + k, 0.03, 0.08, 0.03, 0.01);

        if (k > 0) par(w, "fireworksSpark", x, q.y - 0.2, z, k, 0.03, 0.1, 0.03, 0.02);
    }
}
```
