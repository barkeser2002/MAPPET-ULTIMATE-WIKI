# athenastore.js — desenCiz() (satır 341)

[← athenastore.js](index.md) · [← Master](../../wiki.md)

```javascript
// Piksel desen çizimi: harf -> renk
function desenCiz(g, satirlar, pal, ox, oy, s)
{
    for (var r = 0; r < satirlar.length; r++)
    {
        var row = satirlar[r];
        var x = 0;

        while (x < row.length)
        {
            var ch = row.charAt(x);

            if (ch === "." || pal[ch] === undefined)
            {
                x++;
                continue;
            }

            var x2 = x;

            while (x2 < row.length && row.charAt(x2) === ch) x2++;

            g.rect(ox + x * s, oy + r * s, (x2 - x) * s, s, pal[ch]);
            x = x2;
        }
    }
}
```
