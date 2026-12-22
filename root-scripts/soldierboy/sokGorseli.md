# soldierboy.js — sokGorseli() (satır 910)

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  SOK DALGASI GORSELI + HASARI
// ---------------------------------------------------------------------
function sokGorseli(w, rec, cy, r, k, tt)
{
    var n = [0, 70, 110, 160][rec.fx];
    var i;

    // kure kabugu
    for (i = 0; i < n; i++)
    {
        var a = rnd(0, Math.PI * 2), ph = Math.acos(rnd(-1, 1));
        var c = i % 6 === 0 ? BEYAZ : (i % 3 === 0 ? SARI : TURUNCU);

        toz(w, rec.x + Math.sin(ph) * Math.cos(a) * r, cy + Math.cos(ph) * r * 0.75, rec.z + Math.sin(ph) * Math.sin(a) * r, c);
    }

    // yere yayilan halka (iki katman) + toz eteği
    var hn = Math.round(40 + r * 3);

    for (i = 0; i < hn; i++)
    {
        var ra = i * Math.PI * 2 / hn;

        toz(w, rec.x + Math.cos(ra) * r, rec.gy + 0.15, rec.z + Math.sin(ra) * r, i % 2 ? BEYAZ : SARI);
        toz(w, rec.x + Math.cos(ra) * (r - 1.5), rec.gy + 0.6, rec.z + Math.sin(ra) * (r - 1.5), TURUNCU);

        if (i % 4 === 0) par(w, "largesmoke", rec.x + Math.cos(ra) * r, rec.gy + 0.5, rec.z + Math.sin(ra) * r, 1, 0.3, 0.8, 0.3, 0.02);
        if (i % 7 === 0) par(w, "flame", rec.x + Math.cos(ra) * (r - 1), rec.gy + 0.4, rec.z + Math.sin(ra) * (r - 1), 1, 0.2, 0.4, 0.2, 0.05);
    }

    // dalganin ardindaki yangin duvari
    if (k < 0.9)
    {
        for (i = 0; i < Math.round(hn / 3); i++)
        {
            var fa = rnd(0, Math.PI * 2), fr = r * rnd(0.55, 0.95);

            par(w, "flame", rec.x + Math.cos(fa) * fr, rec.gy + rnd(0.2, 2.5), rec.z + Math.sin(fa) * fr, 1, 0.1, 0.5, 0.1, 0.07);
        }
    }
}
```
