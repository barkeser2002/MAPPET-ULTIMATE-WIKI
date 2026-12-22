# spawnpelerin.js — tsAdim() (satır 1090)

[← spawnpelerin.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](tsAdim-2.md)

```javascript
// seri at\u0131\u015f
function tsAdim(p, w, rec, tt, ayar, st)
{
    if (rec.nxt === 0) rec.nxt = tt;

    if (tt < rec.nxt) return true;

    rec.nxt = tt + 3;
    rec.kal--;

    var look = birim([Number(p.getLook().x), Number(p.getLook().y), Number(p.getLook().z)]);
    var a = elKonum(p);
    var bitis = [a[0] + look[0] * 28, a[1] + look[1] * 28, a[2] + look[2] * 28];
    var vurulan = null;
    var r;

    try { r = p.rayTrace(28); } catch (err) { r = null; }

    if (r !== null)
    {
        if (r.isEntity() && gecerli(p, r.getEntity()))
        {
            vurulan = r.getEntity();

            var ep = vurulan.getPosition();

            bitis = [ep.x, ep.y + Number(vurulan.getHeight()) * 0.6, ep.z];
        }
        else if (r.isBlock())
        {
            var hp = r.getHitPosition();

            bitis = [hp.x, hp.y, hp.z];
        }
    }

    // izli merminin \u00e7izgisi
    var dx = bitis[0] - a[0], dy = bitis[1] - a[1], dz = bitis[2] - a[2];
    var L = Math.sqrt(dx * dx + dy * dy + dz * dz);
    var n = Math.max(3, Math.round(L / 0.5));

    for (var i = 0; i <= n; i++)
    {
        var f = i / n;

        toz(w, a[0] + dx * f, a[1] + dy * f, a[2] + dz * f, i % 3 === 0 ? BEYAZ : (i % 2 ? YESIL : KIRMIZI));
    }

    // namlu alevi + isabet
    par(w, "flame", a[0], a[1], a[2], 6, 0.05, 0.05, 0.05, 0.03);
    par(w, "explode", bitis[0], bitis[1], bitis[2], 1, 0, 0, 0, 0.0);
    par(w, "flame", bitis[0], bitis[1], bitis[2], 8, 0.2, 0.2, 0.2, 0.05);
    ses(w, "minecraft:entity.blaze.shoot", a[0], a[1], a[2], 0.9, 1.4);
    ses(w, "minecraft:entity.generic.explode", bitis[0], bitis[1], bitis[2], 0.5, 1.6);
```
