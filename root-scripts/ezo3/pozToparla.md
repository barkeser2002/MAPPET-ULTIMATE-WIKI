# ezo3.js — pozToparla() (satır 770)

[← ezo3.js](index.md) · [← Master](../../wiki.md)

```javascript
function pozToparla(t) {
    var P = bosPoz();
    var k = 1 - yumusat(t);

    P.raz = 48 * k;
    P.rax = 105 * k;
    P.ray = 2 * k;

    P.bx = 23 * k;
    P.by = 15 * k;
    P.bz = -4 * k;

    P.hx = 17 * k;
    P.hy = -5 * k;

    P.lax = 38 * k;
    P.lay = -8 * k;
    P.laz = 20 * k;

    P.rlx = 25 * k;
    P.llx = -16 * k;

    return P;
}
```
