# kaosparcalama.js — figur() (satır 1356)

[← kaosparcalama.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](figur-2.md)

```javascript
// ---- GUI sahnesi: bloklu insan figürü; fazla birlikte par\u00e7alanma
function figur(S, cx, gy, ph, k, seed)
{
    // gy: zemin \u00e7izgisi y; figür 64 piksel boyunda
    var kaos = (ph === 1) ? ease(k) : (ph === 4 ? 1 - ease(k) : (ph >= 2 ? 1 : 0));
    var yer = ph >= 2 && ph !== 4;
    var topar = (ph === 4);
    var kal = ph <= 1 ? 22 * (ph === 0 ? ease(k) : 1) : 0;
    var parca = [
        { x: -8, y: 0, w: 16, h: 16, col: 0xe0a882, d: [0, -1.0], t: "ba\u015f" },
        { x: -8, y: 16, w: 16, h: 24, col: 0x1e90a8, d: [0, -0.2], t: "g\u00f6vde" },
        { x: -16, y: 16, w: 8, h: 24, col: 0xe0a882, d: [-1, -0.2], t: "sol kol" },
        { x: 8, y: 16, w: 8, h: 24, col: 0xe0a882, d: [1, -0.2], t: "sa\u011f kol" },
        { x: -8, y: 40, w: 8, h: 24, col: 0x3a4a8a, d: [-0.6, 0.5], t: "sol bacak" },
        { x: 0, y: 40, w: 8, h: 24, col: 0x3a4a8a, d: [0.6, 0.5], t: "sa\u011f bacak" }
    ];
    var i, merkez = [cx, gy - 64 - kal + 20];

    // k\u0131z\u0131l hare
    S.circle(cx, gy - 32 - kal, 56, TH.red, kaos > 0 || ph === 4 ? 0x14 : 0x08);
    S.circle(cx, gy - 32 - kal, 40, TH.red, kaos > 0 ? 0x1a : 0x0c);

    // zemin
    S.rect(cx - 90, gy, 180, 2, TH.dark);

    // g\u00f6lge
    S.rect(cx - 14, gy, 28, 2, 0x000000, 0x90);

    var konum = [];

    for (i = 0; i < parca.length; i++)
    {
        var P = parca[i];
        var px = cx + P.x, py = gy - 64 + P.y - kal;
        var w = P.w, h = P.h;

        if (yer)
        {
            // yatan par\u00e7alar yere saç\u0131l\u0131r
            var a = (hr(seed, i, 3) - 0.5) * 150, b = 4 + hr(seed, i, 4) * 6;

            px = cx + a - w / 2;
            py = gy - Math.min(w, h) - b * 0 - 2;
```
