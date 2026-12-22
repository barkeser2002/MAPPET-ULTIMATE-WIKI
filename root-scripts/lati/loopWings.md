# lati.js — loopWings() (satır 73)

[← lati.js](index.md) · [← Master](../../wiki.md)

```javascript
// =========================================================================
// ANA DÖNGÜ
// =========================================================================
function loopWings(c) {
    var player = c.getSubject();
    if (player === null || !player.isPlayer()) return;
    if (!player.getStates().has("ss_wings_active")) return;

    var world = player.getWorld();
    var pos = player.getPosition();
    var tick = c.getValue("wingTick");
    if (tick === null) tick = 0;

    // Yön vektörleri
    var yaw = player.getYaw();
    var rad = (yaw + 90) * Math.PI / 180.0;
    var cosY = Math.cos(rad);
    var sinY = Math.sin(rad);
    var backX = -cosY;
    var backZ = -sinY;
    var rightX = -sinY;
    var rightZ = cosY;

    // Partikül tipleri
    var pSmoke = mappet.getParticleType("smoke");           // Siyah duman
    var pLSmoke = mappet.getParticleType("largesmoke");     // Büyük siyah duman
    var pRed = mappet.getParticleType("reddust");           // Kırmızı toz
    var pPortal = mappet.getParticleType("portal");         // Mor (pentagram)

    // === KANATLAR (SİYAH + KIRMIZI) ===
    drawColumns(world, pSmoke, pLSmoke, pRed, pos, backX, backZ, rightX, rightZ);

    // === PENTAGRAM (MOR / MAVİMSİ) ===
    drawPentagram(world, pPortal, pRed, pos.x, pos.y, pos.z, tick);

    tick++;
    c.setValue("wingTick", tick);
    c.scheduleScript("loopWings", LOOP_INTERVAL);
}
```
