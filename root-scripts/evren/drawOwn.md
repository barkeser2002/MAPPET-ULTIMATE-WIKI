# evren.js — drawOwn() (satır 1332)

[← evren.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---- katman 2: sahiplik, sınırlar, başkent, asker, tahkimat
function drawOwn(pen, map, facs)
{
    var W = CFG.MAP_W, H = CFG.MAP_H, i;

    for (i = 0; i < W * H; i++)
    {
        var e = map[i];

        if (!e || !facs[e.o]) continue;

        var f = facs[e.o];
        var x = tx(i), y = ty(i);
        var cx = i % W, cy = Math.floor(i / W);

        pen.rect(x, y, TS, TS, f.col, 0x58);

        // farklı sahipli komşu kenarlarına renkli sınır
        var up = cy > 0 ? map[i - W] : null, dn = cy < H - 1 ? map[i + W] : null;
        var lf = cx > 0 ? map[i - 1] : null, rt = cx < W - 1 ? map[i + 1] : null;

        if (!up || up.o !== e.o) pen.rect(x, y, TS, 2, f.col);
        if (!dn || dn.o !== e.o) pen.rect(x, y + TS - 2, TS, 2, f.col);
        if (!lf || lf.o !== e.o) pen.rect(x, y, 2, TS, f.col);
        if (!rt || rt.o !== e.o) pen.rect(x + TS - 2, y, 2, TS, f.col);

        if (e.cp) shadowText(pen, "\u2605", x + 3, y + 3, TH.gold, 0);

        if (e.tr > 0) shadowText(pen, String(e.tr), x + TS - 3, y + TS - 10, 0xffffff, 1);

        for (var k = 0; k < e.fo; k++) pen.rect(x + 3 + k * 5, y + TS - 6, 4, 3, 0xffffff, 0xf0);
    }
}
```
