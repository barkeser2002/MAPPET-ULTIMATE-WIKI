# mask.js — drawMask() (satır 746)

[← mask.js](index.md) · [← Master](../../wiki.md)

```javascript
function drawMask(g, x, y, s, a)
{
    for (var r = 0; r < ART.length; r++)
    {
        for (var k = 0; k < ART[r].length; k++)
        {
            var ch = ART[r].charAt(k);

            if (ch === ".") continue;

            var col = ch === "E" ? 0x7df9ff : (ch === "G" ? 0xffc857 : (r < 2 ? 0x6d3fb0 : 0x4a2a7a));

            g.rect(x + k * s, y + r * s, s, s, C(a, col));
        }
    }
}
```
