# zamantasi.js — drawGem() (satır 1510)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function drawGem(g, cx, cy)
{
    g.shadow(cx - 10, cy - 10, 20, 20, argb(170, 40, 255, 90), argb(0, 40, 255, 90), 10);

    for (var dy = -7; dy <= 7; dy++)
    {
        var hw = 7 - Math.abs(dy);

        g.rect(cx - hw, cy + dy, hw * 2 + 1, 1, dy < 0 ? argb(255, 120, 255, 140) : argb(255, 20, 150, 60));
    }

    // saat göstergesi
    g.rect(cx, cy - 4, 1, 5, argb(255, 10, 60, 25));
    g.rect(cx, cy, 4, 1, argb(255, 10, 60, 25));
}
```
