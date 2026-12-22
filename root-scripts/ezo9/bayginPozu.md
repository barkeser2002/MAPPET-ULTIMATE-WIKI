# ezo9.js — bayginPozu() (satır 484)

[← ezo9.js](index.md) · [← Master](../../wiki.md)

```javascript
function bayginPozu(t) {
    var P = bosPoz();
    P.tb = 1;
    var k = easeOut(sinirla(t / 0.2, 0, 1));
    P.ay  = lerp(0, -2.0, k);
    P.bx  = lerp(0, -90, k);
    P.hx  = lerp(0, -20, k);
    P.rax = lerp(0, -40, k);
    P.raz = lerp(0, 25, k);
    P.lax = lerp(0, 40, k);
    P.laz = lerp(0, 25, k);
    P.rlx = lerp(0, 10, k);
    P.llx = lerp(0, -10, k);
    return P;
}
```
