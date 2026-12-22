# ezo3.js — pozFirlat() (satır 743)

[← ezo3.js](index.md) · [← Master](../../wiki.md)

```javascript
function pozFirlat(t) {
    var P = bosPoz();
    var k = yumusat(t);

    P.raz = lerp(155, 48, k);
    P.rax = lerp(35, 105, k);
    P.ray = lerp(-8, 2, k);

    P.bx = lerp(-5, 23, k);
    P.by = lerp(-4, 15, k);
    P.bz = -4 * k;

    P.hx = lerp(-8, 17, k);
    P.hy = lerp(3, -5, k);

    P.lax = lerp(8, 38, k);
    P.lay = -8 * k;
    P.laz = lerp(-14, 20, k);

    P.rlx = lerp(-5, 25, k);
    P.llx = lerp(5, -16, k);

    return P;
}
```
