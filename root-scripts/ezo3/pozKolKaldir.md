# ezo3.js — pozKolKaldir() (satır 692)

[← ezo3.js](index.md) · [← Master](../../wiki.md)

```javascript
function pozKolKaldir(t) {
    var P = bosPoz();
    var k = yumusat(t);

    P.raz = 155 * k;
    P.rax = 35 * k;
    P.ray = -8 * k;

    P.bx = -5 * k;
    P.by = -4 * k;
    P.hx = -8 * k;
    P.hy = 3 * k;

    P.lax = 8 * k;
    P.laz = -14 * k;

    P.rlx = -5 * k;
    P.llx = 5 * k;

    return P;
}
```
