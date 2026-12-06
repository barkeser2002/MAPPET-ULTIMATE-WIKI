# codemanbilgisayar.js — cizDuvar() (satır 1351)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](cizDuvar.md) · [sonraki](cizDuvar-3.md)

```javascript
        L.r(px - pr - R(pr * 0.3), py + 4, pr * 2 + R(pr * 0.6), 1, 0x55c9b6ff);
        daire(L, R(W * 0.14), R(H * 0.22), R(H * 0.04), 0xffd9e2ff, 1);
    } else if (d.tur === "sehir") {
        daire(L, R(W * 0.82), R(H * 0.2), R(H * 0.07), 0xfff4f1d8, 1);
        parilti(L, R(W * 0.82), R(H * 0.2), R(H * 0.2), 0xfff4f1d8, 0x1a);
        var taban = H - 6, x = 0, k = 0;
        // arka siluet
        while (x < W) {
            var bw = 14 + R(srand(k + 300) * 22), bh = R(H * (0.18 + srand(k + 310) * 0.22));
            L.r(x, taban - bh, bw, bh, 0xff0d1426);
            x += bw; k++;
        }
        x = -6; k = 0;
        while (x < W) {
            var w2 = 18 + R(srand(k + 100) * 26), h2 = R(H * (0.12 + srand(k + 120) * 0.3));
            var by = taban - h2;
            L.r(x, by, w2, h2, 0xff070b16);
            L.r(x, by, w2, 1, 0xff1a2440);
            for (var wy = by + 5; wy < taban - 6; wy += 6) for (var wx = x + 3; wx < x + w2 - 3; wx += 5) {
                var q = srand(wx * 7 + wy * 13);
                if (q > 0.62) L.r(wx, wy, 2, 2, q > 0.9 ? 0xffffe28a : alfa(d.c, 0xaa));
            }
            x += w2 + 2; k++;
        }
        L.gr(0, taban, W, 6, 0xff0a1226, 0xff04060c);
        L.gr(0, R(H * 0.55), W, R(H * 0.45), 0, alfa(d.c, 0x14));
    } else if (d.tur === "aurora") {
        for (var b2 = 0; b2 < 3; b2++) {
            var renk = b2 === 1 ? 0xff7a5cff : d.c;
            for (var cx = 0; cx < W; cx += 6) {
                var dalga = Math.sin(cx / W * 6.28 * (1 + b2 * 0.35) + b2 * 1.7);
                var yy = R(H * (0.18 + b2 * 0.09) + dalga * H * 0.07);
                var uz = R(H * (0.16 + 0.06 * Math.cos(cx / 37 + b2)));
                L.gr(cx, yy, 6, uz, 0, alfa(renk, 0x30 - b2 * 6));
```
