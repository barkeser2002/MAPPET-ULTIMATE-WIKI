# gojo_skills.js — cast_red() (satır 338)

[← gojo_skills.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](cast_red-2.md)

```javascript
            if (hitMap[eid]) continue;

            var ep = e.getPosition();
            var dx = ep.x - x;
            var dy = (ep.y + e.getHeight() * 0.5) - y;
            var dz = ep.z - z;
            var d  = Math.sqrt(dx * dx + dy * dy + dz * dz);
            if (d < 0.01) continue;

            if (d <= coreR) {
                e.damage(40);
                hitMap[eid] = true;
            } else {
                e.damage(15);
                hitMap[eid] = true;
            }

            // Geri savur — ana itki ışın doğrultusu + radyal bileşen
            var pushF = 2.2;
            e.addMotion(
                look.x * pushF + (dx / d) * 0.6,
                look.y * pushF + (dy / d) * 0.4 + 0.35,
                look.z * pushF + (dz / d) * 0.6
            );
            e.setFallDistance(0);
            spawnFx(w, "largeexplode", ep.x, ep.y + 1, ep.z, 1, 0, 0, 0, 0.05);
            w.playSound("minecraft:entity.generic.explode", ep.x, ep.y, ep.z, 1.0, 0.9);
        }

        if (rt % 2 === 0) {
            w.playSound("minecraft:entity.blaze.burn", x, y, z, 0.9, 0.7);
        }

        rt++;
        ctx.scheduleScript(1, loop);
    }
    c.scheduleScript(1, loop);
}
```
