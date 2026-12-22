# asdasdasdad.js — yakinMi() (satır 75)

[← asdasdasdad.js](index.md) · [← Master](../../wiki.md)

```javascript
function yakinMi(a, b, r) {
    try {
        var pa = a.getPosition(), pb = b.getPosition();
        var dx = pa.x - pb.x, dy = pa.y - pb.y, dz = pa.z - pb.z;
        if (Math.sqrt(dx * dx + dy * dy + dz * dz) > r) return false;
        try { var wa = a.getWorld(), wb = b.getWorld(); if (wa !== null && wb !== null && wa !== wb) return false; } catch (e) {}
        return true;
    } catch (e) { return false; }
}
```
