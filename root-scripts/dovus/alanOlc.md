# dovus.js — alanOlc() (satır 456)

[← dovus.js](index.md) · [← Master](../../wiki.md)

```javascript
function alanOlc(w, O, u, y0) {
    var fB = 0, fF = 0, i;
    for (i = 0; i <= 9; i++) { if (blokKati(w, O.x + u.x * i, y0, O.z + u.z * i) || blokKati(w, O.x + u.x * i, y0 + 1, O.z + u.z * i)) break; fF = i; }
    for (i = 0; i <= 5; i++) { if (blokKati(w, O.x - u.x * i, y0, O.z - u.z * i) || blokKati(w, O.x - u.x * i, y0 + 1, O.z - u.z * i)) break; fB = i; }
    return { kF: Math.min(1, (fF + 0.5) / 8.5), kB: Math.min(1, (fB + 0.5) / 4.5) };
}
```
