# spawn.js — hfAdim() (satır 820)

[← spawn.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](hfAdim-2.md)

```javascript
// ---------------------------------------------------------------------
//  CEHENNEM ATESI ALANI
// ---------------------------------------------------------------------
function hfAdim(p, w, rec, tt, ayar, st)
{
    var age = tt - rec.tt0;

    if (age > rec.dur) return false;

    var N = [0, 8, 12, 16][ayar.fx];
    var yukselme = ease(age / 12);
    var solma = age > rec.dur - 12 ? clamp((rec.dur - age) / 12, 0, 1) : 1;
    var i, j;

    for (i = 0; i < N; i++)
    {
        var a = hr(rec.seed, i, 1) * Math.PI * 2;
        var rr = Math.sqrt(hr(rec.seed, i, 2)) * rec.R;
        var px = rec.x + Math.cos(a) * rr, pz = rec.z + Math.sin(a) * rr;
        var h = (2.2 + 3.0 * hr(rec.seed, i, 3) + Math.sin(tt * 0.2 + i) * 0.5) * yukselme * solma;

        for (j = 0; j <= h; j += 0.45)
        {
            var f = j / Math.max(h, 0.1);

            toz(w, px + rnd(-0.18, 0.18) * (1 - f * 0.4), rec.y + j, pz + rnd(-0.18, 0.18) * (1 - f * 0.4), f < 0.3 ? SARI : (f < 0.7 ? TURUNCU : KIRMIZI));
        }

        if (tt % 2 === 0) par(w, "flame", px, rec.y + 0.2, pz, 1, 0.1, 0.0, 0.1, 0.08);
        if (tt % 4 === 0) par(w, "smoke", px, rec.y + h, pz, 1, 0.1, 0.1, 0.1, 0.0);
    }

    // zemin halkas\u0131 ve lav sı\u00e7ramalar\u0131
    if (age < 12)
    {
        for (i = 0; i < 36; i++)
        {
            var ra = i * Math.PI / 18;

            toz(w, rec.x + Math.cos(ra) * rec.R * yukselme, rec.y + 0.1, rec.z + Math.sin(ra) * rec.R * yukselme, i % 2 ? TURUNCU : KIRMIZI);
        }
    }
```
