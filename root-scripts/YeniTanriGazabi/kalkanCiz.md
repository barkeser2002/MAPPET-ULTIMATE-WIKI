# YeniTanriGazabi.js — kalkanCiz() (satır 120)

[← YeniTanriGazabi.js](index.md) · [← Master](../../wiki.md)

```javascript
function kalkanCiz(p, x, y, z, n)
{
    var i, a, h;

    for (h = 0; h < 3; h++)
    {
        for (i = 0; i < 8; i++)
        {
            a = i * Math.PI / 4 + n * 0.25 * (h % 2 === 0 ? 1 : -1);
            nokta(p, x + Math.cos(a) * 1.3, y + 0.2 + h * 0.8, z + Math.sin(a) * 1.3, "1 0.8 0.15");
        }
    }

    parcacik(p, "flame", x, y + 1, z, 0.4, 0.8, 0.4, 0.02, 3);
}
```
