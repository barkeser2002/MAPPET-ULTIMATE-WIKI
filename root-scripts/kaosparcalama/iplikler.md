# kaosparcalama.js — iplikler() (satır 973)

[← kaosparcalama.js](index.md) · [← Master](../../wiki.md)

```javascript
// sahibin elinden bedene dola\u015fan k\u0131z\u0131l ip\u00e7ikler ve par\u00e7alar\u0131 g\u00f6vdeye ba\u011flayan iplikler
function iplikler(p, h, w, rec, ph, tt)
{
    var op = p.getPosition();
    var look = p.getLook();
    var yawO = Number(p.getRotations().y) * Math.PI / 180;
    var sag = [-Math.cos(yawO), 0, -Math.sin(yawO)];
    var elY = op.y + 1.3;
    var hedefX = rec.x, hedefY = (ph >= 2 ? rec.gy + 0.6 : rec.yTut + 1.1), hedefZ = rec.z;
    var yog = [0, 14, 20, 28][rec.fx];
    var el, i;

    for (el = -1; el <= 1; el += 2)
    {
        var ox = op.x + sag[0] * 0.4 * el + look.x * 0.5, oy = elY, oz = op.z + sag[2] * 0.4 * el + look.z * 0.5;

        for (i = 0; i <= yog; i++)
        {
            var f = i / yog;
            var sal = Math.sin(f * Math.PI) * 0.5;
            var dx = Math.cos(tt * 0.35 + f * 9 + el) * sal, dy = Math.sin(tt * 0.35 + f * 9) * sal * 0.8;

            toz(w, lerp(ox, hedefX, f) + dx, lerp(oy, hedefY, f) + dy, lerp(oz, hedefZ, f) + dx * 0.5, i % 3 === 0 ? PEMBE : KIRMIZI);
        }
    }

    // par\u00e7alardan g\u00f6vdeye k\u0131z\u0131l "dokular"
    if (ph === 1 && tt % 4 === 0)
    {
        var f2 = faz(rec, simdi());
        var gv = parcaDurum(rec, 1, 1, f2.k, tt);

        for (var j = 0; j < PARCA.length; j++)
        {
            if (j === 1) continue;

            var pd = parcaDurum(rec, j, 1, f2.k, tt);

            for (var q = 1; q < 8; q++)
            {
                var fq = q / 8;

                toz(w, lerp(pd.c[0], gv.c[0], fq) + rnd(-0.05, 0.05), lerp(pd.c[1], gv.c[1], fq) + rnd(-0.05, 0.05), lerp(pd.c[2], gv.c[2], fq) + rnd(-0.05, 0.05), KOYU);
            }
        }
    }
}
```
