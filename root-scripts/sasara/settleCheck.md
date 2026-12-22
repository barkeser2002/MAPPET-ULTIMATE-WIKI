# sasara.js — settleCheck() (satır 52)

[← sasara.js](index.md) · [← Master](../../wiki.md)

```javascript
/**
 * Vurulan kisi durdu mu diye kontrol eder; durunca (ya da sure dolunca) patlatir.
 */
function settleCheck(c) {
    var tick = Number(c.getValue("yrkTick")) + SPELL_CONFIG.SETTLE_CHECK_INTERVAL;
    var still = Number(c.getValue("yrkStill"));
    var lastX = Number(c.getValue("yrkLastX"));
    var lastY = Number(c.getValue("yrkLastY"));
    var lastZ = Number(c.getValue("yrkLastZ"));

    var victim = c.getSubject();
    var x = lastX, y = lastY, z = lastZ;

    if (victim !== null && victim !== undefined) {
        try {
            var p = victim.getPosition();
            x = p.x; y = p.y; z = p.z;
        } catch (e) {}
    }

    var dx = x - lastX, dy = y - lastY, dz = z - lastZ;
    var moved = Math.sqrt(dx * dx + dy * dy + dz * dz);

    if (moved < SPELL_CONFIG.SETTLE_MOVE_THRESHOLD) still++;
    else still = 0;

    c.setValue("yrkTick", tick);
    c.setValue("yrkStill", still);
    c.setValue("yrkLastX", x);
    c.setValue("yrkLastY", y);
    c.setValue("yrkLastZ", z);

    var settled = (tick >= SPELL_CONFIG.SETTLE_MIN_TICK && still >= SPELL_CONFIG.SETTLE_STILL_COUNT);

    if (settled || tick >= SPELL_CONFIG.SETTLE_MAX_TICK) {
        patlat(c, victim, x, y, z);
        return;
    }

    c.scheduleScript("settleCheck", SPELL_CONFIG.SETTLE_CHECK_INTERVAL);
}
```
