# amasyalisakinelleme.js — yeLoop() (satır 538)

[← amasyalisakinelleme.js](index.md) · [← Master](../../wiki.md)

```javascript
function yeLoop(c) {
    // Eski/çift döngüyü bitir
    if (Number(c.getValue("yeid")) !== Number(mappet.get(LOOP_KEY))) {
        return;
    }

    var next = 20;

    try {
        var now = new Date().getTime();
        mappet.set(HB_KEY, String(now));

        var server = c.getServer();
        var players = server.getAllPlayers();
        var owners = getOwners(c);
        var active = {};
        var anyActive = false;

        for (var i = 0; i < players.size(); i++) {
            var pl = players.get(i);

            if (pl !== null && pl !== undefined && isOn(pl)) {
                active[pl.getName()] = pl;

                if (owners.indexOf(pl.getName()) < 0) {
                    owners.push(pl.getName());
                }
            }
        }

        var keep = [];

        for (var j = 0; j < owners.length; j++) {
            var name = owners[j];

            if (active[name] !== undefined && active[name].getHp() > 0) {
                keep.push(name);
                anyActive = true;

                try {
                    processOwner(c, active[name], now);
                } catch (perr) {
                    debugError(perr);
                }
            } else {
                // Sahibi çıktı / öldü / gücü kapattı -> hedefleri çöz
                releaseAll(c, name, false);
            }
        }

        setOwners(c, keep);

        if (due("ye_tm_heal", 1000, now)) {
            selfHeal(c, players, keep);
        }

        next = anyActive ? CFG.TICK_INTERVAL : 20;
    } catch (err) {
        debugError(err);
        next = 20;
    }

    try {
        c.scheduleScript("yeLoop", next);
    } catch (e2) {
    }
}
```
