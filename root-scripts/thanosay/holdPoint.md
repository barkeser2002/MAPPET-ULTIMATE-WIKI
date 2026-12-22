# thanosay.js — holdPoint() (satır 200)

[← thanosay.js](index.md) · [← Master](../../wiki.md)

```javascript
// elin ustundeki tutma noktasi
function holdPoint(pl, cf)
{
    var p = pl.getPosition();
    var d = dirOf(pl);

    return {x: p.x + d.x * cf.tutmaIleri, y: p.y + cf.tutmaYuk, z: p.z + d.z * cf.tutmaIleri};
}
```
