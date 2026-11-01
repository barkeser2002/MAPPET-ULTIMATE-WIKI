# bariskeser_skills.js — ringDust() (satır 2139)

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

```javascript
function ringDust(w, cx, cy, cz, R, rgb, pts) {
    if (!pts) pts = 16;
    var t = mappet.getParticleType("reddust");
    if (!t) return;
    var r = rgb[0] <= 0 ? 0.001 : rgb[0];
    for (var i = 0; i < pts; i++) {
        var a = (i / pts) * Math.PI * 2;
        w.spawnParticles(t, true, cx + Math.cos(a) * R, cy, cz + Math.sin(a) * R, 0, r, rgb[1], rgb[2], 1);
    }
}
```
