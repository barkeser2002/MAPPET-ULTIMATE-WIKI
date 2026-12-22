# thanosay.js — drawMoonArt() (satır 1033)

[← thanosay.js](index.md) · [← Master](../../wiki.md)

```javascript
function drawMoonArt(g, x, y, s, a)
{
    for (var r = 0; r < ART.length; r++)
    {
        for (var k = 0; k < ART[r].length; k++)
        {
            var ch = ART[r].charAt(k);

            if (ch === ".") continue;

            var col = ch === "C" ? 0x9aa0b4 : ((r < 4 && k < 7) ? 0xf2f4fa : 0xd5d9e6);

            g.rect(x + k * s, y + r * s, s, s, C(a, col));
        }
    }
}
```
