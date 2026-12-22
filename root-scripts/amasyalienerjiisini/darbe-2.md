# amasyalienerjiisini.js — darbe() (satır 742)

[← amasyalienerjiisini.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](darbe.md)

```javascript
    // delici \u0131\u015f\u0131n: hat boyunca yar\u0131 hasar
    if (ayar.pierce)
    {
        var pos = p.getPosition();
        var o = orbKonum(pos, b.i % 4, 4, Number(w.getTotalTime()));
        var dx = x - o.x, dy = y - o.y, dz = z - o.z;
        var L = Math.sqrt(dx * dx + dy * dy + dz * dz);
        var n = Math.floor(L);

        for (i = 1; i < n; i++)
        {
            var f = i / n;
            var yak = liste(w.getEntities(o.x + dx * f, o.y + dy * f, o.z + dz * f, 0.9));

            for (var j = 0; j < yak.length; j++)
            {
                var e2 = yak[j];

                if (!gecerliHedef(p, e2) || vurulan[String(e2.getUniqueId())]) continue;

                if (hasarVer(p, e2, hasar * 0.5))
                {
                    vurulan[String(e2.getUniqueId())] = true;
                    istat(st, "eb_st_dmg", hasar * 0.5);
                    vurusEtkisi(e2, p, 0.25);
                }
            }
        }
    }
}
```
