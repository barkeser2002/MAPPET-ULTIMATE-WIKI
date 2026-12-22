# evren.js — drawTerrain() (satır 1309)

[← evren.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---- katman 1: arazi (statik)
function drawTerrain(pen)
{
    var tiles = MD().tiles, i;
    var mw = CFG.MAP_W * TS, mh = CFG.MAP_H * TS;

    pen.rect(MX - 3, MY - 3, mw + 6, mh + 6, TH.gold, 0x88);
    pen.rect(MX - 2, MY - 2, mw + 4, mh + 4, 0x0a0d18);

    for (i = 0; i < tiles.length; i++)
    {
        var t = tiles[i], tr = TERRAIN[t.t];
        var x = tx(i), y = ty(i);

        pen.grad(x, y, TS, TS, tr.top, tr.bot);
        sprite(pen, t.t, x, y, t.t === "deniz" ? 0x90 : 0xc0);

        // karo kenar çizgisi
        pen.rect(x, y, TS, 1, 0x000000, 0x40);
        pen.rect(x, y, 1, TS, 0x000000, 0x40);
    }
}
```
