# uzaytasi.js — yonVek() (satır 330)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  GEOMETRİ
// ---------------------------------------------------------------------
function yonVek(yaw)
{
    var r = yaw * Math.PI / 180;

    return { fx: -Math.sin(r), fz: Math.cos(r), rx: Math.cos(r), rz: Math.sin(r) };
}
```
