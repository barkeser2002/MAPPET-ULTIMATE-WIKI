# ezo7.js — casterTut() (satır 730)

[← ezo7.js](index.md) · [← Master](../../wiki.md)

```javascript
function casterTut(t) {
    var P = bosPoz();

    var a = Math.sin(t * 0.20);
    var b = Math.cos(t * 0.16);

    P.lax = CONFIG.kolAcisi + a * 2;
    P.lay = -7 + b * 2;
    P.laz = 30 + a * 2;

    P.rax = 9 + b;
    P.ray = 2;
    P.raz = -8;

    P.bx = -5 + b;
    P.by = 3 + a;
    P.hx = -5 + b;
    P.hy = 2 + a;

    P.llx = 3;
    P.rlx = -3;

    return P;
}
```
