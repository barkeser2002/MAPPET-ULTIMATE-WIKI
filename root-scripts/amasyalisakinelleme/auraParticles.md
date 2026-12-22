# amasyalisakinelleme.js — auraParticles() (satır 1179)

[← amasyalisakinelleme.js](index.md) · [← Master](../../wiki.md)

```javascript
function auraParticles(e) {
    var pos = e.getPosition();
    var h = e.getHeight();
    var w = e.getWorld();

    for (var i = 0; i < 3; i++) {
        var a = Math.random() * Math.PI * 2;
        dust(w, pos.x + Math.cos(a) * 0.55, pos.y + Math.random() * h, pos.z + Math.sin(a) * 0.55);
    }
}
```
