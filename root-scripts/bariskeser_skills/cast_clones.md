# bariskeser_skills.js — cast_clones() (satır 1147)

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](cast_clones-2.md)

```javascript
function cast_clones(c) {
    var p = c.getPlayer(); if (!p) return;
    if (guard(p, "clones")) return;
    var w = c.getWorld(), pos = p.getPosition();
    title(p, "§5§lKLON ORDUSU", "§dsaldır!");
    w.playSound("minecraft:entity.evocation_illager.prepare_summon", pos.x, pos.y, pos.z, 2, 1.0);

    var N = 5;
    for (var m = 0; m < N; m++) {
        (function (idx) {
            var ang = (idx / N) * Math.PI * 2;
            var hx = pos.x + Math.cos(ang) * 1.5, hy = pos.y + 0.2, hz = pos.z + Math.sin(ang) * 1.5;
            var t = 0;
            function fly(ctx) {
                var ww = ctx.getWorld(), caster = ctx.getPlayer();
                if (t >= 45) { boom(ww, hx, hy + 1, hz, 2.0); return; }
                var list = ww.getEntities(hx, hy, hz, 18), best = null, bd = 999;
                for (var i = 0; i < list.size(); i++) {
                    var e = list.get(i);
                    if (e.isSame(caster) || !e.isLivingBase()) continue;
                    var ep = e.getPosition();
                    var d = dist3(hx, hy + 1, hz, ep.x, ep.y + 0.9, ep.z);
                    if (d < bd) { bd = d; best = e; }
                }
                var yaw = 0;
                if (best) {
                    var ep2 = best.getPosition();
                    var dx = ep2.x - hx, dy = (ep2.y) - hy, dz = ep2.z - hz;
                    var d2 = Math.sqrt(dx * dx + dy * dy + dz * dz) || 0.01;
                    var spd = 0.85;
                    hx += (dx / d2) * spd; hy += (dy / d2) * spd; hz += (dz / d2) * spd;
                    yaw = yawTo(dx, dz);
```
