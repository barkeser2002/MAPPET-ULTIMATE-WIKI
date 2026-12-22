# sez.js — cisimleriGoster() (satır 295)

[← sez.js](index.md) · [← Master](../../wiki.md)

```javascript
function cisimleriGoster(S, w) {
    if (S.cisim === "yok") return;
    var n = S.oyuncular.length, i;
    for (i = 0; i < n; i++) {
        var o = S.oyuncular[i];
        if (!o.morph) continue;
        var cx, cy, cz, r;
        if (S.cisim === "plaza") { cx = S.cx; cy = S.gy; cz = S.cz; r = S.r0; }
        else { cx = S.sx; cy = S.sy + Math.sin(S.tick * 0.05 + i) * 0.15; cz = S.sz; r = S.r2; }
        var hp = halkaPos(S, i, n, r), px = cx + hp.x, pz = cz + hp.z;
        var yaw = bak(px, cy, pz, cx, cy, cz).yaw;
        try { w.displayMorph(o.morph, 2, px, cy, pz, yaw, 0, CONFIG.morphOlcek, null); } catch (e) {}
        o.px = px; o.py = cy; o.pz = pz;
        if (S.tick % 8 === i % 8) toz(w, px, cy + 1.9, pz, 0.2, 1.0, 0.3, 2);
    }
}
```
