# evren.js — genMap() (satır 202)

[← evren.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](genMap.md)

```javascript
    function pick(t)
    {
        var base, tries = 0, nm;

        do
        {
            base = NAME_A[Math.floor(r() * NAME_A.length)] + " " + NAME_B[t][Math.floor(r() * NAME_B[t].length)];
            nm = tries > 8 ? base + " " + (tries - 7) : base;
            tries++;
        } while (used[nm]);

        used[nm] = true;

        return nm;
    }

    for (y = 0; y < H; y++)
    {
        for (x = 0; x < W; x++)
        {
            var t;

            if (hgt[y][x] < sea) t = "deniz";
            else if (hgt[y][x] >= mtn) t = "dag";
            else if (y <= 1) t = "kar";
            else if (mst[y][x] <= dry) t = "col";
            else if (mst[y][x] >= wet) t = "orman";
            else t = "ova";

            tiles.push({ i: y * W + x, x: x, y: y, t: t, n: pick(t) });
        }
    }

    return { w: W, h: H, tiles: tiles };
}
```
