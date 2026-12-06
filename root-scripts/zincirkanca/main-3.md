# zincirkanca.js — main() (satır 7)

[← zincirkanca.js](index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](main-2.md) · [sonraki](main-4.md)

```javascript
            if (distance > HOOK_RANGE + 1) {
                finish(caster, "§7Hedef menzilden çıktı.");
                return;
            }

            if (flat <= 1.8 && Math.abs(dy) <= 0.95) {
                applyHookMotion(pulled, 0, Math.max(-0.12, pulled.getMotion().y), 0);
                pulled.setFallDistance(0);
                scene.playSound("minecraft:entity.item.pickup", b.x, b.y, b.z, 0.8, 1.2);
                finish(caster, "§aOyuncu yanına çekildi.");
                return;
            }

            var from = hookPoint(caster);
            var to = hookPoint(pulled);
            var blocked = chainBlocked(scene, from, to);
            var lift = dy > 1.1 && (blocked || flat < 2.4);
            var liftPoint = {x: to.x, y: to.y + 0.85, z: to.z};

            if ((blocked && !lift) || (lift && chainBlocked(scene, to, liftPoint))) {
                finish(caster, "§eEngel yüzünden zincir bırakıldı.");
                return;
            }

            if (previous) {
                var sx = b.x - previous.x;
                var sy = b.y - previous.y;
                var sz = b.z - previous.z;

                stalled = sx * sx + sy * sy + sz * sz < 0.0016
                    ? stalled + 1
                    : 0;

                if (stalled >= 6) {
                    finish(caster, "§eHedef takıldı. Başka bir açıdan dene.");
                    return;
                }
            }

            var speed = Math.min(0.95, Math.max(0.25, (flat - 1.2) * 0.20));
            var vx = flat > 0.1 ? dx / flat * speed : 0;
            var vz = flat > 0.1 ? dz / flat * speed : 0;
            var vy = Math.max(-0.35, Math.min(0.72, dy * 0.26 + 0.08));

            if (lift) {
                vx *= 0.12;
                vz *= 0.12;
```
