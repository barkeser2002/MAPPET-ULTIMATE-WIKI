# evren.js — genMap() (satır 202)

[← evren.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](genMap-2.md)

```javascript
function genMap()
{
    var W = CFG.MAP_W, H = CFG.MAP_H, r = rng(CFG.SEED), x, y, dx, dy;

    function grid()
    {
        var g = [];

        for (y = 0; y < H; y++) { g[y] = []; for (x = 0; x < W; x++) g[y][x] = r(); }

        return g;
    }

    function blur(g)
    {
        var o = [];

        for (y = 0; y < H; y++)
        {
            o[y] = [];

            for (x = 0; x < W; x++)
            {
                var s = 0, n = 0;

                for (dy = -1; dy <= 1; dy++)
                {
                    for (dx = -1; dx <= 1; dx++)
                    {
                        var yy = y + dy, xx = x + dx;

                        if (yy < 0 || yy >= H || xx < 0 || xx >= W) continue;

                        s += g[yy][xx];
                        n++;
                    }
                }

                o[y][x] = s / n;
            }
        }

        return o;
    }

    var hgt = blur(blur(grid()));
    var mst = blur(blur(grid()));
    var all = [], i;

    // kenarlara doğru deniz eğilimi
    for (y = 0; y < H; y++)
    {
        for (x = 0; x < W; x++)
        {
            var edge = Math.min(x, W - 1 - x, y, H - 1 - y);

            hgt[y][x] -= Math.max(0, 2 - edge) * 0.05;
            all.push(hgt[y][x]);
        }
    }

    var sea = percentile(all, 0.2);
    var landH = [], landM = [];

    for (y = 0; y < H; y++)
    {
        for (x = 0; x < W; x++)
        {
            if (hgt[y][x] >= sea) { landH.push(hgt[y][x]); landM.push(mst[y][x]); }
        }
    }

    var mtn = percentile(landH, 0.8);
    var dry = percentile(landM, 0.14);
    var wet = percentile(landM, 0.6);
    var used = {};
    var tiles = [];
```
