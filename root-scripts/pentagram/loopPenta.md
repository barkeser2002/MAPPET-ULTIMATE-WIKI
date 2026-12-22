# pentagram.js — loopPenta() (satır 44)

[← pentagram.js](index.md) · [← Master](../../wiki.md)

```javascript
// ============================================================================
// ANA DONGU
// ============================================================================
function loopPenta(c) {
    var player = c.getSubject();
    if (player === null || !player.isPlayer()) return;

    var tick = c.getValue("pentaTick");
    if (tick === null) tick = 0;

    if (tick >= SURE_TICK) {
        player.send("\u00A7c\u00A7l[PENTAGRAM] \u00A77Kapand\u0131.");
        return; // yeniden zamanlamiyoruz, dongu burada biter
    }

    var world = player.getWorld();
    var pos = player.getPosition();

    var pPortal = mappet.getParticleType("portal");     // Mor/mavi
    var pRed = mappet.getParticleType("reddust");        // Renk ayarlanabilir toz

    drawPentagram(world, pPortal, pRed, pos.x, pos.y, pos.z, tick);

    tick++;
    c.setValue("pentaTick", tick);
    c.scheduleScript("loopPenta", LOOP_INTERVAL);
}
```
