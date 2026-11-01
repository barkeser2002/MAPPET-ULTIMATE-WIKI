# bariskeser_skills.js — eng_sun() (satır 2797)

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

```javascript
function eng_sun(c, sk) {
    var p = c.getPlayer(); if (!p) return; if (guard(p, sk.k)) return;
    var cf = sk.cfg, w = c.getWorld(), pos = p.getPosition();
    p.sendTitleDurations(5, 40, 15); p.sendTitle(sk.col + "§l" + sk.f); p.sendSubtitle("§6§lBARIŞ KESER");
    w.playSound("minecraft:entity.wither.spawn", pos.x, pos.y + 18, pos.z, 5, 0.5);
    var t = 0, DUR = cf.dur || 80, H = cf.height || 18, RAD = cf.radius || 16;
    try { atmosphere(c, p, RAD + 14, BK_SKY_URL, glowOf(sk)); } catch (eA) {}
    function loop(ctx) {
        var ww = ctx.getWorld(), caster = ctx.getPlayer(), cp = caster.getPosition();
        var sx = cp.x, sy = cp.y + H, sz = cp.z;
        showHead(ww, sx, sy, sz, 9, 3);
        fx(ww, "flame", sx, sy, sz, 30, 2, 2, 2, 0.05);
        if (t % 8 === 0) {
            var es = enemies(ww, cp.x, cp.y, cp.z, RAD, caster);
            for (var i = 0; i < es.length; i++) {
                var e = es[i], ep = e.getPosition();
                for (var s = 0; s <= 10; s++) { var f = s / 10; var lx = sx + (ep.x - sx) * f, ly = sy + ((ep.y + 1) - sy) * f, lz = sz + (ep.z - sz) * f; fx(ww, "reddust", lx, ly, lz, 2, 0.05, 0.05, 0.05, 0); if (s % 3 === 0) showHead(ww, lx, ly, lz, 0.9, 2); }
                boom(ww, ep.x, ep.y + 1, ep.z, 2.5); hurt(e, cf.dmg || 14, caster); e.setBurning(2);
                ww.playSound("minecraft:entity.lightning.thunder", ep.x, ep.y, ep.z, 3, 1);
            }
        }
        t++; if (t >= DUR) { try { clearAtmosphere(ctx, caster, RAD + 14); } catch (eA) {} return; } ctx.scheduleScript(1, loop);
    }
    c.scheduleScript(1, loop);
}
```
