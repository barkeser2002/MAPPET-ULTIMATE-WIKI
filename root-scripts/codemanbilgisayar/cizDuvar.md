# codemanbilgisayar.js — cizDuvar() (satır 1351)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](cizDuvar-2.md)

```javascript
// =====================================================================
//  DUVAR KAGITLARI
// =====================================================================
function cizDuvar(L, W, H, d) {
    L.gr(0, 0, W, H, d.a, d.b);
    var i;
    if (d.tur === "sade") {
        L.gr(0, 0, W, R(H * 0.6), alfa(d.c, 0x30), 0);
        parilti(L, R(W * 0.8), R(H * 0.15), R(H * 0.45), d.c, 0x26);
        parilti(L, R(W * 0.1), R(H * 0.9), R(H * 0.35), acik(d.c, 0.3), 0x18);
        return;
    }
    if (d.tur === "nebula" || d.tur === "sehir" || d.tur === "ay" || d.tur === "aurora") {
        var yildiz = d.tur === "sehir" ? 45 : 85;
        for (i = 0; i < yildiz; i++) {
            var sx = R(srand(i) * W), sy = R(srand(i + 500) * H * (d.tur === "nebula" ? 1 : 0.6));
            var b = srand(i + 900);
            if (b > 0.93) { L.r(sx - 1, sy, 3, 1, 0xccffffff); L.r(sx, sy - 1, 1, 3, 0xccffffff); }
            else L.r(sx, sy, 1, 1, b > 0.6 ? 0xaaffffff : 0x55ffffff);
        }
    }
    if (d.tur === "nebula") {
        for (i = 0; i < 5; i++) {
            var nx = R(srand(i + 40) * W * 0.8), ny = R(srand(i + 60) * H * 0.7);
            var nw = R(W * (0.3 + srand(i + 80) * 0.4)), nh = R(H * (0.12 + srand(i + 90) * 0.18));
            L.gr(nx, ny, nw, nh, alfa(i % 2 ? d.c : 0xff3fb8ff, 0x22), 0, true);
            L.gr(nx, ny + nh, nw, R(nh * 0.6), alfa(i % 2 ? 0xffff5fa2 : d.c, 0x16), 0);
        }
        var pr = R(H * 0.2), px = R(W * 0.76), py = R(H * 0.32);
        parilti(L, px, py, R(pr * 1.7), d.c, 0x20);
        daire(L, px, py, pr, 0xff2a2266, 1);
        daire(L, px - R(pr * 0.25), py - R(pr * 0.25), R(pr * 0.72), 0x3a8f7cff, 2);
        L.r(px - pr - R(pr * 0.5), py + 1, pr * 2 + pr, 2, 0x88c9b6ff);
```
