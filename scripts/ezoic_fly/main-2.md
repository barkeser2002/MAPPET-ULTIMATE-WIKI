# ezoic_fly.js — main() (satır 115)

[← ezoic_fly.js](index.md) · [← Master](../../wiki.md)

Parça 2/9 · [önceki](main.md) · [sonraki](main-3.md)

```javascript
    w.playSound("minecraft:entity.enderdragon.flap",    pos.x, pos.y, pos.z, 2.0, 1.2);

    p.sendTitleDurations(0, 40, 10);
    p.sendTitle("§b§l✦ UÇUŞ AKTİF ✦");
    p.sendSubtitle("§7Süper Kahraman Modu");

    // Açılış partikül patlaması
    for (var i = 0; i < 40; i++) {
        var angle = Math.random() * Math.PI * 2;
        var r = Math.random() * 2.5;
        var h = Math.random() * 3.0;
        spawnFx(w, "endRod",    pos.x + Math.cos(angle)*r, pos.y + h, pos.z + Math.sin(angle)*r, 1, 0, 0, 0, 0);
        spawnFx(w, "fireworksSpark", pos.x + Math.cos(angle)*r, pos.y + h, pos.z + Math.sin(angle)*r, 1, 0, 0, 0, 0.05);
    }

    // Ana izleme döngüsünü başlat
    var t = 0;
    var lastState = 0;       // 0 = yerde, 1 = hover, 2 = fast fly
    var hoverCmdSent = false;
    var fastCmdSent  = false;
    var prevX = pos.x, prevY = pos.y, prevZ = pos.z; // Pozisyon takibi

    function flyLoop(ctx) {
        var pp = ctx.getPlayer();
        if (!pp) return;

        var s2 = pp.getStates();

        // Script kapatıldıysa dur
        if (s2.getNumber("ezoic_fly_active") !== 1) {
            return;
        }

        var ww = ctx.getWorld();
        var ppos = pp.getPosition();
        var flying = pp.isFlying();
        var onGround = pp.isOnGround();

        var cx = ppos.x;
        var cy = ppos.y;
        var cz = ppos.z;

        // Hız hesaplama — pozisyon farkı ile (getMotion creative uçuşta güvenilmez)
        var dx = cx - prevX;
        var dy = cy - prevY;
        var dz = cz - prevZ;
        var totalSpeed = Math.sqrt(dx * dx + dy * dy + dz * dz);
        prevX = cx; prevY = cy; prevZ = cz;
```
