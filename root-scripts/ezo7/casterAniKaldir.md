# ezo7.js — casterAniKaldir() (satır 755)

[← ezo7.js](index.md) · [← Master](../../wiki.md)

```javascript
function casterAniKaldir(t) {
    var P = bosPoz();
    var k = yumusat(t);

    P.lax = lerp(CONFIG.kolAcisi, CONFIG.kolYukselmeAcisi, k);
    P.lay = lerp(-7, 0, k);
    P.laz = lerp(30, 8, k);

    P.rax = lerp(9, 15, k);
    P.ray = 2;
    P.raz = -8;

    P.bx = lerp(-5, 10, k);
    P.by = lerp(3, 11, k);
    P.hx = lerp(-5, 9, k);
    P.hy = lerp(2, -3, k);

    P.rax += Math.sin(t * 0.4) * 1.5;

    return P;
}
```
