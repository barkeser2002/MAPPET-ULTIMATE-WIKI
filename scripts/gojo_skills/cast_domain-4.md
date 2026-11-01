# gojo_skills.js — cast_domain() (satır 948)

[← gojo_skills.js](index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](cast_domain-3.md)

```javascript
                w.playSound("minecraft:entity.elder_guardian.curse", ep.x, ep.y, ep.z, 0.5, 1.4);
            }
        }

        // Caster merkez aurası
        spawnFx(w, "endRod", cx, pPos.y + 1, cz, 3, 0.3, 0.6, 0.3, 0.02);

        t++;
        ctx.scheduleScript(1, domainLoop);
    }
    c.scheduleScript(1, domainLoop);
}
```
