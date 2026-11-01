# ezoic_fly.js — main() (satır 115)

[← ezoic_fly.js](index.md) · [← Master](../../wiki.md)

Parça 6/9 · [önceki](main-5.md) · [sonraki](main-7.md)

```javascript
                var e = ents.get(ei);
                if (e.isSame(pp)) continue;
                if (!e.isLivingBase()) continue;

                var epos = e.getPosition();
                var dx = epos.x - cx;
                var dz = epos.z - cz;
                var dist = Math.sqrt(dx * dx + dz * dz);

                if (dist < 0.1) {
                    dx = Math.random() - 0.5;
                    dz = Math.random() - 0.5;
                    dist = Math.sqrt(dx * dx + dz * dz);
                }

                if (dist > 0.01) {
                    var force = PUSH_FORCE * (1 - dist / PUSH_RADIUS);
                    e.addMotion(
                        (dx / dist) * force,
                        0.5 + (force * 0.3),
                        (dz / dist) * force
                    );
                    e.setFallDistance(0);
                    spawnFx(ww, "cloud", epos.x, epos.y + 0.5, epos.z, 3, 0.2, 0.2, 0.2, 0.05);

                    if (LANDING_DAMAGE > 0) {
                        e.damage(LANDING_DAMAGE);
                    }
                }
            }

            // === BLOK YIKIMI — krater oluştur, 3 sn sonra geri gelir ===
            destroyCrater(ctx, cx, cy, cz, CRATER_RADIUS);

            // Tick 2: Toz halkası (küçük)
            ctx.scheduleScript(2, function(c2) {
                var w2 = c2.getWorld();
                for (var ri = 0; ri < 10; ri++) {
                    var ra = (ri / 10) * Math.PI * 2;
                    var rx = cx + Math.cos(ra) * 1.5;
                    var rz = cz + Math.sin(ra) * 1.5;
```
