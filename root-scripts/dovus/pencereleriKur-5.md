# dovus.js — pencereleriKur() (satır 742)

[← dovus.js](index.md) · [← Master](../../wiki.md)

Parça 5/7 · [önceki](pencereleriKur-4.md) · [sonraki](pencereleriKur-6.md)

```javascript
    // Çakılma krateri genişlemesi
    pen(246, 257, function (S, c, t) {
        var f = ayak(S.T), r = 0.8 + (t - 246) * 0.6;
        halkaY(S.w, "cloud", f.x, f.y + 0.15, f.z, r, 30, 0);
        halkaY(S.w, "explode", f.x, f.y + 0.2, f.z, r * 0.8, 12, 0.5);
        halkaY(S.w, "largesmoke", f.x, f.y + 0.3, f.z, r * 0.6, 10, 1);
        if (t === 246) catlak(S, f.x, f.y, f.z, 10, 5);
    });
    // Ezoic yürüyüşü
    pen(252, 308, function (S, c, t) {
        var f = ayak(S.E);
        if (t % 14 === 0) { ses(S, "block.stone.step", f.x, f.y, f.z, 1.2, 0.6); fx(S.w, "smoke", f.x, f.y + 0.1, f.z, 5, 0.3, 0.05, 0.3, 0.02); }
        if (t % 18 === 0) ses(S, "block.note.basedrum", S.O.x, S.O.y, S.O.z, 1.1, 0.5);
        toz(S.w, f.x + rnd(-0.5, 0.5), f.y + rnd(0, 2), f.z + rnd(-0.5, 0.5), 0.9, 0.15, 0.1, 1);
    });
```
