# atari.js — drawDyn() (satır 461)

[← atari.js](index.md) · [← Master](../../wiki.md)

```javascript
// Katman 3: oynayan nesneler (her tick) - kucuk tutuldu
function drawDyn(g, s)
{
    g.removeAll();

    if (s.fl > 0) g.rect(FX, FY, FW, FH, C(Math.min(0x70, s.fl * 0x12), 0xff1744));

    // top izi
    for (var t = 0; t < s.tr.length; t++)
    {
        g.rect(FX + Math.round(s.tr[t][0]), FY + Math.round(s.tr[t][1]), BALL, BALL, C(0x18 + t * 0x18, 0xffffff));
    }

    // raket
    var w = pw(s);
    var px = FX + Math.round(s.px), py = FY + PADY;

    g.rect(px - 1, py - 1, w + 2, PADH + 2, C(s.we > 0 ? 0x70 : 0x40, 0x40c4ff));
    g.gradient(px, py, w, PADH, C(0xff, 0xe1f5fe), C(0xff, 0x0288d1));
    g.rect(px + Math.floor(w / 2) - 1, py, 2, PADH, C(0xff, 0xffffff));

    // top
    var bx = FX + Math.round(s.bx), by = FY + Math.round(s.by);

    g.rect(bx - 1, by - 1, BALL + 2, BALL + 2, C(0x60, 0xffffff));
    g.rect(bx, by, BALL, BALL, C(0xff, 0xffffff));

    // parcaciklar
    for (var i = 0; i < s.pts.length; i++)
    {
        var q = s.pts[i];

        g.rect(FX + Math.round(q.x), FY + Math.round(q.y), 2, 2, C(Math.min(0xff, q.life * 22), q.c));
    }

    // guc kapsulleri
    for (var j = 0; j < s.pu.length; j++)
    {
        var u = s.pu[j];
        var ux = FX + Math.round(u.x) - 7, uy = FY + Math.round(u.y) - 4;

        g.rect(ux, uy, 14, 8, C(0xff, PU_COL[u.t]));
        g.rect(ux, uy, 14, 1, C(0x80, 0xffffff));
        g.text(u.t, ux + 7, uy + 1, 0xffffff, 0.5, 0);
    }
}
```
