# Hector_Tudors.js — cast_judgement() (satır 2029)

[← Hector_Tudors.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](cast_judgement-2.md)

```javascript
function cast_judgement(c) {
    var p = c.getPlayer(); if (!p) return;
    if (guard(p, "judgement")) return;
    var w = c.getWorld(), pos = p.getPosition();
    p.sendTitleDurations(5, 40, 15);
    p.sendTitle("§e§lKIYAMET GÜNÜ");
    p.sendSubtitle("§6§lBARIŞ KESER");
    w.playSound("minecraft:entity.wither.spawn", pos.x, pos.y + 18, pos.z, 5, 0.5);
    w.playSound("minecraft:entity.elder_guardian.curse", pos.x, pos.y, pos.z, 2, 0.6);

    var t = 0, DUR = 80;
    function loop(ctx) {
        var ww = ctx.getWorld(), caster = ctx.getPlayer(), cp = caster.getPosition();
        var sx = cp.x, sy = cp.y + 18, sz = cp.z;
        showHead(ww, sx, sy, sz, 9, 3);
        fx(ww, "flame", sx, sy, sz, 30, 2, 2, 2, 0.05);
        fx(ww, "largeexplode", sx, sy, sz, 4, 1.5, 1.5, 1.5, 0.02);
        if (t % 8 === 0) {
            var es = enemies(ww, cp.x, cp.y, cp.z, 16, caster);
            for (var i = 0; i < es.length; i++) {
                var e = es[i], ep = e.getPosition();
                for (var s = 0; s <= 10; s++) {
                    var f = s / 10;
                    var lx = sx + (ep.x - sx) * f, ly = sy + ((ep.y + 1) - sy) * f, lz = sz + (ep.z - sz) * f;
                    fx(ww, "reddust", lx, ly, lz, 2, 0.05, 0.05, 0.05, 0);
                    if (s % 3 === 0) showHead(ww, lx, ly, lz, 0.9, 2);
                }
                boom(ww, ep.x, ep.y + 1, ep.z, 2.5);
                hurt(e, 14, caster); e.setBurning(2);
                ww.playSound("minecraft:entity.lightning.thunder", ep.x, ep.y, ep.z, 3, 1.0);
            }
        }
        t++;
        if (t >= DUR) return;
        ctx.scheduleScript(1, loop);
```
