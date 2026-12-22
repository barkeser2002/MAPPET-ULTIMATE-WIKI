# kaosparcalama.js — kanSis() (satır 1047)

[← kaosparcalama.js](index.md) · [← Master](../../wiki.md)

```javascript
// yerde yat\u0131rken sızan k\u0131z\u0131l sis ve damlalar
function kanSis(w, rec, tt)
{
    for (var i = 0; i < 4; i++) toz(w, rec.x + rnd(-1.6, 1.6), rec.gy + rnd(0.05, 0.5), rec.z + rnd(-1.6, 1.6), i % 2 ? KOYU : KIRMIZI);

    if (tt % 6 === 0) par(w, "smoke", rec.x + rnd(-1, 1), rec.gy + 0.3, rec.z + rnd(-1, 1), 2, 0.3, 0.2, 0.3, 0.01);
}
```
