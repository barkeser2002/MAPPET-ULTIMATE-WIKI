# spatial_interference.js — pikselYazi() (satır 1195)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

```javascript
function pikselYazi(g, yazi, x, y, s, renk)
{
    var cx = x;

    for (var i = 0; i < yazi.length; i++)
    {
        var gl = HARFLER[yazi.charAt(i)];

        if (gl === undefined)
        {
            cx += 4 * s;
            continue;
        }

        for (var r = 0; r < 7; r++)
        {
            var c0 = 0;

            while (c0 < 5)
            {
                if (gl[r].charAt(c0) !== "1")
                {
                    c0++;
                    continue;
                }

                var c1 = c0;

                while (c1 < 5 && gl[r].charAt(c1) === "1") c1++;

                g.rect(cx + c0 * s, y + r * s, (c1 - c0) * s, s, renk);
                c0 = c1;
            }
        }

        cx += 6 * s;
    }
}
```
