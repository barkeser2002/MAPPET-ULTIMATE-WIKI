# spawnpelerin.js — dpAdim() (satır 1020)

[← spawnpelerin.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](dpAdim-2.md)

```javascript
// diken patlamas\u0131
function dpAdim(p, w, rec, tt, ayar, st)
{
    var age = tt - rec.tt0;
    var N = 18;

    if (age > 18) return false;

    var k = ease(age / 8);
    var solma = age > 12 ? 1 - (age - 12) / 6 : 1;

    for (var i = 0; i < N; i++)
    {
        var a = i * Math.PI * 2 / N + (i % 2) * 0.12;
        var el = 0.2 + (i % 3) * 0.28;               // y\u00fckseli\u015f a\u00e7\u0131s\u0131
        var L = rec.R * k * (0.75 + (i % 4) * 0.08);
        var dx = Math.cos(a) * Math.cos(el), dy = Math.sin(el), dz = Math.sin(a) * Math.cos(el);
        var n = Math.max(3, Math.round(L / 0.32));

        for (var j = 0; j <= n; j++)
        {
            var f = j / n;

            if (Math.random() > solma) continue;

            toz(w, rec.x + dx * L * f, rec.y + 1.0 + dy * L * f, rec.z + dz * L * f, j === n ? BEYAZ : (j % 2 ? KIRMIZI : KARA));
        }
    }

    // yere halka
    if (age < 10)
    {
        for (var q = 0; q < 28; q++)
        {
            var ra = q * Math.PI / 14;

            toz(w, rec.x + Math.cos(ra) * rec.R * k, rec.y + 0.1, rec.z + Math.sin(ra) * rec.R * k, KIRMIZI);
        }
    }

    if (age >= 3 && !rec.d)
    {
        rec.d = 1;

        var ents = liste(w.getEntities(rec.x, rec.y + 1, rec.z, rec.R));

        for (var e = 0; e < ents.length; e++)
        {
            var h = ents[e];

            if (!gecerli(p, h)) continue;

            var v = hasarVer(p, h, rec.dmg, ayar);
            var hp = h.getPosition();
            var ddx = hp.x - rec.x, ddz = hp.z - rec.z, L2 = Math.sqrt(ddx * ddx + ddz * ddz) || 1;

            try { h.addMotion(ddx / L2 * 1.0, 0.4, ddz / L2 * 1.0); } catch (e2) { }
```
