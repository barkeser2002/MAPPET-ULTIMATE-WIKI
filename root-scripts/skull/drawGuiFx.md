# skull.js — drawGuiFx() (satır 706)

[← skull.js](index.md) · [← Master](../../wiki.md)

```javascript
// panel animasyonu (kafatasi gozleri, kor, kenar par\u0131ltisi)
function drawGuiFx(g, ph)
{
    g.removeAll();

    var a = Math.round(0x70 + 0x8f * (0.5 + 0.5 * Math.sin(ph * 0.5)));

    // goz par\u0131ltisi
    var sx = [12, PW - 44];

    for (var k = 0; k < 2; k++)
    {
        R(g, sx[k] + 6, 12 + 14, 8, 8, C(Math.round(a * 0.35), 0xff2a1a));
        R(g, sx[k] + 18, 12 + 14, 8, 8, C(Math.round(a * 0.35), 0xff2a1a));
        R(g, sx[k] + 8, 12 + 14, 4, 6, C(a, 0xff6a4a));
        R(g, sx[k] + 20, 12 + 14, 4, 6, C(a, 0xff6a4a));
    }

    // kenarda gezen altin isik
    var bx = (ph * 9) % (PW + 80) - 40;

    var lo = Math.max(2, bx - 30), hi = Math.min(PW - 2, bx + 30);

    if (hi > lo) GR(g, lo, 2, hi - lo, 2, C(0x00, 0xffe14d), C(0xff, 0xffe14d), true);

    var bx2 = PW - bx, lo2 = Math.max(2, bx2 - 30), hi2 = Math.min(PW - 2, bx2 + 30);

    if (hi2 > lo2) GR(g, lo2, PH - 4, hi2 - lo2, 2, C(0xff, 0xffe14d), C(0x00, 0xffe14d), true);

    // yukselen kor
    for (var e = 0; e < 7; e++)
    {
        var ex = 30 + ((e * 41 + ph * 2) % 240);
        var ey = 46 - ((ph * 1.5 + e * 13) % 44);
        var ea = Math.round(0xb0 * (1 - (46 - ey) / 44));

        if (ea > 8) R(g, ex, ey, 1, 1, C(ea, 0xff7a3a));
    }
}
```
