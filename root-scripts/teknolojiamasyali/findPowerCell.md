# teknolojiamasyali.js — findPowerCell() (satır 571)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function findPowerCell(w, node)
{
    var cells = cellsOf(node);

    for (var c = 0; c < cells.length; c++)
    {
        for (var n = 0; n < NEIGH.length; n++)
        {
            var x = cells[c].x + NEIGH[n][0], y = cells[c].y + NEIGH[n][1], z = cells[c].z + NEIGH[n][2];

            if (!w.getBlock(x, y, z).isAir()) continue;
            if (nearForbidden(w, x, y, z)) continue;

            return { x: x, y: y, z: z };
        }
    }

    return null;
}
```
