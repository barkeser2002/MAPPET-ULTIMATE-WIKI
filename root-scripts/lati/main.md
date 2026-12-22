# lati.js — main() (satır 49)

[← lati.js](index.md) · [← Master](../../wiki.md)

```javascript
// =========================================================================
// TOGGLE AÇ / KAPA
// =========================================================================
function main(c) {
    var subject = c.getSubject();
    if (subject === null || !subject.isPlayer()) return;

    var player = subject;
    var states = player.getStates();
    var pos = player.getPosition();

    if (states.has("ss_wings_active")) {
        states.reset("ss_wings_active");
        player.send("\u00A7c\u00A7l[KANAT] \u00A77Kapat\u0131ld\u0131.");
        player.playSound("minecraft:ui.button.click", pos.x, pos.y, pos.z, 1.0, 0.8);
    } else {
        states.setNumber("ss_wings_active", 1);
        c.setValue("wingTick", 0);
        player.send("\u00A7a\u00A7l[KANAT] \u00A7eA\u00E7\u0131ld\u0131!");
        player.playSound("minecraft:entity.player.levelup", pos.x, pos.y, pos.z, 0.5, 1.5);
        c.scheduleScript("loopWings", LOOP_INTERVAL);
    }
}
```
