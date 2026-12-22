# ezo10.js — ikiElPozu() (satır 370)

[← ezo10.js](index.md) · [← Master](../../wiki.md)

```javascript
function ikiElPozu(t, firlatmaModu) {
    var P = bosPoz();
    P.tb = 1;

    if (!firlatmaModu) {
        var k = yumusat(t);
        P.rax = lerp(0, 162, k);
        P.ray = lerp(0, 14, k);
        P.raz = lerp(0, 20, k);
        P.lax = lerp(0, 162, k);
        P.lay = lerp(0, -14, k);
        P.laz = lerp(0, 20, k);
        P.hx  = lerp(0, -18, k);
        P.bx  = lerp(0, -6, k);
    } else {
        var kf = easeIn(t);
        P.rax = lerp(162, 74, kf);
        P.lax = lerp(162, 74, kf);
        P.bx  = lerp(-6, 20, kf);
        P.by  = lerp(0, 10, kf);
        P.hx  = lerp(-18, 14, kf);
    }
    return P;
}
```
