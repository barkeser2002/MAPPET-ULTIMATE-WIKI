# TelekinesiLal.js — holdPoint() (satır 495)

[← TelekinesiLal.js](index.md) · [← Master](../../wiki.md)

```javascript
function holdPoint(owner, tick) {
    var pos = owner.getPosition();
    var look = owner.getLook();
    var len = Math.sqrt(look.x * look.x + look.y * look.y + look.z * look.z);
    if (len < 0.01) len = 1.0;

    var lx = look.x / len;
    var ly = look.y / len;
    var lz = look.z / len;
    var sway = Math.sin(tick * 0.12) * HOLD_SIDE_SWAY;

    return {
        x: pos.x + lx * HOLD_DISTANCE + (-lz) * sway,
        y: pos.y + HOLD_HEIGHT + ly * 2.1 + Math.sin(tick * 0.09) * 0.10,
        z: pos.z + lz * HOLD_DISTANCE + lx * sway
    };
}
```
