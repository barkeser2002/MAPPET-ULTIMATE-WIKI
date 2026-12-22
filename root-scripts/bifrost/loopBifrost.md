# bifrost.js — loopBifrost() (satır 47)

[← bifrost.js](index.md) · [← Master](../../wiki.md)

```javascript
// ============================================================================
// ANA DONGU
// ============================================================================
function loopBifrost(c) {
    var player = c.getSubject();
    if (player === null || !player.isPlayer()) return;

    var tick = c.getValue("bifrostTick");
    if (tick === null) tick = 0;

    var world = player.getWorld();
    var pos = player.getPosition();

    if (tick >= SURE_TICK) {
        player.send("\u00A7b\u00A7l[BIFROST] \u00A77Kapand\u0131.");
        zeminParcala(world, pos.x, pos.y, pos.z);
        return; // yeniden zamanlamiyoruz, dongu burada biter
    }

    var pDust = mappet.getParticleType("reddust");   // RGB renkli toz
    var pEnd = mappet.getParticleType("endrod");      // parlak beyaz-sari cizgi
    var pPortal = mappet.getParticleType("portal");   // hafif mor parilti

    drawBifrostColumn(world, pDust, pEnd, pPortal, pos.x, pos.y, pos.z, tick);

    tick++;
    c.setValue("bifrostTick", tick);
    c.scheduleScript("loopBifrost", LOOP_INTERVAL);
}
```
