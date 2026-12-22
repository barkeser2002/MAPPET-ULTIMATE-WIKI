# sasara.js — main() (satır 35)

[← sasara.js](index.md) · [← Master](../../wiki.md)

```javascript
/**
 * Giris: trigger tetiklenince cagrilir. Vurulan kisinin durmasini beklemeye baslar.
 */
function main(c) {
    var victim = c.getSubject();
    if (victim === null || victim === undefined) return;

    var p = victim.getPosition();
    c.setValue("yrkTick", 0);
    c.setValue("yrkStill", 0);
    c.setValue("yrkLastX", p.x);
    c.setValue("yrkLastY", p.y);
    c.setValue("yrkLastZ", p.z);

    c.scheduleScript("settleCheck", SPELL_CONFIG.SETTLE_CHECK_INTERVAL);
}
```
