# doom.js — nisanYon() (satır 1661)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Elden cikan seyin yonu: imlecin gosterdigi noktaya dogru (portala bakiyorsan portala dogru)
function nisanYon(p, r, w, bas)
{
    var g = gozKonum(p), l = bakis(p);
    var iz = izSur(p, r, w, g, l, CFG.menzil, false, 0.3);

    if (iz.parcalar.length === 0) return l;

    var h = iz.parcalar[0][1];
    var dx = h.x - bas.x, dy = h.y - bas.y, dz = h.z - bas.z;
    var u = uz(dx, dy, dz);

    if (u < 1.5) return l;

    return { x: dx / u, y: dy / u, z: dz / u };
}
```
