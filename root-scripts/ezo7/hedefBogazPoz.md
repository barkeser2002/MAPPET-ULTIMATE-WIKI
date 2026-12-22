# ezo7.js — hedefBogazPoz() (satır 802)

[← ezo7.js](index.md) · [← Master](../../wiki.md)

```javascript
function hedefBogazPoz(t, gecis) {
    var P = bosPoz();

    var k = yumusat(gecis);
    var a = Math.sin(t * CONFIG.struggleHizi);
    var b = Math.cos(t * CONFIG.struggleHizi * 1.25);

    P.rax = 64 * k + a * 7;
    P.lax = 64 * k - a * 7;

    P.ray = 11 * k + b * 4;
    P.lay = -11 * k - b * 4;

    P.raz = 16 * k + a * 4;
    P.laz = 16 * k - a * 4;

    P.bx = -7 * k + b * 2;
    P.by = a * 1.8;
    P.bz = b * 1.5;

    P.hx = -8 * k + a * 4;
    P.hy = b * 7;
    P.hz = a * 4;

    P.rlx = 15 * k + a * 12;
    P.llx = 15 * k - a * 12;

    P.rly = b * 4;
    P.lly = -b * 4;

    P.rlz = 5 * k + a * 4;
    P.llz = -5 * k - a * 4;

    P.ay = -0.8 * k;

    return P;
}
```
