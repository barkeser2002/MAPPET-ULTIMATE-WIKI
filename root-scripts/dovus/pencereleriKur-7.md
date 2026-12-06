# dovus.js — pencereleriKur() (satır 742)

[← dovus.js](index.md) · [← Master](../../wiki.md)

Parça 7/7 · [önceki](pencereleriKur-6.md)

```javascript
    // KO sonrası şok halkaları
    pen(343, 356, function (S, c, t) {
        var f = ayak(S.E), r = 1 + (t - 343) * 1.2;
        halkaY(S.w, "fireworksSpark", S.E.pos.x + S.E.fwd.x * 0.6, S.E.pos.y + 0.2, S.E.pos.z + S.E.fwd.z * 0.6, r, 36, 0);
        halkaY(S.w, "cloud", S.E.pos.x + S.E.fwd.x * 0.6, S.E.pos.y + 0.3, S.E.pos.z + S.E.fwd.z * 0.6, r * 0.8, 28, 1);
    });
    // Bayılma yıldızları
    pen(366, 9999, function (S, c, t) {
        var h = S.T.pos;
        for (var i = 0; i < 4; i++) {
            var a = t * 0.18 + i * 1.5708;
            fx(S.w, "magicCrit", h.x + Math.cos(a) * 0.55, h.y + 0.55 + Math.sin(t * 0.1 + i) * 0.1, h.z + Math.sin(a) * 0.55, 1, 0, 0, 0, 0);
        }
        if (t % 20 === 0) fx(S.w, "note", h.x, h.y + 1.0, h.z, 1, 0.3, 0.2, 0.3, 1);
        if (t % 40 === 0 && t < TE + 190) ses(S, "entity.player.breath", h.x, h.y, h.z, 0.7, 0.6);
    });
    // Zafer: havai fişek
    pen(384, TE, function (S, c, t) {
        var e = S.E.pos;
        for (var i = 0; i < 4; i++) toz(S.w, e.x + Math.cos(t * 0.3 + i * 1.57) * 0.8, e.y + ((t * 0.1 + i) % 2.2), e.z + Math.sin(t * 0.3 + i * 1.57) * 0.8, 1.0, 0.8, 0.2, 1);
        if ((t - 384) % 9 === 0) {
            var bx = e.x + rnd(-3, 3), by = e.y + rnd(4, 8), bz = e.z + rnd(-3, 3);
            fx(S.w, "fireworksSpark", bx, by, bz, 40, 0.8, 0.8, 0.8, 0.25);
            kureFx(S.w, "totem", bx, by, bz, 1.2, 14);
            ses(S, "entity.firework.blast", bx, by, bz, 1.2, rnd(0.8, 1.2));
            ses(S, "entity.firework.twinkle", bx, by, bz, 1.0, rnd(0.9, 1.3));
        }
    });
    return W;
}
```
