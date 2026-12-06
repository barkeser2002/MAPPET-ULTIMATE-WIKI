# zincirkanca.js — main() (satır 7)

[← zincirkanca.js](index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](main-3.md)

```javascript
                vy = 0.66;
            } else if (pulled.isOnGround()) {
                vy = Math.max(0.15, vy);
            }

            applyHookMotion(pulled, vx, vy, vz);
            pulled.setFallDistance(0);

            if (frame % 3 === 0) drawChain(scene, from, to, frame);

            previous = {x: b.x, y: b.y, z: b.z};
            frame++;

            if (frame < PULL_TICKS) {
                event.scheduleScript(1, pull);
            } else {
                finish(caster, "§7Zincirin çekiş süresi doldu.");
            }
        } catch (error) {
            finish(caster, "");
            caster.send("§cZincir Kancası: " + error);
        }
    }

    c.scheduleScript(1, pull);
}
```
