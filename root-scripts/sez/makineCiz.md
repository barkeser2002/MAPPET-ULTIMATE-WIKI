# sez.js — makineCiz() (satır 325)

[← sez.js](index.md) · [← Master](../../wiki.md)

```javascript
// Evrenin ortasındaki makine
function makineCiz(S, w) {
    var m = S.mak;
    if (!m.on) return;
    m.spin += m.hiz;
    var i, j, k, a, x, z, L = m.L, cy = S.sy + 7;
    var pc = 8, Rp = 10, H = 14 * L;
    for (i = 0; i < pc; i++) {
        a = (i / pc) * TAU; x = S.sx + Math.cos(a) * Rp; z = S.sz + Math.sin(a) * Rp;
        for (var y = 0; y <= H; y += 1.4) toz(w, x, S.sy + y, z, m.c[0], m.c[1], m.c[2], 1);
        if (L > 0.35) toz(w, x, S.sy + H + 0.5, z, 1.0, 0.85, 0.2, 2);
        if (L > 0.7 && S.tick % 3 === 0) cizgi(w, x, S.sy + H, z, S.sx, cy, S.sz, 1.6, 0.3, 1.0, 0.5);
    }
    if (L > 0.3) {
        var radii = [8, 6, 4];
        for (k = 0; k < 3; k++) {
            var tx = m.spin * (0.7 + k * 0.5) + k, ty = m.spin * (0.4 + k * 0.3), n = 26 + k * 4;
            for (j = 0; j < n; j++) {
                var b = (j / n) * TAU, x1 = radii[k] * Math.cos(b), z1 = radii[k] * Math.sin(b);
                var y2 = -z1 * Math.sin(tx), z2 = z1 * Math.cos(tx);
                var x3 = x1 * Math.cos(ty) + z2 * Math.sin(ty), z3 = -x1 * Math.sin(ty) + z2 * Math.cos(ty);
                toz(w, S.sx + x3, cy + y2, S.sz + z3, 1.0, 0.8 - k * 0.1, 0.15, 1);
            }
        }
    }
    if (L > 0.55) {
        var cr = m.coreR * (1 + Math.sin(S.tick * 0.3) * 0.06);
        for (j = 0; j < 16; j++) {
            var u = rnd(-1, 1), aa = rnd(0, TAU), s = Math.sqrt(1 - u * u);
            toz(w, S.sx + cr * s * Math.cos(aa), cy + cr * u, S.sz + cr * s * Math.sin(aa), m.k[0], m.k[1], m.k[2], 1);
        }
        fx(w, "endRod", S.sx, cy, S.sz, 2, cr * 0.4, cr * 0.4, cr * 0.4, 0.01);
    }
}
```
