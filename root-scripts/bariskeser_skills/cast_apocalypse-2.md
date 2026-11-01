# bariskeser_skills.js — cast_apocalypse() (satır 539)

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](cast_apocalypse.md) · [sonraki](cast_apocalypse-3.md)

```javascript
            fx(ww, "reddust", cx + Math.cos(ang + o2) * rad, cy, cz + Math.sin(ang + o2) * rad, 5, 0.1, 0.1, 0.1, 0);
        }
        if (t > CH * 0.6) {
            showHead(ww, cx, cy, cz, 1 + (prog - 0.6) * 8, 2);
            fx(ww, "dragonbreath", cx, cy, cz, 30, 0.4, 0.4, 0.4, 0.02);
        }
        if (t % 6 === 0) ww.playSound("minecraft:block.portal.ambient", cx, cy, cz, 2, 0.5 + prog * 1.5);
        t++; ctx.scheduleScript(1, charge);
    }

    var pt = 0, px = cx, py = cy, pz = cz, fsp = 2.6, MAX = 84, nextEx = 16;
    function beam(ctx) {
        var ww = ctx.getWorld(), caster = ctx.getPlayer();
        px += look.x * fsp; py += look.y * fsp; pz += look.z * fsp;
        var dist = pt * fsp;

        showHead(ww, px, py, pz, 7.0, 3);
        fx(ww, "dragonbreath", px, py, pz, 120, 2.5, 2.5, 2.5, 0.05);
        fx(ww, "portal",       px, py, pz, 90, 2.5, 2.5, 2.5, 0.4);
        fx(ww, "witchMagic",   px, py, pz, 60, 3, 3, 3, 0.06);

        for (var i = 0; i < 8; i++) {
            var a = (i / 8) * Math.PI * 2 + pt * 0.3;
            showHead(ww,
                px + (bx.rx * Math.cos(a) + bx.ux * Math.sin(a)) * 4.5,
                py + (bx.uy * Math.sin(a)) * 4.5,
                pz + (bx.rz * Math.cos(a) + bx.uz * Math.sin(a)) * 4.5, 1.4, 2);
        }

        var es = enemies(ww, px, py, pz, 14, caster);
        for (var k = 0; k < es.length; k++) {
            var ep = es[k].getPosition();
            if (dist3(px, py, pz, ep.x, ep.y + 0.9, ep.z) < 8) es[k].kill();
            else hurt(es[k], 200, caster);
            es[k].setFallDistance(0);
        }

        if (dist >= nextEx) {
```
