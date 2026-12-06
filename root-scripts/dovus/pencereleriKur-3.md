# dovus.js — pencereleriKur() (satır 742)

[← dovus.js](index.md) · [← Master](../../wiki.md)

Parça 3/7 · [önceki](pencereleriKur-2.md) · [sonraki](pencereleriKur-4.md)

```javascript
    // Ezme hazırlığı: ayakta alev
    pen(168, 174, function (S, c, t) {
        var f = yumruk(S.T, 0.5, 0.3 + (t - 168) * 0.1);
        fx(S.w, "flame", f.x, f.y, f.z, 3, 0.1, 0.1, 0.1, 0.02);
        fx(S.w, "lava", f.x, f.y, f.z, 1, 0.1, 0.1, 0.1, 0);
    });
    // Ezoic yuvarlanma tozu
    pen(172, 177, function (S, c, t) { var f = ayak(S.E); fx(S.w, "cloud", f.x, f.y + 0.1, f.z, 4, 0.3, 0.05, 0.3, 0.03); });
    // Ezoic aurası: kalkış -> comeback
    pen(180, 205, function (S, c, t) {
        var f = ayak(S.E);
        for (var i = 0; i < 6; i++) {
            var a = t * 0.4 + i * 1.047, hh = ((t - 180) * 0.12 + i * 0.3) % 2.2;
            toz(S.w, f.x + Math.cos(a) * 0.9, f.y + hh, f.z + Math.sin(a) * 0.9, 1.0, 0.2, 0.1, 1);
        }
        fx(S.w, "enchantmenttable", f.x, f.y + 1.2, f.z, 3, 0.5, 0.6, 0.5, 0.4);
        if (t === 186) halkaY(S.w, "fireworksSpark", f.x, f.y + 0.2, f.z, 1.4, 24, 0);
    });
    // Dash izi
    pen(200, 204, function (S, c, t) { var f = ayak(S.E); fx(S.w, "cloud", f.x, f.y + 0.1, f.z, 3, 0.2, 0.05, 0.2, 0.02); fx(S.w, "sweepAttack", f.x, f.y + 1, f.z, 1, 0, 0, 0, 0); });
    // Uppercut yükü
    pen(214, 222, function (S, c, t) {
        var f = yumruk(S.E, 0.5, 0.4);
        for (var i = 0; i < 3; i++) toz(S.w, f.x + rnd(-0.5, 0.5), f.y + rnd(-0.4, 0.4), f.z + rnd(-0.5, 0.5), 1.0, 0.3, 0.1, 1);
        fx(S.w, "flame", f.x, f.y, f.z, 2, 0.1, 0.1, 0.1, 0.02);
    });
```
