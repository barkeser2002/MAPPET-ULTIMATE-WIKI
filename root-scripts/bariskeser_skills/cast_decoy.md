# bariskeser_skills.js — cast_decoy() (satır 1554)

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

```javascript
function cast_decoy(c) {
    var p = c.getPlayer(); if (!p) return;
    if (guard(p, "decoy")) return;
    var w = c.getWorld(), pos = p.getPosition(), look = p.getLook();
    var dx0 = pos.x + look.x * 2, dy0 = pos.y, dz0 = pos.z + look.z * 2;
    var yaw = yawTo(look.x, look.z);
    title(p, "§5§lHAYALET TUZAK", "§dsuret bırakıldı");
    w.playSound("minecraft:entity.endermen.teleport", dx0, dy0, dz0, 1, 0.8);

    var t = 0, LIFE = 120, gen0 = bkGen(p);
    function loop(ctx) {
        var ww = ctx.getWorld(), caster = ctx.getPlayer();
        if (caster && caster.getStates().getNumber("bk_gen") !== gen0) return;
        if (t >= LIFE) {
            fx(ww, "largesmoke", dx0, dy0 + 1, dz0, 20, 0.4, 0.6, 0.4, 0.05);
            ww.playSound("minecraft:entity.endermen.teleport", dx0, dy0, dz0, 1, 1.2);
            return;
        }
        showAvatar(ww, dx0, dy0, dz0, yaw, 2);
        fx(ww, "witchMagic", dx0, dy0 + 1, dz0, 4, 0.4, 0.6, 0.4, 0.02);
        var es = enemies(ww, dx0, dy0 + 1, dz0, 5, caster);
        for (var i = 0; i < es.length; i++) {
            var ep = es[i].getPosition();
            if (t % 6 === 0) {
                hurt(es[i], 4, caster);
                for (var s = 0; s <= 5; s++) {
                    var f = s / 5;
                    fx(ww, "reddust", dx0 + (ep.x - dx0) * f, dy0 + 1 + ((ep.y + 1) - (dy0 + 1)) * f, dz0 + (ep.z - dz0) * f, 2, 0.03, 0.03, 0.03, 0);
                }
            }
        }
        if (t % 20 === 0) ww.playSound("minecraft:entity.elder_guardian.curse", dx0, dy0, dz0, 0.6, 1.4);
        t++; ctx.scheduleScript(2, loop);
    }
    c.scheduleScript(1, loop);
}
```
