# bifrost.js — main() (satır 31)

[← bifrost.js](index.md) · [← Master](../../wiki.md)

```javascript
// ============================================================================
// BASLAT
// ============================================================================
function main(c) {
    var subject = c.getSubject();
    if (subject === null || !subject.isPlayer()) return;

    var player = subject;
    var pos = player.getPosition();

    c.setValue("bifrostTick", 0);
    player.send("\u00A7b\u00A7l[BIFROST] \u00A7fA\u00E7\u0131l\u0131yor...");
    player.playSound("minecraft:entity.enderman.teleport", pos.x, pos.y, pos.z, 0.7, 0.6);
    c.scheduleScript("loopBifrost", LOOP_INTERVAL);
}
```
