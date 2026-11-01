# ezoic_fly.js — main() (satır 115)

[← ezoic_fly.js](index.md) · [← Master](../../wiki.md)

Parça 7/9 · [önceki](main-6.md) · [sonraki](main-8.md)

```javascript
                    spawnFx(w2, "cloud",          rx, cy + 0.15, rz, 2, 0.05, 0.02, 0.05, 0.02);
                    spawnFx(w2, "fireworksSpark",  rx, cy + 0.1,  rz, 1, 0, 0, 0, 0.03);
                }
                w2.playSound("minecraft:entity.blaze.shoot", cx, cy, cz, 0.6, 1.7);
            });

            // Tick 4: Orta halka + enerji sütunu
            ctx.scheduleScript(4, function(c2) {
                var w2 = c2.getWorld();
                for (var ri = 0; ri < 12; ri++) {
                    var ra = (ri / 12) * Math.PI * 2;
                    var rx = cx + Math.cos(ra) * 2.5;
                    var rz = cz + Math.sin(ra) * 2.5;
                    spawnFx(w2, "cloud",          rx, cy + 0.15, rz, 2, 0.05, 0.02, 0.05, 0.01);
                    spawnFx(w2, "fireworksSpark",  rx, cy + 0.1,  rz, 1, 0, 0, 0, 0.02);
                }
                // Dikey enerji sütunu
                for (var beam = 0; beam < 5; beam++) {
                    spawnFx(w2, "endRod", cx, cy + beam * 0.6, cz, 3, 0.2, 0.05, 0.2, 0.02);
                }
                w2.playSound("minecraft:entity.blaze.shoot", cx, cy, cz, 0.5, 1.5);
            });

            // Tick 6: Dış halka + alev
            ctx.scheduleScript(6, function(c2) {
                var w2 = c2.getWorld();
                for (var ri = 0; ri < 14; ri++) {
                    var ra = (ri / 14) * Math.PI * 2;
                    var rx = cx + Math.cos(ra) * 3.5;
                    var rz = cz + Math.sin(ra) * 3.5;
                    spawnFx(w2, "cloud",     rx, cy + 0.1, rz, 1, 0.05, 0.02, 0.05, 0.01);
```
