# bariskeser_skills.js — cast_swarm() (satır 1671)

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](cast_swarm-2.md)

```javascript
function cast_swarm(c) {
    var p = c.getPlayer(); if (!p) return;
    if (guard(p, "swarm")) return;
    var w = c.getWorld(), pos = p.getPosition(), eh = p.getEyeHeight();
    title(p, "§5§lYÜZ SÜRÜSÜ", "§dsaldır!");
    w.playSound("minecraft:entity.bat.takeoff", pos.x, pos.y, pos.z, 1.5, 1.2);

    var N = 12;
    for (var m = 0; m < N; m++) {
        (function (idx) {
            var ang = (idx / N) * Math.PI * 2;
            var hx = pos.x + Math.cos(ang) * 1.2, hy = pos.y + eh + 0.5, hz = pos.z + Math.sin(ang) * 1.2;
            var t = 0;
            function fly(ctx) {
                var ww = ctx.getWorld(), caster = ctx.getPlayer();
                if (t >= 40) { fx(ww, "largeexplode", hx, hy, hz, 1, 0, 0, 0, 0.05); return; }
                var list = ww.getEntities(hx, hy, hz, 16), best = null, bd = 999;
                for (var i = 0; i < list.size(); i++) {
                    var e = list.get(i);
                    if (e.isSame(caster) || !e.isLivingBase()) continue;
                    var ep = e.getPosition();
                    var dd = dist3(hx, hy, hz, ep.x, ep.y + 0.9, ep.z);
                    if (dd < bd) { bd = dd; best = e; }
                }
                if (best) {
                    var ep2 = best.getPosition();
                    var dx = ep2.x - hx, dy = (ep2.y + 0.9) - hy, dz = ep2.z - hz;
                    var d = Math.sqrt(dx * dx + dy * dy + dz * dz) || 0.01, spd = 0.9;
                    hx += (dx / d) * spd; hy += (dy / d) * spd; hz += (dz / d) * spd;
                    if (d < 1.5) { hurt(best, 8, caster); boom(ww, hx, hy, hz, 1.5); return; }
                }
```
