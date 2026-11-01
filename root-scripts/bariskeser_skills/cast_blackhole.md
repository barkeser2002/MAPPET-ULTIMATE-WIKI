# bariskeser_skills.js — cast_blackhole() (satır 719)

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](cast_blackhole-2.md)

```javascript
function cast_blackhole(c) {
    var p = c.getPlayer(); if (!p) return;
    if (guard(p, "blackhole")) return;
    var w = c.getWorld(), a = aimPoint(p, 40);
    title(p, "§8§lKARA DELİK", "§7her şeyi yutar");
    w.playSound("minecraft:entity.wither.ambient", a.x, a.y, a.z, 3, 0.3);

    var t = 0, DUR = 70;
    function loop(ctx) {
        var ww = ctx.getWorld(), caster = ctx.getPlayer();
        if (t >= DUR) {
            boom(ww, a.x, a.y, a.z, 5.0);
            fx(ww, "hugeexplosion", a.x, a.y, a.z, 3, 0, 0, 0, 0);
            var fes = enemies(ww, a.x, a.y, a.z, 6, caster);
            for (var i = 0; i < fes.length; i++) hurt(fes[i], 20, caster);
            return;
        }
        var pulse = 1.5 + Math.sin(t * 0.4) * 0.5;
        showHead(ww, a.x, a.y, a.z, pulse * 2.0, 2);
        for (var sgi = 0; sgi < 3; sgi++) {
            var aa = t * 0.5 + sgi * 2.1, rr = 4 * (1 - (t % 20) / 20);
            fx(ww, "portal", a.x + Math.cos(aa) * rr, a.y + Math.sin(t * 0.3 + sgi) * 1.5, a.z + Math.sin(aa) * rr, 6, 0.05, 0.05, 0.05, 0.02);
        }
        fx(ww, "dragonbreath", a.x, a.y, a.z, 30, 1.2, 1.2, 1.2, 0.04);
        fx(ww, "witchMagic",   a.x, a.y, a.z, 20, 1, 1, 1, 0.05);

        var es = enemies(ww, a.x, a.y, a.z, 10, caster);
        for (var k = 0; k < es.length; k++) {
            var ep = es[k].getPosition();
            var dx = a.x - ep.x, dy = a.y - (ep.y + 0.9), dz = a.z - ep.z;
            var d = Math.sqrt(dx * dx + dy * dy + dz * dz) || 0.01;
            if (d < 1.6) hurt(es[k], 8, caster);
            else {
                var f = 0.55 * (1 - d / 10);
```
