# skull.js — drawSkull() (satır 209)

[← skull.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- cizim (parcacik)
function drawSkull(world, T, F, ctr, size, e, q, glow, fxOn)
{
    var s = SKULL_STEP * size * Math.max(0.35, e);

    for (var r = 0; r < 16; r++)
    {
        for (var c = 0; c < 16; c++)
        {
            var ch = SKULL[r].charAt(c);

            if (ch === ".") continue;

            if (ch === "#")
            {
                if (q === 1 && ((r + c) & 1) === 1) continue;
                if (q === 2 && ((r * 3 + c * 5) & 7) === 0) continue;
            }

            var ox = (c - 7.5) * s, oy = (7.5 - r) * s;
            var x = ctr.x + F.rx * ox, y = ctr.y + oy, z = ctr.z + F.rz * ox;

            if (ch === "#") part(world, T.dust, x, y, z, 0.96, 0.91, 0.8);
            else if (glow) part(world, T.dust, x, y, z, 1.0, 0.1, 0.06);
        }
    }
}
```
