# uzaytasi.js — konumAl() (satır 447)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//   KONUM DEFTERİ + GEÇMİŞ
// =====================================================================
function konumAl(p)
{
    var pos = p.getPosition();

    return { x: Number(pos.x), y: Number(pos.y), z: Number(pos.z), d: Number(p.getDimension()), yaw: Number(p.getYaw()), pitch: Number(p.getPitch()) };
}
```
