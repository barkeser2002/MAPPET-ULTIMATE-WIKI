# athenastore.js — pikselYazi() (satır 408)

[← athenastore.js](index.md) · [← Master](../../wiki.md)

```javascript
// Altın degrade + gölgeli piksel başlık
function pikselYazi(g, metin, x, y, s, ust, alt, golge)
{
    var cx = x;
    var i, r, c;

    for (i = 0; i < metin.length; i++)
    {
        var gl = HARFLER[metin.charAt(i)];

        if (gl === undefined)
        {
            cx += 4 * s;
            continue;
        }

        for (r = 0; r < 7; r++)
        {
            for (c = 0; c < 5; c++)
            {
                if (gl[r].charAt(c) === "1") g.rect(cx + c * s + 2, y + r * s + 2, s, s, golge);
            }
        }

        cx += 6 * s;
    }

    cx = x;

    for (i = 0; i < metin.length; i++)
    {
        var gl2 = HARFLER[metin.charAt(i)];

        if (gl2 === undefined)
        {
            cx += 4 * s;
            continue;
        }

        for (r = 0; r < 7; r++)
        {
            var renk = karistir(ust, alt, r / 6);
            var c0 = 0;

            while (c0 < 5)
            {
                if (gl2[r].charAt(c0) !== "1")
                {
                    c0++;
                    continue;
                }

                var c1 = c0;

                while (c1 < 5 && gl2[r].charAt(c1) === "1") c1++;

                g.rect(cx + c0 * s, y + r * s, (c1 - c0) * s, s, renk);
                c0 = c1;
            }
        }

        cx += 6 * s;
    }
}
```
