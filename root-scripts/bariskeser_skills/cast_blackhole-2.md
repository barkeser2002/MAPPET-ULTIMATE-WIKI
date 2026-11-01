# bariskeser_skills.js — cast_blackhole() (satır 719)

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](cast_blackhole.md)

```javascript
                es[k].addMotion((dx / d) * f, (dy / d) * f + 0.04, (dz / d) * f);
                es[k].setFallDistance(0);
            }
        }
        if (t % 8 === 0) ww.playSound("minecraft:block.portal.ambient", a.x, a.y, a.z, 1.5, 0.4);
        t++; ctx.scheduleScript(1, loop);
    }
    c.scheduleScript(1, loop);
}
```
