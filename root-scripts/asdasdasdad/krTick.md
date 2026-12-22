# asdasdasdad.js — krTick() (satır 536)

[← asdasdasdad.js](index.md) · [← Master](../../wiki.md)

```javascript
function krTick(c) {
    try {
        var l = isler(c), y = [], n = simdi();
        for (var i = 0; i < l.length; i++) {
            var j = l[i];

            if (j.bit <= n) {
                if (j.uid) karaEntityTemizleJob(c, j.uid);
                continue;
            }

            var h = c.getServer().getPlayer(j.h);
            if (h === null || h === undefined) {
                if (j.uid) karaEntityTemizleJob(c, j.uid);
                continue;
            }

            isYurut(c, h, j, n);
            j.i++;
            y.push(j);
        }
        islerYaz(c, y);
        if (y.length > 0) { SS(c).setNumber("kr_tick_t", simdi()); c.scheduleScript("krTick", AYAR.tickGecikme); }
        else SS(c).setNumber("kr_tick_t", 0);
    } catch (err) { SS(c).setNumber("kr_tick_t", 0); hataGoster(c, "tick", err); }
}
```
