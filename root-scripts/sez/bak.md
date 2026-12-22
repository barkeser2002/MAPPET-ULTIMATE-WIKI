# sez.js — bak() (satır 196)

[← sez.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  KAMERA SİSTEMİ
// =====================================================================
function bak(x, y, z, tx, ty, tz) {
    var dx = tx - x, dy = ty - y, dz = tz - z, hd = Math.sqrt(dx * dx + dz * dz);
    return { yaw: Math.atan2(-dx, dz) * 180 / Math.PI, pitch: -Math.atan2(dy, Math.max(hd, 0.0001)) * 180 / Math.PI };
}
```
