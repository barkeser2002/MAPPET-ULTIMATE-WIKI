# spawnpelerin.js — elKonum() (satır 886)

[← spawnpelerin.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  KUYRUK ADIMLARI
// ---------------------------------------------------------------------
function elKonum(p)
{
    var g = govdeKonum(p);

    return [g.x + g.r[0] * -0.38 + g.f[0] * 0.3, g.y + 1.15, g.z + g.r[2] * -0.38 + g.f[2] * 0.3];
}
```
