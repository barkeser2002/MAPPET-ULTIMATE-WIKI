# TelekinesiLal.js — tickThrow() (satır 314)

[← TelekinesiLal.js](index.md) · [← Master](../../wiki.md)

```javascript
function tickThrow(c, w, owner, target, s) {
    s.throwTick++;

    var t = s.throwTick / s.throwTotal;
    if (t > 1) t = 1;

    var ease = 1 - Math.pow(1 - t, 1.55);
    var x = s.startX + s.dirX * THROW_DISTANCE * ease;
    var y = s.startY + s.dirY * THROW_DISTANCE * ease + Math.sin(t * Math.PI) * 1.1;
    var z = s.startZ + s.dirZ * THROW_DISTANCE * ease;

    breakThrowPath(w, s, s.lastX, s.lastY, s.lastZ, x, y, z);
    s.lastX = x;
    s.lastY = y;
    s.lastZ = z;
    target.setPosition(x, y, z);
    lockHard(target, x, y, z);
    noMotion(target);

    fx(w, "smokeLarge", x, y + 0.8, z, 7, 0.18, 0.25, 0.18, 0.03);
    fx(w, "critMagic", x, y + 0.9, z, 8, 0.16, 0.20, 0.16, 0.035);

    if (s.throwTick % 3 === 0) {
        w.playSound(SOUND_BREAK, x, y + 0.8, z, 0.45, 0.7 + Math.random() * 0.35);
    }

    if (s.throwTick >= s.throwTotal) {
        unlockHard(target);
        try {
            target.setMotion(s.dirX * 1.35, Math.max(0.22, s.dirY * 0.9), s.dirZ * 1.35);
        } catch (e) {}

        s.active = false;
        s.mode = "idle";
        s.target = "";
        w.playSound(SOUND_RELEASE, x, y + 1.0, z, 1.0, 0.65);
        fx(w, "portal", x, y + 1.0, z, 28, 0.30, 0.42, 0.30, 0.08);
    }
}
```
