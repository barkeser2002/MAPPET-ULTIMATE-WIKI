# bariskeser_skills.js — eng_beam() (satır 2352)

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

```javascript
function eng_beam(c, sk) {
    var p = c.getPlayer(); if (!p) return; if (guard(p, sk.k)) return;
    var cf = sk.cfg, gw = glowOf(sk);
    etitle(p, sk);
    var ch = cf.channel || 0, t = 0;
    function fire(ctx) {
        var pl = ctx.getPlayer(); if (!pl) return;
        var ww = ctx.getWorld(), pos = pl.getPosition(), eh = pl.getEyeHeight(), look = pl.getLook();
        var ox = pos.x + look.x * 0.6, oy = pos.y + eh, oz = pos.z + look.z * 0.6;
        showHead(ww, ox, oy, oz, 1.2, 2);
        var rng = cf.range || 24;
        for (var s = 1; s <= rng; s++) {
            var bx = ox + look.x * s, by = oy + look.y * s, bz = oz + look.z * s;
            if (cf.p1) fx(ww, cf.p1, bx, by, bz, 2, 0.05, 0.05, 0.05, 0);
            dust(ww, bx, by, bz, gw, 1, 0.08);
            if (s % 3 === 0) showHead(ww, bx, by, bz, 0.8, 2);
            var es = enemies(ww, bx, by, bz, cf.hitR || 1.6, pl);
            for (var i = 0; i < es.length; i++) { hurt(es[i], cf.dmg || 4, pl); if (cf.burn) es[i].setBurning(cf.burn); }
        }
        if (cf.snd && t % 4 === 0) ww.playSound(cf.snd, pos.x, oy, pos.z, 0.8, cf.pitch || 0.9);
        t++;
        if (t < ch) ctx.scheduleScript(1, fire);
    }
    if (ch <= 0) fire(c);
    else c.scheduleScript(1, fire);
}
```
