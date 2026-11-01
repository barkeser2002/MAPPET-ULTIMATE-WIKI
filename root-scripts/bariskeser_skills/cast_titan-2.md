# bariskeser_skills.js — cast_titan() (satır 1418)

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](cast_titan.md)

```javascript
        var es = enemies(ww, a.x, a.y, a.z, 9, caster);
        for (var i = 0; i < es.length; i++) {
            var ep = es[i].getPosition();
            var dx = ep.x - a.x, dz = ep.z - a.z, d = Math.sqrt(dx * dx + dz * dz) || 0.01;
            hurt(es[i], 30, caster);
            es[i].addMotion((dx / d) * 1.5, 0.8, (dz / d) * 1.5);
            es[i].setFallDistance(0);
        }
    }
    c.scheduleScript(1, loop);
}
```
