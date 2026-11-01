# gojo_skills.js — cast_purple() (satır 463)

[← gojo_skills.js](index.md) · [← Master](../../wiki.md)

Parça 7/14 · [önceki](cast_purple-6.md) · [sonraki](cast_purple-8.md)

```javascript
        world.playSound("projectjjk:explode",                 ex, ey, ez, 5.0, 1.0);

        // Devasa görsel
        drawSphere(ex, ey, ez, 9.0, morphGlow, 6, 0, 0, 0);
        blastDebris(ctx, ex, ey, ez, 110, 2.4, 24);
        shockwaveRing(ctx, ex, ey, ez, morphRing,    20.0, 14);
        shockwaveRing(ctx, ex, ey, ez, morphPurpur,  28.0, 18);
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

    // ---------- Hedef çekme (entity'ye cast edilirse) ----------
    var target    = c.getObject();
    var hasTarget = (target && target.isLivingBase && target.isLivingBase() && !target.isSame(player));
```
