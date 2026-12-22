# ezo8.js — oturmaPozu() (satır 849)

[← ezo8.js](index.md) · [← Master](../../wiki.md)

```javascript
function oturmaPozu(t) {
    var P = bosPoz();

    var breath = Math.sin(t * 0.22);
    var head = Math.sin(t * 0.16);

    // Gövde geriye eğilir.

    P.bx = -12 + breath * 1.5;
    P.by = breath * 1.5;
    P.bz = 2;

    P.ay = -3.2;

    // Kafa aşağı iner, yavaşça toparlanır.

    P.hx = 8 + head * 2;
    P.hy = -4 + head * 3;
    P.hz = 3;

    // Kollar gövdenin önüne gelir.

    P.rax = 52 + breath * 3;
    P.lax = 52 - breath * 3;

    P.ray = 8;
    P.lay = -8;

    P.raz = 14;
    P.laz = -14;

    // Bacaklar oturma pozisyonuna gelir.

    P.rlx = 82;
    P.llx = 82;

    P.rly = 4;
    P.lly = -4;

    P.rlz = 3;
    P.llz = -3;

    return P;
}
```
