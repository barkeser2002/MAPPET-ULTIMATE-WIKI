# spatial_interference.js — ensureLoop() (satır 774)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  ANA DÖNGÜ
// ---------------------------------------------------
function ensureLoop(c)
{
    var now = simdi();
    var hb = Number(mappet.get(HB_KEY));

    if (!isNaN(hb) && hb > 0 && now - hb < 3000) return;

    var id = Number(mappet.get(LOOP_KEY));

    if (isNaN(id)) id = 0;

    id++;

    mappet.set(LOOP_KEY, String(id));
    mappet.set(HB_KEY, String(now));
    c.setValue("siid", id);
    c.scheduleScript("siLoop", ADIM_TICK);
}
```
