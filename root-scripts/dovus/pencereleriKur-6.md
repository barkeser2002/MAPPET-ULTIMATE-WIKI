# dovus.js — pencereleriKur() (satır 742)

[← dovus.js](index.md) · [← Master](../../wiki.md)

Parça 6/7 · [önceki](pencereleriKur-5.md) · [sonraki](pencereleriKur-7.md)

```javascript
    // Son şarj: aura toplanır, yer çatlar
    pen(310, 342, function (S, c, t) {
        var f = ayak(S.E), k = (t - 310) / 32, fist = yumruk(S.E, 0.7, 1.3);
        for (var i = 0; i < 10; i++) {
            var a = rnd(0, 6.2832), r = (1 - k) * 5 + 0.4, hh = rnd(0, 2.4);
            toz(S.w, f.x + Math.cos(a) * r, f.y + hh, f.z + Math.sin(a) * r, 1.0, 0.2 + k * 0.7, 0.1 + k * 0.8, 1);
        }
        cizgi(S.w, "crit", f.x + rnd(-3, 3), f.y + 0.1, f.z + rnd(-3, 3), f.x, f.y + 0.1, f.z, 0.5);
        fx(S.w, "flame", fist.x, fist.y, fist.z, 2 + Math.floor(k * 6), 0.15, 0.15, 0.15, 0.03);
        fx(S.w, "enchantmenttable", f.x, f.y + 1.2, f.z, 4, 0.8, 0.8, 0.8, 0.5);
        halkaY(S.w, "smoke", f.x, f.y + 0.1, f.z, 1 + k * 4, 16, t * 0.2);
        if (t % 8 === 0) { ses(S, "block.note.pling", f.x, f.y + 1, f.z, 1.2, 0.5 + k * 1.5); catlak(S, f.x, f.y, f.z, 2, 2 + k * 5); }
        if (t % 12 === 0) ses(S, "entity.wither.ambient", f.x, f.y, f.z, 0.8, 0.5 + k * 0.5);
        if (t % 4 === 0) sarsintiVer(S, 3, 0.15 + k * 0.4);
    });
    // KO uçuşu
    pen(344, 363, function (S, c, t) {
        var f = merkez(S.T);
        fx(S.w, "largesmoke", f.x, f.y, f.z, 4, 0.3, 0.3, 0.3, 0.03);
        fx(S.w, "crit", f.x, f.y, f.z, 8, 0.4, 0.4, 0.4, 0.25);
        fx(S.w, "flame", f.x, f.y, f.z, 4, 0.3, 0.3, 0.3, 0.03);
        fx(S.w, "fireworksSpark", f.x, f.y, f.z, 4, 0.3, 0.3, 0.3, 0.2);
        if (t % 4 === 0) ses(S, "item.elytra.flying", f.x, f.y, f.z, 0.8, 1.0);
        if (t === 344) { fx(S.w, "hugeexplosion", f.x, f.y, f.z, 1, 0, 0, 0, 0); }
    });
```
