# arcade.js — Sprites (satır 143)

[← arcade.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](Sprites.md) · [sonraki](Sprites-3.md)

```javascript
    // ton: 0 bos, 1 cerceve, 2 govde, 3 isik, 4 golge, 5 detay
    var PAL_W = [0, C(0xff, 0x2b1d12), C(0xff, 0xf4ead2), C(0xff, 0xffffff), C(0xff, 0xb9a784), C(0xff, 0x6b5238)];
    var PAL_B = [0, C(0xff, 0x050507), C(0xff, 0x3d3d4a), C(0xff, 0x7a7a96), C(0xff, 0x1d1d26), C(0xff, 0xb4b4cc)];

    var cache = {};

    function build(t)
    {
        var bm = BM[t], fill = [], det = [], grid = [], r, c;

        for (r = 0; r < 14; r++)
        {
            fill[r] = []; det[r] = []; grid[r] = [];

            for (c = 0; c < 14; c++) { fill[r][c] = false; det[r][c] = false; grid[r][c] = 0; }
        }

        for (r = 0; r < 12; r++)
        {
            for (c = 0; c < 12; c++)
            {
                var ch = bm[r].charAt(c);

                if (ch !== ".") { fill[r + 1][c + 1] = true; det[r + 1][c + 1] = (ch === "d"); }
            }
        }

        function f(rr, cc) { return rr >= 0 && rr < 14 && cc >= 0 && cc < 14 && fill[rr][cc]; }

        for (r = 0; r < 14; r++)
        {
            for (c = 0; c < 14; c++)
            {
                if (fill[r][c])
                {
                    if (det[r][c]) grid[r][c] = 5;
                    else if (!f(r, c - 1) || !f(r - 1, c)) grid[r][c] = 3;
                    else if (!f(r, c + 1) || !f(r + 1, c)) grid[r][c] = 4;
                    else grid[r][c] = 2;
                }
                else if (f(r - 1, c - 1) || f(r - 1, c) || f(r - 1, c + 1) || f(r, c - 1) || f(r, c + 1) || f(r + 1, c - 1) || f(r + 1, c) || f(r + 1, c + 1))
                {
                    grid[r][c] = 1;
                }
            }
        }

        return grid;
    }
```
