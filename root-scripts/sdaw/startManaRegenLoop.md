# sdaw.js — startManaRegenLoop() (satır 318)

[← sdaw.js](index.md) · [← Master](../../wiki.md)

```javascript
function startManaRegenLoop(c) {
    var p = c.getSubject();
    if (p === null || p === undefined) {
        return;
    }

    var playerName = p.getName();
    stopManaRegenLoop(playerName);

    try {
        var TimerClass = Java.type("java.util.Timer");
        var TimerTaskClass = Java.type("java.util.TimerTask");

        var timer = new TimerClass("SkillMenuManaRegen-" + playerName, true);
        MANA_LOOPS[playerName] = { timer: timer };

        var task = new TimerTaskClass({
            run: function () {
                tickManaRegen(c, playerName);
            }
        });

        timer.scheduleAtFixedRate(task, CFG.MANA_REGEN_INTERVAL_MS, CFG.MANA_REGEN_INTERVAL_MS);
    } catch (ex) {
        stopManaRegenLoop(playerName);
    }
}
```
