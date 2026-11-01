# KlonlanmaLal.js — isOwnerMoving() (satır 521)

[← KlonlanmaLal.js](index.md) · [← Master](../../wiki.md)

```javascript
function isOwnerMoving(owner) {
    try {
        var m = owner.getMotion();
        var dx = Number(m.x);
        var dy = Number(m.y);
        var dz = Number(m.z);

        return (dx * dx + dy * dy + dz * dz) > 0.0009 || owner.isSprinting();
    } catch (e) {
        return true;
    }
}
```
