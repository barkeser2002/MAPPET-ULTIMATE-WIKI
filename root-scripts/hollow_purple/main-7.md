# hollow_purple.js — main() (satır 9)

[← hollow_purple.js](index.md) · [← Master](../../wiki.md)

Parça 7/13 · [önceki](main-6.md) · [sonraki](main-8.md)

```javascript
        shockwaveRing(ctx, ex, ey, ez, morphPurple,  28.0, 18);
        shockwaveRing(ctx, ex, ey, ez, morphDiamond, 14.0, 10);

        // Devasa partikül
        spawnFx("hugeexplosion", ex, ey, ez,  28, 1.5, 1.5, 1.5, 0.1);
        spawnFx("largeexplode",  ex, ey, ez,  55, 5.0, 5.0, 5.0, 0.0);
        spawnFx("largesmoke",    ex, ey, ez, 500, 7.0, 7.0, 7.0, 0.08);
        spawnFx("dragonbreath",  ex, ey, ez, 450, 7.0, 7.0, 7.0, 0.06);
        spawnFx("endRod",        ex, ey, ez, 280, 3.5, 3.5, 3.5, 0.8);
        spawnFx("flame",         ex, ey, ez, 120, 3.0, 3.0, 3.0, 0.1);

        // Dev krater yıkımı
        destroySphere(ex, ey, ez, CRATER_RADIUS);

        // Patlama anında geniş öldürme
        var ents = world.getEntities(ex, ey, ez, BLAST_AOE);
        for (var i = 0; i < ents.size(); i++) {
            var e = ents.get(i);
            if (e.isSame(player)) continue;
            var eP = e.getPosition();
            var d  = Math.sqrt((ex-eP.x)*(ex-eP.x) + (ey-eP.y)*(ey-eP.y) + (ez-eP.z)*(ez-eP.z));
            if (d <= BLAST_AOE) {
                e.setFallDistance(0);
                e.kill();
            }
        }
    }

    // ---------- Hedef çekme ----------
    var target    = c.getObject();
    var hasTarget = (target && target.isLivingBase && target.isLivingBase() && !target.isSame(player));
    if (hasTarget) {
        target.setPosition(pPos.x + lookX * 6, pPos.y + eyeH + lookY * 6 - 0.5, pPos.z + lookZ * 6);
        try {
            var slow = mappet.getPotion("slowness");
            var weak = mappet.getPotion("weakness");
            if (slow) target.applyPotion(slow, 80, 10, false);
```
