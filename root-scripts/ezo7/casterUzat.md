# ezo7.js — casterUzat() (satır 707)

[← ezo7.js](index.md) · [← Master](../../wiki.md)

```javascript
function casterUzat(t) {
    var P = bosPoz();
    var k = yumusat(t);

    P.lax = CONFIG.kolAcisi * k;
    P.lay = -7 * k;
    P.laz = 30 * k;

    P.rax = 9 * k;
    P.ray = 2 * k;
    P.raz = -8 * k;

    P.bx = -5 * k;
    P.by = 3 * k;
    P.hx = -5 * k;
    P.hy = 2 * k;

    P.llx = 3 * k;
    P.rlx = -3 * k;

    return P;
}
```
