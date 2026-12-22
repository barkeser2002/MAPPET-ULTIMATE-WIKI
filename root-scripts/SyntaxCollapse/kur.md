# SyntaxCollapse.js — kur() (satır 40)

[← SyntaxCollapse.js](index.md) · [← Master](../../wiki.md)

```javascript
function kur(w, cx, cy, cz, r, kayit)
{
    for (var bx = -r; bx <= r; bx++)
    {
        for (var by = -r; by <= r; by++)
        {
            for (var bz = -r; bz <= r; bz++)
            {
                if (bx * bx + by * by + bz * bz > r * r) { continue; }

                var x = Math.floor(cx) + bx, y = Math.floor(cy) + by, z = Math.floor(cz) + bz;
                var b = w.getBlock(x, y, z);

                if (b === null || b.isAir()) { continue; }

                kayit.push({ x: x, y: y, z: z, id: b.getBlockId(), meta: b.getMeta() });
                w.removeBlock(x, y, z);
            }
        }
    }
}
```
