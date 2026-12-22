# amasyalisakinelleme.js — ensureLoop() (satır 517)

[← amasyalisakinelleme.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  ANA DÖNGÜ
// ---------------------------------------------------------------------
function ensureLoop(c) {
    var now = new Date().getTime();
    var hb = Number(mappet.get(HB_KEY));

    if (!isNaN(hb) && hb > 0 && now - hb < 3000) {
        return; // zaten çalışıyor
    }

    var id = Number(mappet.get(LOOP_KEY));

    if (isNaN(id)) {
        id = 0;
    }
    id++;

    mappet.set(LOOP_KEY, String(id));
    mappet.set(HB_KEY, String(now));
    c.setValue("yeid", id);
    c.scheduleScript("yeLoop", CFG.TICK_INTERVAL);
}
```
