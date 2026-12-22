# ezo7.js — hedefHavadaPoz() (satır 840)

[← ezo7.js](index.md) · [← Master](../../wiki.md)

```javascript
function hedefHavadaPoz(t) {
    var P = bosPoz();

    var a = Math.sin(t * 0.39);
    var b = Math.cos(t * 0.52);
    var c = Math.sin(t * 0.68);

    P.rax = 70 + a * 17;
    P.lax = 70 - a * 17;

    P.ray = 13 + b * 9;
    P.lay = -13 - b * 9;

    P.raz = 18 + c * 10;
    P.laz = 18 - c * 10;

    P.bx = -8 + b * 3;
    P.by = a * 2.5;
    P.bz = c * 3;

    P.hx = -9 + a * 6;
    P.hy = b * 8;
    P.hz = c * 6;

    P.rlx = 17 * a;
    P.llx = -17 * a;

    P.rly = 7 * b;
    P.lly = -7 * b;

    P.rlz = 8 * c;
    P.llz = -8 * c;

    P.ay = -1.2 + Math.abs(a) * 0.6;

    return P;
}
```
