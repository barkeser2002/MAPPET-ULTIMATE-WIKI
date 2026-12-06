# dovus.js — pencereleriKur() (satır 742)

[← dovus.js](index.md) · [← Master](../../wiki.md)

Parça 1/7 · [sonraki](pencereleriKur-2.md)

```javascript
function pencereleriKur() {
    var W = [];
    function pen(a, b, f) { W.push({ a: a, b: b, f: f }); }

    // Gerilim: nabız + toz halkası
    pen(0, 40, function (S, c, t) {
        if (t % 10 === 0) ses(S, "block.note.basedrum", S.O.x, S.O.y, S.O.z, 1.2, 0.5);
        if (t % 5 === 0) halkaY(S.w, "cloud", S.O.x, S.O.y + 0.1, S.O.z, 3 + Math.sin(t * 0.2) * 0.4, 14, t * 0.15);
        fx(S.w, "smoke", S.E.pos.x, S.E.pos.y + 0.1, S.E.pos.z, 1, 0.3, 0, 0.3, 0.01);
        fx(S.w, "smoke", S.T.pos.x, S.T.pos.y + 0.1, S.T.pos.z, 1, 0.3, 0, 0.3, 0.01);
    });
    // Hedef yumruk hazırlığı
    pen(42, 49, function (S, c, t) { var f = yumruk(S.T, 0.5, 1.3); fx(S.w, "crit", f.x, f.y, f.z, 2, 0.2, 0.2, 0.2, 0.05); });
    // Yumruk izi
    pen(49, 51, function (S, c, t) { var f = yumruk(S.T, 0.9, 1.3); fx(S.w, "sweepAttack", f.x, f.y, f.z, 1, 0, 0, 0, 0); fx(S.w, "crit", f.x, f.y, f.z, 4, 0.1, 0.1, 0.1, 0.1); });
    // Çekişme kıvılcımları
    pen(52, 61, function (S, c, t) {
        var m = { x: (S.E.pos.x + S.T.pos.x) / 2, y: S.E.pos.y + 1.3, z: (S.E.pos.z + S.T.pos.z) / 2 };
        fx(S.w, "crit", m.x, m.y, m.z, 3, 0.2, 0.2, 0.2, 0.15);
        if (t % 3 === 0) fx(S.w, "fireworksSpark", m.x, m.y, m.z, 2, 0.1, 0.1, 0.1, 0.1);
    });
    // Geri savrulma izi
    pen(63, 74, function (S, c, t) {
        var f = ayak(S.T);
        fx(S.w, "cloud", f.x, f.y + 0.1, f.z, 3, 0.25, 0.05, 0.25, 0.02);
        fx(S.w, "smoke", f.x, f.y + 0.2, f.z, 2, 0.2, 0.05, 0.2, 0.02);
        if (t % 3 === 0) ses(S, "block.gravel.step", f.x, f.y, f.z, 1, 0.6);
    });
```
