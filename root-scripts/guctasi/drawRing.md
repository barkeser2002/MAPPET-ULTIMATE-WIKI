# guctasi.js — drawRing() (satır 1281)

[← guctasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// enerji halkasi
function drawRing(g, cx, cy, rad, pct, col)
{
    var n = 36;

    for (var i = 0; i < n; i++)
    {
        var an = -Math.PI / 2 + (i / n) * Math.PI * 2;
        var on = (i + 0.5) / n <= pct;

        g.rect(Math.round(cx + Math.cos(an) * rad - 2), Math.round(cy + Math.sin(an) * rad - 2), 5, 5, C(0xff, on ? mix(col, 0xffffff, 0.25) : 0x2a1c3a));

        if (on) g.shadow(Math.round(cx + Math.cos(an) * rad - 2), Math.round(cy + Math.sin(an) * rad - 2), 5, 5, C(0x40, col), C(0x00, col), 3);
    }
}
```
