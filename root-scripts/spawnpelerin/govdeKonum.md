# spawnpelerin.js — govdeKonum() (satır 677)

[← spawnpelerin.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  KOSTUM GORSELI
// ---------------------------------------------------------------------
function govdeKonum(p)
{
    var pos = p.getPosition();
    var yaw = Number(p.getRotations().y) * Math.PI / 180;

    return {
        x: pos.x, y: pos.y, z: pos.z,
        f: [-Math.sin(yaw), 0, Math.cos(yaw)],
        r: [-Math.cos(yaw), 0, -Math.sin(yaw)]
    };
}
```
