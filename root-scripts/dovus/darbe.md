# dovus.js — darbe() (satır 466)

[← dovus.js](index.md) · [← Master](../../wiki.md)

```javascript
function darbe(S, x, y, z, lvl, dx, dz) {
    var w = S.w;
    fx(w, "crit", x, y, z, 12 + lvl * 10, 0.35, 0.35, 0.35, 0.35 + lvl * 0.1);
    fx(w, "sweepAttack", x, y, z, 1, 0, 0, 0, 0);
    if (lvl >= 2) {
        fx(w, "magicCrit", x, y, z, 18, 0.5, 0.5, 0.5, 0.4);
        fx(w, "fireworksSpark", x, y, z, 10 + lvl * 6, 0.2, 0.2, 0.2, 0.3);
        fx(w, "damageIndicator", x, y, z, 3, 0.3, 0.3, 0.3, 0.1);
        halkaDik(w, "crit", x, y, z, 0.9, 18, dx, dz);
        fx(w, "largeexplode", x, y, z, 1, 0, 0, 0, 0);
    }
    if (lvl >= 3) {
        fx(w, "hugeexplosion", x, y, z, 1, 0, 0, 0, 0);
        halkaDik(w, "fireworksSpark", x, y, z, 1.7, 28, dx, dz);
        halkaY(w, "cloud", x, y - 0.8, z, 1.6, 20, 0);
        for (var q = 0; q < 14; q++) toz(w, x + rnd(-0.6, 0.6), y + rnd(-0.6, 0.6), z + rnd(-0.6, 0.6), 1.0, 0.95, 0.8, 1);
    }
    if (lvl >= 4) {
        for (var j = 0; j < 6; j++) fx(w, "hugeexplosion", x + rnd(-1.5, 1.5), y + rnd(-1, 1.5), z + rnd(-1.5, 1.5), 1, 0, 0, 0, 0);
        fx(w, "flame", x, y, z, 40, 0.8, 0.8, 0.8, 0.15);
        for (var h = 0; h < 36; h += 1.2) { fx(w, "endRod", x, y + h, z, 2, 0.15, 0, 0.15, 0.0); toz(w, x + rnd(-0.3, 0.3), y + h, z + rnd(-0.3, 0.3), 1.0, 1.0, 0.9, 1); }
    }
}
```
