# sez.js — kare() (satır 231)

[← sez.js](index.md) · [← Master](../../wiki.md)

```javascript
function kare(sh, k) {
    var e = easeIO(k) * 0.65 + k * 0.35, x, y, z, yaw, pitch, la;
    if (sh.tip === "orbit") {
        var a = sh.a0 + sh.da * e;
        x = sh.cx + Math.cos(a) * sh.r; z = sh.cz + Math.sin(a) * sh.r; y = sh.cy + sh.h;
        la = bak(x, y, z, sh.cx, sh.cy, sh.cz); yaw = la.yaw; pitch = la.pitch;
    } else if (sh.tip === "pan") {
        x = sh.a[0]; y = sh.a[1]; z = sh.a[2]; yaw = sh.yaw0 + sh.dyaw * e; pitch = sh.pitch;
    } else {
        x = lerp(sh.a[0], sh.b[0], e); y = lerp(sh.a[1], sh.b[1], e); z = lerp(sh.a[2], sh.b[2], e);
        if (sh.hedef) { la = bak(x, y, z, sh.hedef[0], sh.hedef[1], sh.hedef[2]); yaw = la.yaw; pitch = la.pitch; }
        else {
            var dx = sh.b[0] - sh.a[0], dz = sh.b[2] - sh.a[2], dy = sh.b[1] - sh.a[1];
            yaw = Math.atan2(-dx, dz) * 180 / Math.PI;
            pitch = (sh.pitch !== undefined) ? sh.pitch : -Math.atan2(dy, Math.max(Math.sqrt(dx * dx + dz * dz), 0.001)) * 180 / Math.PI;
        }
    }
    return { x: x, y: y, z: z, yaw: yaw, pitch: sinirla(pitch, -90, 90) };
}
```
