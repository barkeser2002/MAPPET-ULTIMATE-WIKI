# codemanbilgisayar.js — dokKaro() (satır 1543)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function dokKaro(A, x, y, s, ikon, r1, r2, aktif, act, t) {
    A.gr(x + 1, y, s - 2, s, r1, r2);
    A.r(x, y + 1, 1, s - 2, r1);
    A.r(x + s - 1, y + 1, 1, s - 2, r2);
    A.r(x + 1, y, s - 2, 1, 0x40ffffff);
    A.i(ikon, x + s / 2, y + s / 2, 0xffffffff);
    if (aktif) A.r(x + R(s / 2) - 3, y + s + 1, 6, 2, t.vurgu2);
    A.hov(x, y, s, s, 0x30ffffff);
    A.hit(x, y, s, s, act);
}
```
