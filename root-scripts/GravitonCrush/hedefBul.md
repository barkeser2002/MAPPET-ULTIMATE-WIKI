# GravitonCrush.js — hedefBul() (satır 68)

[← GravitonCrush.js](index.md) · [← Master](../../wiki.md)

```javascript
// Hedef: bakis yonundeki ilk canli, yoksa ilk dolu blok, yoksa menzilin sonu
function hedefBul(w, p)
{
    var o = goz(p), d = bakis(p);
    var x = o.x, y = o.y, z = o.z;

    for (var t = 1; t <= MENZIL; t++)
    {
        x = o.x + d.x * t;
        y = o.y + d.y * t;
        z = o.z + d.z * t;

        var l = w.getEntities(x, y, z, 1.5);

        for (var i = 0; i < l.size(); i++)
        {
            var e = l.get(i);

            if (e.isSame(p)) { continue; }

            var ep = e.getPosition();

            return { x: ep.x, y: ep.y, z: ep.z };
        }

        var b = w.getBlock(Math.floor(x), Math.floor(y), Math.floor(z));

        if (b !== null && !b.isAir())
        {
            return { x: x, y: y, z: z };
        }
    }

    return { x: x, y: y, z: z };
}
```
