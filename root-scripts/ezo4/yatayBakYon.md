# ezo4.js — yatayBakYon() (satır 123)

[← ezo4.js](index.md) · [← Master](../../wiki.md)

```javascript
function yatayBakYon(h) {
    try {
        var look = h.getLook();
        var lx = Number(look.x), lz = Number(look.z);
        var len = Math.sqrt(lx * lx + lz * lz);
        if (len > 0.001) return { x: lx / len, z: lz / len };
    } catch (e) {}
    var yaw = 0;
    try { yaw = Number(h.getYaw()) * Math.PI / 180; } catch (e2) {}
    return { x: -Math.sin(yaw), z: Math.cos(yaw) };
}
```
