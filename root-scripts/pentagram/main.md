# pentagram.js — main() (satır 28)

[← pentagram.js](index.md) · [← Master](../../wiki.md)

```javascript
// ============================================================================
// BASLAT (artik ac/kapa degil, otomatik 10 saniye)
// ============================================================================
function main(c) {
    var subject = c.getSubject();
    if (subject === null || !subject.isPlayer()) return;

    var player = subject;
    var pos = player.getPosition();

    c.setValue("pentaTick", 0);
    player.send("\u00A7a\u00A7l[PENTAGRAM] \u00A7eA\u00E7\u0131ld\u0131! (10 saniye s\u00FCrecek)");
    player.playSound("minecraft:entity.player.levelup", pos.x, pos.y, pos.z, 0.5, 1.5);
    c.scheduleScript("loopPenta", LOOP_INTERVAL);
}
```
