# ezo_kiskac.js — omuzPoz() (satır 423)

[← ezo_kiskac.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  EL / OMUZ KONUMU
// =====================================================================
function omuzPoz(pl) {
    var pp = pl.getPosition(), yaw = Number(pl.getYaw()) * Math.PI / 180;
    var fx0 = -Math.sin(yaw), fz0 = Math.cos(yaw), rx = -fz0, rz = fx0;
    return { x: pp.x + rx * 0.38, y: pp.y + 1.38, z: pp.z + rz * 0.38, fx: fx0, fz: fz0 };
}
```
