# gojo_purple.js — main() (satır 9)

[← gojo_purple.js](index.md) · [← Master](../../wiki.md)

Parça 6/14 · [önceki](main-5.md) · [sonraki](main-7.md)

```javascript
            world.displayMorph(blueMorph, 3, x1, y1, z1, angle * 60, 0, 96, null);
            spawnFx("portal", x1, y1, z1, 6, 0.1, 0.1, 0.1, 0.02);
            spawnFx("endRod", x1, y1, z1, 3, 0.05, 0.05, 0.05, 0.01);
        }

        // === ÇİFT KIRMIZI SARMAL (zıt fazda) ===
        for (var sb = 0; sb < 2; sb++) {
            var off2 = sb * Math.PI + Math.PI / 2;
            var x2 = bx + Math.cos(angle + off2) * radius;
            var y2 = by - Math.sin(t * 0.3 + off2) * (radius * 0.4);
            var z2 = bz + Math.sin(angle + off2) * radius;
            world.displayMorph(redMorph, 3, x2, y2, z2, angle * 60, 0, 96, null);
            spawnFx("reddust", x2, y2, z2, 10, 0.1, 0.1, 0.1, 0.0);
            spawnFx("flame",   x2, y2, z2, 3, 0.05, 0.05, 0.05, 0.01);
        }

        // === GRAVITY WELL (dış halka gitgide daralır - emilme hissi) ===
        var gRadius = 5.0 * (1 - progress * 0.6);
        for (var g = 0; g < 8; g++) {
            var ga  = (g / 8) * Math.PI * 2 + t * 0.25;
            var gca = Math.cos(ga), gsa = Math.sin(ga);
            var gx = bx + (rightX * gca + upX * gsa) * gRadius;
            var gy = by + (upY * gsa) * gRadius;
            var gz = bz + (rightZ * gca + upZ * gsa) * gRadius;
            spawnFx("endRod",           gx, gy, gz, 2, 0, 0, 0, 0);
            spawnFx("enchantmenttable", gx, gy, gz, 3, 0, 0, 0, 0.5);
        }

        // === MERKEZ AURA (yarıdan sonra) ===
        if (t > chargeDuration * 0.4) {
            spawnFx("dragonbreath", bx, by, bz, 20, 0.3, 0.3, 0.3, 0.02);
            spawnFx("witchMagic",   bx, by, bz, 12, 0.4, 0.4, 0.4, 0.05);
        }
```
