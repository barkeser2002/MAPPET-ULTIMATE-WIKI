# ezo8.js — dusmePozu() (satır 804)

[← ezo8.js](index.md) · [← Master](../../wiki.md)

```javascript
function dusmePozu(t) {
    var P = bosPoz();

    var a = Math.sin(t * 0.75);
    var b = Math.cos(t * 0.95);
    var c = Math.sin(t * 1.2);

    P.rax = 112 + a * 48;
    P.lax = 112 - a * 48;

    P.ray = 25 + b * 24;
    P.lay = -25 - b * 24;

    P.raz = 25 + c * 28;
    P.laz = -25 - c * 28;

    P.bx = -15 + b * 7;
    P.by = a * 7;
    P.bz = c * 8;

    P.hx = -16 + a * 13;
    P.hy = b * 20;
    P.hz = c * 12;

    P.rlx = 38 * a;
    P.llx = -38 * a;

    P.rly = 18 * b;
    P.lly = -18 * b;

    P.rlz = 20 * c;
    P.llz = -20 * c;

    P.ay = -2 + Math.abs(a) * 1.5;

    P.arx = 8 * b;
    P.arz = 6 * c;

    return P;
}
```
