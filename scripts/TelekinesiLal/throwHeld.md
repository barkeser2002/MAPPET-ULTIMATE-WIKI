# TelekinesiLal.js — throwHeld() (satır 277)

[← TelekinesiLal.js](index.md) · [← Master](../../wiki.md)

```javascript
function throwHeld(c, owner, s) {
    var target = findEntityByUuid(c, s.target);
    if (!target) {
        owner.send("\u00a7e[Kisil] Hedef bulunamadi.");
        s.active = false;
        s.mode = "idle";
        saveState(s);
        return;
    }

    var pos = target.getPosition();
    var dir = owner.getLook();
    var len = Math.sqrt(dir.x * dir.x + dir.y * dir.y + dir.z * dir.z);
    if (len < 0.01) len = 1.0;

    s.mode = "throw";
    s.throwTick = 0;
    s.throwTotal = THROW_TICKS;
    s.startX = pos.x;
    s.startY = pos.y;
    s.startZ = pos.z;
    s.lastX = pos.x;
    s.lastY = pos.y;
    s.lastZ = pos.z;
    s.dirX = dir.x / len;
    s.dirY = Math.max(-0.15, Math.min(0.28, dir.y / len + 0.06));
    s.dirZ = dir.z / len;

    var w = c.getWorld();
    fx(w, "explode", pos.x, pos.y + 1.0, pos.z, 18, 0.32, 0.35, 0.32, 0.08);
    fx(w, "critMagic", pos.x, pos.y + 1.0, pos.z, 28, 0.28, 0.38, 0.28, 0.07);
    w.playSound(SOUND_THROW, pos.x, pos.y + 1.0, pos.z, 1.5, 0.92);

    saveState(s);
    c.scheduleScript("kisilLoop", LOOP_INTERVAL);
}
```
