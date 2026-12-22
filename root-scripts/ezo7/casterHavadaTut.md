# ezo7.js — casterHavadaTut() (satır 777)

[← ezo7.js](index.md) · [← Master](../../wiki.md)

```javascript
function casterHavadaTut(t) {
    var P = bosPoz();

    var a = Math.sin(t * 0.2);

    P.lax = CONFIG.kolYukselmeAcisi + a * 1.5;
    P.lay = a * 1.5;
    P.laz = 8 + Math.cos(t * 0.2) * 1.5;

    P.rax = 15 + a;
    P.ray = 2;
    P.raz = -8;

    P.bx = 10 + a;
    P.by = 11 + Math.cos(t * 0.2);
    P.hx = 9 + a;

    return P;
}
```
