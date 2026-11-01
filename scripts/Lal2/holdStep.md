# Lal2.js — holdStep() (satır 338)

[← Lal2.js](index.md) · [← Master](../../wiki.md)

```javascript
function holdStep(c) {
    if (String(mappet.get(STATE_KEY)) !== "1") return;
    if (String(mappet.get(PHASE_KEY)) !== "holding") return;

    var world = c.getWorld();
    var cx = Number(c.getValue("kapla_cx"));
    var cy = Number(c.getValue("kapla_cy"));
    var cz = Number(c.getValue("kapla_cz"));
    var holdTicks = Number(c.getValue("kapla_hold_ticks"));
    if (!isFinite(holdTicks)) holdTicks = 0;

    if (String(mappet.get(PULL_KEY)) === "1" || holdTicks >= HOLD_TICKS) {
        c.setValue("kapla_restore_step", SPREAD_TICKS);
        beginRestore(c, world, cx, cy, cz, String(mappet.get(PULL_KEY)) === "1");
        return;
    }

    c.setValue("kapla_hold_ticks", holdTicks + HOLD_CHECK_INTERVAL);
    c.scheduleScript("holdStep", HOLD_CHECK_INTERVAL);
}
```
