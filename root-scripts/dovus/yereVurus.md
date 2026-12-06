# dovus.js — yereVurus() (satır 489)

[← dovus.js](index.md) · [← Master](../../wiki.md)

```javascript
function yereVurus(S, x, y, z, lvl) {
    var w = S.w;
    fx(w, "explode", x, y + 0.2, z, 10 + lvl * 6, 0.8, 0.1, 0.8, 0.1);
    fx(w, "largesmoke", x, y + 0.3, z, 14 + lvl * 8, 1.0, 0.2, 1.0, 0.02);
    halkaY(w, "cloud", x, y + 0.15, z, 1.0 + lvl * 0.5, 24, 0);
    catlak(S, x, y, z, 4 + lvl * 2, 1.5 + lvl * 1.2);
    if (lvl >= 3) { fx(w, "hugeexplosion", x, y + 0.5, z, 1, 0, 0, 0, 0); fx(w, "lava", x, y + 0.3, z, 6, 0.6, 0.1, 0.6, 0); }
}
```
