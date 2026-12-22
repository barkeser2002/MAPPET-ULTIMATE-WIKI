# amasyalienerjiisini.js — darbe() (satır 742)

[← amasyalienerjiisini.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](darbe-2.md)

```javascript
// i\u015f\u0131n hedefe ula\u015ft\u0131: patlama + hasar
function darbe(c, p, w, b, ayar, st)
{
    var x = b.x, y = b.y, z = b.z, i;

    if (b.e !== "" && ayar.track)
    {
        try
        {
            var en = c.getServer().getEntity(b.e);

            if (en !== null && en !== undefined)
            {
                var ep = en.getPosition();

                x = ep.x; y = ep.y + Number(en.getHeight()) * 0.5; z = ep.z;
            }
        }
        catch (err) { }
    }

    var col = RENKLER[ayar.col].c;
    var R = AYAR.hasarYaricap;

    // g\u00f6rsel: flas, halka, k\u0131v\u0131lc\u0131m
    par(w, "explode", x, y, z, 1, 0, 0, 0, 0.0);
    par(w, "flame", x, y, z, 18, 0.5, 0.5, 0.5, 0.08);
    par(w, "endRod", x, y, z, 24, 0.7, 0.7, 0.7, 0.18);

    for (i = 0; i < 36; i++)
    {
        var a = i * Math.PI / 18;

        toz(w, x + Math.cos(a) * R, y, z + Math.sin(a) * R, col);
        toz(w, x + Math.cos(a) * R * 0.55, y + 0.1, z + Math.sin(a) * R * 0.55, [1, 1, 1]);
    }

    ses(w, "minecraft:entity.generic.explode", x, y, z, 0.7, 1.6);
    ses(w, "minecraft:entity.firework.twinkle", x, y, z, 1.0, 1.2);

    // hasar
    var hasar = AYAR.hasarlar[ayar.pow];
    var vurulan = {};
    var kime = liste(w.getEntities(x, y, z, R + 0.6));
    var adet = 0;

    for (i = 0; i < kime.length; i++)
    {
        var e = kime[i];

        if (!gecerliHedef(p, e)) continue;

        if (hasarVer(p, e, hasar))
        {
            vurulan[String(e.getUniqueId())] = true;
            adet++;
            vurusEtkisi(e, p, 0.5);
            istat(st, "eb_st_dmg", hasar);
        }
    }
```
