# arcade.js — Sprites (satır 143)

[← arcade.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](Sprites-2.md)

```javascript
    return {
        // pc: +1..+6 beyaz, -1..-6 siyah. S = piksel buyutme (2 -> 28x28)
        draw: function (g, pc, x, y, S)
        {
            var t = Math.abs(pc);

            if (!cache[t]) cache[t] = build(t);

            var grid = cache[t], pal = pc > 0 ? PAL_W : PAL_B;

            for (var r = 0; r < 14; r++)
            {
                var row = grid[r], c = 0;

                while (c < 14)
                {
                    var tone = row[c];

                    if (tone === 0) { c++; continue; }

                    var e = c + 1;

                    while (e < 14 && row[e] === tone) e++;

                    R(g, x + c * S, y + r * S, (e - c) * S, S, pal[tone]);
                    c = e;
                }
            }
        }
    };
})();
```
