# dovus.js — pencereleriKur() (satır 742)

[← dovus.js](index.md) · [← Master](../../wiki.md)

Parça 2/7 · [önceki](pencereleriKur.md) · [sonraki](pencereleriKur-3.md)

```javascript
    // Hedef koşu tozu
    pen(100, 108, function (S, c, t) {
        var f = ayak(S.T);
        fx(S.w, "cloud", f.x, f.y + 0.1, f.z, 3, 0.2, 0.05, 0.2, 0.02);
        if (t % 2 === 0) ses(S, "block.gravel.step", f.x, f.y, f.z, 0.9, 0.9);
        fx(S.w, "crit", f.x, f.y + 0.3, f.z, 1, 0.2, 0.1, 0.2, 0.05);
    });
    // Uçan tekme alev izi
    pen(108, 114, function (S, c, t) {
        var f = yumruk(S.T, 0.9, 0.9);
        fx(S.w, "flame", f.x, f.y, f.z, 4, 0.1, 0.1, 0.1, 0.02);
        fx(S.w, "sweepAttack", f.x, f.y, f.z, 1, 0, 0, 0, 0);
        fx(S.w, "crit", f.x, f.y, f.z, 4, 0.15, 0.15, 0.15, 0.1);
    });
    // Ezoic'in havadaki savrulma izi
    pen(115, 125, function (S, c, t) {
        var f = merkez(S.E);
        fx(S.w, "cloud", f.x, f.y, f.z, 3, 0.2, 0.2, 0.2, 0.02);
        fx(S.w, "crit", f.x, f.y, f.z, 4, 0.25, 0.25, 0.25, 0.15);
        fx(S.w, "smoke", f.x, f.y, f.z, 2, 0.2, 0.2, 0.2, 0.02);
    });
    // Yere çarpma tozu genişlemesi
    pen(125, 133, function (S, c, t) {
        var f = ayak(S.E), r = 0.6 + (t - 125) * 0.45;
        halkaY(S.w, "cloud", f.x, f.y + 0.12, f.z, r, 22, 0);
        halkaY(S.w, "smoke", f.x, f.y + 0.2, f.z, r * 0.7, 14, 1);
    });
    // Yürüyen tehdit: kalp atışı + adım
    pen(140, 168, function (S, c, t) {
        var f = ayak(S.T);
        if (t % 12 === 0) { ses(S, "block.stone.step", f.x, f.y, f.z, 1.2, 0.6); fx(S.w, "smoke", f.x, f.y + 0.1, f.z, 6, 0.3, 0.05, 0.3, 0.02); }
        if (t % 14 === 0) ses(S, "block.note.basedrum", S.O.x, S.O.y, S.O.z, 1.2, 0.5);
        fx(S.w, "largesmoke", f.x, f.y + 1.0, f.z, 1, 0.4, 0.5, 0.4, 0.01);
    });
```
