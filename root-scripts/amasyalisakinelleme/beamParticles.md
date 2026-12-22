# amasyalisakinelleme.js — beamParticles() (satır 1190)

[← amasyalisakinelleme.js](index.md) · [← Master](../../wiki.md)

```javascript
function beamParticles(p, e) {
    var pos = p.getPosition();
    var ep = e.getPosition();
    var ey = pos.y + p.getEyeHeight();
    var ty = ep.y + e.getHeight() * 0.6;
    var w = p.getWorld();

    for (var k = 1; k <= 5; k++) {
        var f = k / 6;
        dust(w, pos.x + (ep.x - pos.x) * f, ey + (ty - ey) * f, pos.z + (ep.z - pos.z) * f);
    }
}
```
