# gojo_skills.js — cast_blue() (satır 232)

[← gojo_skills.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](cast_blue.md) · [sonraki](cast_blue-3.md)

```javascript
        }

        // Çift mavi orbit
        var ang = t * 0.7;
        for (var s = 0; s < 2; s++) {
            var off = s * Math.PI;
            var r = 1.2;
            var ox = bx + Math.cos(ang + off) * r;
            var oy = by + Math.sin(t * 0.35 + off) * (r * 0.5);
            var oz = bz + Math.sin(ang + off) * r;
            w.displayMorph(blueCoreMorph, 3, ox, oy, oz, ang * 60, 0, 96, null);
            spawnFx(w, "portal", ox, oy, oz, 6, 0.1, 0.1, 0.1, 0.05);
            spawnFx(w, "endRod", ox, oy, oz, 2, 0.05, 0.05, 0.05, 0.02);
        }

        // Çekme + hasar
        var pull = 6.0;
        var entities = w.getEntities(bx, by, bz, pull);
        for (var i = 0; i < entities.size(); i++) {
            var e = entities.get(i);
            if (e.isSame(caster)) continue;
            if (!e.isLivingBase()) continue;

            var ep = e.getPosition();
            var dx = bx - ep.x;
            var dy = by - (ep.y + e.getHeight() * 0.5);
            var dz = bz - ep.z;
            var d  = Math.sqrt(dx * dx + dy * dy + dz * dz);
            if (d < 0.01) continue;

            if (d < 1.4) {
                e.damage(18);
                spawnFx(w, "largeexplode", ep.x, ep.y + 1, ep.z, 1, 0, 0, 0, 0.05);
                w.playSound("minecraft:entity.generic.explode", ep.x, ep.y, ep.z, 1.0, 1.3);
            } else {
                var f = 0.45 * (1 - d / pull);
                e.addMotion((dx / d) * f, (dy / d) * f + 0.05, (dz / d) * f);
                e.setFallDistance(0);
            }

            spawnFx(w, "portal", ep.x, ep.y + e.getHeight() * 0.5, ep.z, 4, 0.15, 0.15, 0.15, 0.05);
        }
```
