# bariskeser_skills.js — eng_summon() (satır 2616)

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](eng_summon-2.md)

```javascript
function eng_summon(c, sk) {
    var p = c.getPlayer(); if (!p) return; if (guard(p, sk.k)) return;
    var cf = sk.cfg, w = c.getWorld(), pos = p.getPosition(), eh = p.getEyeHeight(), gw = glowOf(sk);
    etitle(p, sk);
    if (cf.snd) w.playSound(cf.snd, pos.x, pos.y, pos.z, 1.5, 1.0);
    var N = cf.count || 5;
    for (var m = 0; m < N; m++) {
        (function (idx) {
            var ang = (idx / N) * Math.PI * 2;
            var hx = pos.x + Math.cos(ang) * 1.4, hy = pos.y + (cf.useAvatar ? 0.2 : eh + 0.5), hz = pos.z + Math.sin(ang) * 1.4;
            var t = 0, LIFE = cf.life || 45;
            function fly(ctx) {
                var ww = ctx.getWorld(), caster = ctx.getPlayer();
                if (t >= LIFE) { boom(ww, hx, hy + (cf.useAvatar ? 1 : 0), hz, 1.5); return; }
                var list = ww.getEntities(hx, hy, hz, 18), best = null, bd = 999;
                for (var i = 0; i < list.size(); i++) { var e = list.get(i); if (e.isSame(caster) || !e.isLivingBase()) continue; var ep = e.getPosition(); var dd = dist3(hx, hy, hz, ep.x, ep.y + 0.9, ep.z); if (dd < bd) { bd = dd; best = e; } }
                var yaw = 0;
                if (best) {
                    var ep2 = best.getPosition();
                    var dx = ep2.x - hx, dy = (ep2.y + (cf.useAvatar ? 0 : 0.9)) - hy, dz = ep2.z - hz, d = Math.sqrt(dx * dx + dy * dy + dz * dz) || 0.01, spd = cf.speed || 0.85;
                    hx += (dx / d) * spd; hy += (dy / d) * spd; hz += (dz / d) * spd; yaw = yawTo(dx, dz);
                    if (d < 1.7) { hurt(best, cf.dmg || 14, caster); boom(ww, hx, hy, hz, 1.5); return; }
                }
```
