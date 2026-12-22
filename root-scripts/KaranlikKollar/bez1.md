# KaranlikKollar.js — bez1() (satır 183)

[← KaranlikKollar.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  EĞRİ MATEMATİĞİ (Bezier + eğriye dik iki eksen)
// ---------------------------------------------------
function bez1(t, a, b, c, d) { var m = 1 - t; return m * m * m * a + 3 * m * m * t * b + 3 * m * t * t * c + t * t * t * d; }
```
