# sez.js — kameraKoy() (satır 202)

[← sez.js](index.md) · [← Master](../../wiki.md)

```javascript
function kameraKoy(c, p, k, aniIsinla) {
    var ad = pName(p), cur = pozAl(p);
    var dx = k.x - cur.x, dy = k.y - cur.y, dz = k.z - cur.z;
    var mesafe = Math.sqrt(dx * dx + dy * dy + dz * dz);
    if (aniIsinla || mesafe > 6.0) {
        var moved = false;
        try { p.setPosition(k.x, k.y, k.z); moved = true; } catch (e) {}
        try { if (typeof p.setVelocity === "function") p.setVelocity(0, 0, 0); } catch (ev0) {}
        if (!moved && ad) runCmd(c, "tp " + ad + " " + k.x.toFixed(2) + " " + k.y.toFixed(2) + " " + k.z.toFixed(2) + " " + k.yaw.toFixed(1) + " " + k.pitch.toFixed(1));
    } else {
        try { if (typeof p.setVelocity === "function") p.setVelocity(dx * 0.65, dy * 0.65, dz * 0.65); } catch (ev) {}
        try { p.setPosition(lerp(cur.x, k.x, 0.45), lerp(cur.y, k.y, 0.45), lerp(cur.z, k.z, 0.45)); } catch (ep) {}
    }
    var ny = aciLerp(yawAl(p), k.yaw, 0.42), np = lerp(pitchAl(p), k.pitch, 0.42);
    try { p.setRotations(np, ny, ny); } catch (e2) { try { p.setRotation(ny, np); } catch (e3) {} }
}
```
