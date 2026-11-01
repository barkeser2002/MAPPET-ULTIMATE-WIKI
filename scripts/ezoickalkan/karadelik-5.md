# ezoickalkan.js — karadelik() (satır 151)

[← ezoickalkan.js](index.md) · [← Master](../../wiki.md)

Parça 5/5 · [önceki](karadelik-4.md)

```javascript
            var dz = hitZ - ep.z;
            var d = Math.sqrt(dx*dx + dy*dy + dz*dz);
            if (d < 0.1) continue;

            var force = CONFIG.karadelik_cekim_gucu * (1 - (d / CONFIG.karadelik_cekim_alani));
            if (force < 0.5) force = 0.5;
            
            e.setMotion((dx/d)*force, (dy/d)*force + 0.1, (dz/d)*force);
            e.setFallDistance(0);

            if (d < CONFIG.karadelik_tetikleme_mesafe) {
                var uuid = e.getUniqueId ? e.getUniqueId() : e.getName();
                if (!triggeredEntities[uuid]) {
                    triggeredEntities[uuid] = true;
                    try {
                        e.executeCommand("mp event trigger @s ezoblack");
                    } catch(err) {}
                }
            }
        }

        t++;
        ctx.scheduleScript(1, bhLoop);
    }

    c.scheduleScript(1, bhLoop);
}
```
