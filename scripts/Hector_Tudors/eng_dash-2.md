# Hector_Tudors.js — eng_dash() (satır 2401)

[← Hector_Tudors.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](eng_dash.md)

```javascript
        fx(ww, "flame", cx, cy, cz, 12, 0.4, 0.4, 0.4, 0.05);
        var es = enemies(ww, cx, cy, cz, 2.5, pl);
        for (var i = 0; i < es.length; i++) { var e = es[i], id; try { id = e.getUniqueId(); } catch (er) { id = "e" + i; } if (hitids[id]) continue; hitids[id] = true; hurt(e, cf.dmg || 18, pl); e.addMotion(look.x * 1.5, 0.5, look.z * 1.5); e.setFallDistance(0); }
        t++; ctx.scheduleScript(1, loop);
    }
    c.scheduleScript(1, loop);
}
```
