# ezoic_radyasyon.js — beginCharge() (satır 154)

[← ezoic_radyasyon.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](beginCharge-2.md)

```javascript
function beginCharge(c, onComplete) {
    var p = c.getPlayer();
    if (!p) return;
    var w = c.getWorld();
    var pos = p.getPosition();

    w.playSound("minecraft:block.beacon.activate", pos.x, pos.y, pos.z, 2.0, 0.5);
    w.playSound("minecraft:entity.elder_guardian.curse", pos.x, pos.y, pos.z, 1.5, 0.7);
    p.sendTitleDurations(0, CHARGE_TICKS, 5);
    p.sendTitle("§a§l☢ §2RADYASYON §a§l☢");

    var coreMorph = mappet.createMorph('{Name:"block",Block:"minecraft:beacon"}');
    var ringMorph = mappet.createMorph('{Name:"block",Block:"minecraft:slime"}');

    var t = 0;
    function loop(ctx) {
        var player = ctx.getPlayer();
        if (!player) return;
        var world = ctx.getWorld();
        var pp = player.getPosition();
        var cx = pp.x, cy = pp.y + 1, cz = pp.z;
        var prog = t / CHARGE_TICKS;

        // 6-strand sarmal — gitgide merkeze çöker
        for (var s = 0; s < 6; s++) {
            var off = (s / 6) * Math.PI * 2;
            var rad = 3.5 * (1 - prog * 0.65);
            var a = t * 0.35 + off;
            var x = cx + Math.cos(a) * rad;
            var y = cy + Math.sin(t * 0.15 + off) * 1.4;
            var z = cz + Math.sin(a) * rad;
            spawnFx(world, "happyVillager", x, y, z, 2, 0.05, 0.05, 0.05, 0.01);
            spawnFx(world, "slime",         x, y, z, 1, 0.0,  0.0,  0.0,  0.0);
        }

        // Yerden yukarı yükselen radyoaktif ışıklar
        for (var u = 0; u < 4; u++) {
            var ua = Math.random() * Math.PI * 2;
            var ur = Math.random() * 2.8;
            var ux = cx + Math.cos(ua) * ur;
```
