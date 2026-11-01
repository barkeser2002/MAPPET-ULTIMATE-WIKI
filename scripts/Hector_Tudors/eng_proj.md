# Hector_Tudors.js — eng_proj() (satır 2123)

[← Hector_Tudors.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](eng_proj-2.md)

```javascript
function eng_proj(c, sk) {
    var p = c.getPlayer(); if (!p) return; if (guard(p, sk.k)) return;
    var cf = sk.cfg, w = c.getWorld(), look = p.getLook(), pos = p.getPosition(), eh = p.getEyeHeight();
    etitle(p, sk);
    if (cf.snd) w.playSound(cf.snd, pos.x, pos.y, pos.z, 1.4, cf.pitch || 1.0);
    var sx = pos.x + look.x * 1.5, sy = pos.y + eh + look.y * 1.5, sz = pos.z + look.z * 1.5;
    var sp = cf.speed || 1.6, maxd = cf.range || 40, t = 0;
    var dx = look.x, dy = look.y, dz = look.z, hx = sx, hy = sy, hz = sz;
    function loop(ctx) {
        var ww = ctx.getWorld(), caster = ctx.getPlayer();
        hx += dx * sp; hy += dy * sp; hz += dz * sp;
        var d = t * sp;
        showHead(ww, hx, hy, hz, cf.scale || 2.4, 3);
        if (cf.p1) fx(ww, cf.p1, hx, hy, hz, 8, 0.2, 0.2, 0.2, 0.02);
        if (cf.p2) fx(ww, cf.p2, hx, hy, hz, 6, 0.15, 0.15, 0.15, 0.02);
        if (cf.homing) {
            var list = ww.getEntities(hx, hy, hz, 8), best = null, bd = 99;
            for (var j = 0; j < list.size(); j++) { var e = list.get(j); if (e.isSame(caster) || !e.isLivingBase()) continue; var ep = e.getPosition(); var dd = dist3(hx, hy, hz, ep.x, ep.y + 0.9, ep.z); if (dd < bd) { bd = dd; best = e; } }
            if (best) { var bp = best.getPosition(); var tx = bp.x - hx, ty = (bp.y + 0.9) - hy, tz = bp.z - hz; var tn = Math.sqrt(tx * tx + ty * ty + tz * tz) || 1; var bl = cf.homStr || 0.25; dx += (tx / tn - dx) * bl; dy += (ty / tn - dy) * bl; dz += (tz / tn - dz) * bl; var dn = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1; dx /= dn; dy /= dn; dz /= dn; }
        }
```
