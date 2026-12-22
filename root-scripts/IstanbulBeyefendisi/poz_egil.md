# IstanbulBeyefendisi.js — poz_egil() (satır 512)

[← IstanbulBeyefendisi.js](index.md) · [← Master](../../wiki.md)

```javascript
// Nazik egilme: hafif one egik, eller arkada
function poz_egil(d)
{
    var P = bosPoz();
    var s = sn(d.t * 0.04);

    P.ka = 1;
    P.arx = 10;
    P.kom = 0.8;
    P.ay = -0.9 + 0.1 * s;
    P.hx = 6 + 0.8 * s;
    P.hy = 8 * sn(d.t * 0.017);
    P.hz = 2 * sn(d.t * 0.03);
    P.rlx = 3;
    P.llx = -1;
    P.rlz = 2;
    P.llz = 2;
    P.by = 1.2 * s;

    return P;
}
```
