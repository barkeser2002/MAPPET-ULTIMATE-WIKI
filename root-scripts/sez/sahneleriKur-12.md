# sez.js — sahneleriKur() (satır 362)

[← sez.js](index.md) · [← Master](../../wiki.md)

Parça 12/14 · [önceki](sahneleriKur-11.md) · [sonraki](sahneleriKur-13.md)

```javascript
            S.mak.coreR = 6.7 + t * 0.015;
            S.mak.k = [1.0, 1.0, 1.0];
            var i, a, len;
            for (i = 0; i < 6; i++) {
                a = rnd(0, TAU); len = rnd(6, 30);
                var el = rnd(-1, 1);
                cizgi(w, sx, sy + 7, sz, sx + Math.cos(a) * len, sy + 7 + el * len * 0.5, sz + Math.sin(a) * len, 2.0, 0.7, 0.2, 1.0);
            }
            if (t % 18 === 0) fx(w, "fireworksSpark", sx, sy + 7, sz, 30, 6, 6, 6, 0.25);
            if (t % 30 === 0) sesH(S, c, "entity.lightning.thunder", 1, rnd(0.5, 0.9));
        }
    });

    // ---- 12. YIKIM ----------------------------------------------------
    sc.push({
        shots: [lineS([sx + 14, sy + 6, sz], [sx + 95, sy + 32, sz + 10], SC, 260)],
        titre: function (t) { return t < 200 ? 0.6 : 0.2; },
        olaylar: [
            E(10, function (S, c) { S.cisim = "yok"; sesH(S, c, "entity.generic.explode", 1, 0.5); sesH(S, c, "entity.lightning.thunder", 1, 0.5); }),
            E(60, function (S, c) { konus(S, c, "hasan", "Önce ışık geldi. Sonra ses. Sonra hiçbir şey."); }),
            E(120, function (S, c) {
                for (var i = 0; i < S.oyuncular.length; i++) { var pl = oyuncuAl(c, S.oyuncular[i].ad); if (pl) iksir(pl, "blindness", 1200, 0); }
            })
        ],
        her: function (S, c, t, w) {
            var R = t * 1.15, i;
            S.mak.L = Math.max(0, 1 - t / 60); S.mak.coreR = 7 + t * 0.4;
            if (t > 20) S.doom = null;
            for (i = 0; i < 90; i++) {
                var u = rnd(-1, 1), a = rnd(0, TAU), s = Math.sqrt(1 - u * u);
                var x = sx + R * s * Math.cos(a), y = sy + 7 + R * u, z = sz + R * s * Math.sin(a);
```
