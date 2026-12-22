# soldierboy.js — mantar() (satır 1037)

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](mantar-2.md)

```javascript
// ---------------------------------------------------------------------
//  MANTAR BULUTU
// ---------------------------------------------------------------------
function mantar(w, rec, t, tt)
{
    var R = rec.R;
    var hMax = R * 0.95 + 8;
    var h = hMax * ease(t / 90);
    var capR = (R * 0.32 + 4) * ease(t / 110);
    var cx = rec.x, cz = rec.z;
    var base = rec.gy;
    var solma = t > 150 ? clamp(1 - (t - 150) / 60, 0, 1) : 1;
    var sk = [0, 0.5, 0.75, 1.0][rec.fx];
    var i, j;

    // govde: alttan yukari kalinlasan sutun, altta ates ustte duman
    var kat = Math.max(2, Math.round(h / 1.6));

    for (i = 0; i <= kat; i++)
    {
        var f = i / kat;
        var yy = base + f * h;
        var rr = (1.1 + capR * 0.18 + Math.sin(f * 7 + tt * 0.1) * 0.35) * (1 - f * 0.25) + (f < 0.12 ? (0.12 - f) * 14 : 0);
        var adet = Math.round(5 * sk * solma);

        for (j = 0; j < adet; j++)
        {
            var a = rnd(0, Math.PI * 2);
            var kol = f < 0.3 ? (j % 2 ? TURUNCU : KIRMIZI) : (f < 0.65 ? (j % 3 === 0 ? TURUNCU : GRI) : KOYUGRI);

            toz(w, cx + Math.cos(a) * rr, yy, cz + Math.sin(a) * rr, kol);
        }

        if (i % 3 === 0 && solma > 0.2) par(w, f < 0.35 ? "flame" : "largesmoke", cx + rnd(-rr, rr), yy, cz + rnd(-rr, rr), 1, 0.2, 0.3, 0.2, 0.02);
    }

    // sapka: yuvarlanan halka (torus)
    if (capR > 0.5)
    {
        var Rm = capR * 0.72, rm = capR * 0.4;
        var n = Math.round(90 * sk * solma);
```
