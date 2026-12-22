# lokipaket.js — surekliEfekt() (satır 935)

[← lokipaket.js](index.md) · [← Master](../../wiki.md)

```javascript
function surekliEfekt(p, durum, d)
{
    if (durum !== "ucus" || d.vs < HIZLI_ESIK * 0.8) return;

    var world = p.getWorld();
    var pos = p.getPosition();
    var x = Number(pos.x), y = Number(pos.y), z = Number(pos.z);

    par(world, "cloud", x, y + 0.8, z, 2, 0.2, 0.2, 0.2, 0.02);

    if (d.sayac % 3 === 0) par(world, "crit", x, y + 0.8, z, 2, 0.3, 0.3, 0.3, 0.1);
}
```
