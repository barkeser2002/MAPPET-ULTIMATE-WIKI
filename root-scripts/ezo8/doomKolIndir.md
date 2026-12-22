# ezo8.js — doomKolIndir() (satır 926)

[← ezo8.js](index.md) · [← Master](../../wiki.md)

```javascript
function doomKolIndir(t) {
    var P = bosPoz();

    var kalan = 1 - yumusat(t);

    P.rax = 170 * kalan;
    P.raz = 4 * kalan;
    P.ray = 0;

    P.bx = 12 * kalan;
    P.by = 14 * kalan;
    P.hx = 12 * kalan;

    P.lax = 28 * kalan;
    P.laz = 15 * kalan;

    return P;
}
```
