# bariskeser_skills.js — eng_proj() (satır 2294)

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](eng_proj.md)

```javascript
            if (best) { var bp = best.getPosition(); var tx = bp.x - hx, ty = (bp.y + 0.9) - hy, tz = bp.z - hz; var tn = Math.sqrt(tx * tx + ty * ty + tz * tz) || 1; var bl = cf.homStr || 0.25; dx += (tx / tn - dx) * bl; dy += (ty / tn - dy) * bl; dz += (tz / tn - dz) * bl; var dn = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1; dx /= dn; dy /= dn; dz /= dn; }
        }
        var es = enemies(ww, hx, hy, hz, cf.hitR || 2.2, caster);
        if (es.length > 0) {
            for (var i = 0; i < es.length; i++) { hurt(es[i], cf.dmg || 18, caster); es[i].addMotion(dx * (cf.knock || 1.2), (cf.up || 0.3), dz * (cf.knock || 1.2)); es[i].setFallDistance(0); }
            if (cf.explodeR) boom(ww, hx, hy, hz, cf.explodeR, gw);
            if (!cf.pierce) return;
        }
        if (d >= maxd) { if (cf.explodeR) boom(ww, hx, hy, hz, cf.explodeR, gw); return; }
        t++; ctx.scheduleScript(1, loop);
    }
    c.scheduleScript(1, loop);
}
```
