# zihingucu.js — drawGuiFx() (satır 1651)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

```javascript
// panel animasyonu: gozler, kenar isigi, kivilcimlar (+ sekme 0: radar noktalari ve tarama cizgisi)
function drawGuiFx(g, ph, tab, c, p)
{
    g.removeAll();

    var a = Math.round(0x70 + 0x8f * (0.5 + 0.5 * Math.sin(ph * 0.4)));

    R(g, 12 + 12, 14 + 6, 6, 6, C(a, 0xffffff));
    R(g, PW - 12 - 30 + 12, 14 + 6, 6, 6, C(a, 0xffffff));
    R(g, 12 + 10, 14 + 4, 10, 10, C(Math.round(a * 0.25), 0xb36bff));
    R(g, PW - 12 - 30 + 10, 14 + 4, 10, 10, C(Math.round(a * 0.25), 0xb36bff));

    var bx = (ph * 8) % (PW + 80) - 40, lo = Math.max(2, bx - 30), hi = Math.min(PW - 2, bx + 30);

    if (hi > lo) GR(g, lo, 2, hi - lo, 2, C(0x00, VI_L), C(0xff, VI_L), true);

    var bx2 = PW - bx, lo2 = Math.max(2, bx2 - 30), hi2 = Math.min(PW - 2, bx2 + 30);

    if (hi2 > lo2) GR(g, lo2, PH - 4, hi2 - lo2, 2, C(0xff, VI_L), C(0x00, VI_L), true);

    for (var e = 0; e < 8; e++)
    {
        var ex = 24 + ((e * 37 + ph * 2) % 252);
        var ey = 48 - ((ph * 1.3 + e * 11) % 46);
        var ea = Math.round(0xb0 * (1 - (48 - ey) / 46));

        if (ea > 8) R(g, ex, ey, 1, 1, C(ea, 0xd7b8ff));
    }

    if (tab === 0 && c && p)
    {
        drawRadarSweep(g, ph);
        drawRadarDots(g, radarDots(c, p), String(mappet.get("mz.selu." + nm(p)) || ""), ph);
    }
}
```
