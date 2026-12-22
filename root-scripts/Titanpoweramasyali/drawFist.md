# Titanpoweramasyali.js — drawFist() (satır 570)

[← Titanpoweramasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function drawFist(g, x, y, s, a, on)
{
    for (var r = 0; r < ART.length; r++)
    {
        for (var k = 0; k < ART[r].length; k++)
        {
            var ch = ART[r].charAt(k);

            if (ch === ".") continue;

            var col = ch === "S" ? (on ? 0xb23a10 : 0x4a3a34) : (r < 3 ? (on ? 0xffb347 : 0x9a8a80) : (on ? 0xff7a1a : 0x7a6a60));

            g.rect(x + k * s, y + r * s, s, s, C(a, col));
        }
    }
}
```
