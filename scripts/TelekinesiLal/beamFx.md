# TelekinesiLal.js — beamFx() (satır 513)

[← TelekinesiLal.js](index.md) · [← Master](../../wiki.md)

```javascript
function beamFx(w, owner, tx, ty, tz) {
    var pos = owner.getPosition();
    var sx = pos.x;
    var sy = pos.y + 1.45;
    var sz = pos.z;

    for (var i = 1; i <= 5; i++) {
        var t = i / 6.0;
        fx(w, "portal", sx + (tx - sx) * t, sy + (ty - sy) * t, sz + (tz - sz) * t, 2, 0.02, 0.02, 0.02, 0.025);
    }
}
```
