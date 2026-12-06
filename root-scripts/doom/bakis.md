# doom.js — bakis() (satır 241)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function bakis(p)
{
    var l = p.getLook();
    var x = Number(l.x), y = Number(l.y), z = Number(l.z);
    var u = uz(x, y, z);

    if (u < 0.0001) return { x: 0, y: 0, z: 1 };

    return { x: x / u, y: y / u, z: z / u };
}
```
