# ezo3.js — pozSarj() (satır 717)

[← ezo3.js](index.md) · [← Master](../../wiki.md)

```javascript
function pozSarj(t) {
    var P = bosPoz();

    var dalga1 = Math.sin(t * 0.32);
    var dalga2 = Math.cos(t * 0.21);

    P.raz = 155 + dalga1 * 2.5;
    P.rax = 35 + dalga2 * 3;
    P.ray = -8 + dalga1 * 4;

    P.bx = -5 + dalga2 * 1.8;
    P.by = -4 + dalga1 * 1.5;
    P.hx = -8 + dalga2 * 2;
    P.hy = 3 + dalga1 * 2;

    P.lax = 8 + dalga1 * 3;
    P.laz = -14 + dalga2 * 3;

    P.rlx = -5 + dalga2 * 2;
    P.llx = 5 - dalga2 * 2;

    return P;
}
```
