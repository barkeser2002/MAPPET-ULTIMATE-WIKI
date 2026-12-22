# uzaytasi.js — enerjiCubugu() (satır 1673)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function enerjiCubugu(B, x, y, w, h, oran)
{
    var seg = 40;
    var segW = w / seg;

    B.g.rect(x - 1, y - 1, w + 2, h + 2, argb(C_CIZGI, 255));
    B.g.rect(x, y, w, h, argb(0x030712, 255));

    for (var i = 0; i < seg; i++)
    {
        if (i / seg >= oran) break;

        var f = i / seg;
        var r = Math.round(0x2e + (0x7b - 0x2e) * f), gg = Math.round(0xc4 + (0x5c - 0xc4) * f), b = Math.round(0xff + (0xff - 0xff) * f);

        B.g.rect(Math.round(x + i * segW), y, Math.max(1, Math.ceil(segW) - 1), h, argb((r << 16) | (gg << 8) | b, 255));
    }
}
```
