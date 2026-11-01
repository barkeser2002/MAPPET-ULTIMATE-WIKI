# Hector_Tudors.js — eng_proj() (satır 2123)

[← Hector_Tudors.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](eng_proj.md)

```javascript
        var es = enemies(ww, hx, hy, hz, cf.hitR || 2.2, caster);
        if (es.length > 0) {
            for (var i = 0; i < es.length; i++) { hurt(es[i], cf.dmg || 18, caster); es[i].addMotion(dx * (cf.knock || 1.2), (cf.up || 0.3), dz * (cf.knock || 1.2)); es[i].setFallDistance(0); }
            if (cf.explodeR) boom(ww, hx, hy, hz, cf.explodeR);
            if (!cf.pierce) return;
        }
        if (d >= maxd) { if (cf.explodeR) boom(ww, hx, hy, hz, cf.explodeR); return; }
        t++; ctx.scheduleScript(1, loop);
    }
    c.scheduleScript(1, loop);
}
```
