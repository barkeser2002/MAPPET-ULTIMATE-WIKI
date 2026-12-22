# RuhDegistirmePolat.js — tpEt() (satır 138)

[← RuhDegistirmePolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Oyuncuyu (x,y,z) noktasına, verilen yöne bakarak ışınlar
function tpEt(c, p, x, y, z, yaw)
{
    c.executeCommand("/tp " + p.getName() + " " + x.toFixed(2) + " " + y.toFixed(2) + " " + z.toFixed(2) + " " + yaw.toFixed(1) + " 0");
}
```
