# kaosparcalama.js — faz() (satır 549)

[← kaosparcalama.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  FAZLAR
// ---------------------------------------------------------------------
function faz(rec, now)
{
    var A = AYAR.kavramaSn * 1000, B = rec.dur * 1000, Cd = AYAR.carpmaSn * 1000, T = AYAR.toparlaSn * 1000;
    var tB = rec.t0 + A, tC = tB + B, tD = tC + Cd;

    if (rec.rf0 > 0) return { ph: 4, k: clamp((now - rec.rf0) / T, 0, 1) };
    if (now < tB) return { ph: 0, k: (now - rec.t0) / A };
    if (now < tC) return { ph: 1, k: (now - tB) / B };
    if (now < tD) return { ph: 2, k: (now - tC) / Cd };

    return { ph: 3, k: 0 };
}
```
