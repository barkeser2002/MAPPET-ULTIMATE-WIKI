# IstanbulBeyefendisi.js — poz_yuz() (satır 750)

[← IstanbulBeyefendisi.js](index.md) · [← Master](../../wiki.md)

```javascript
// Zarif yuzme
function poz_yuz(d)
{
    var P = bosPoz();
    var s = sn(d.faz);

    P.ka = 0;
    P.arx = 55;
    P.kom = 0;
    P.hx = -33;
    P.rax = 50 * s;
    P.lax = -50 * s;
    P.raz = 14;
    P.laz = 14;
    P.rlx = 14 * sn(2 * d.faz);
    P.llx = -14 * sn(2 * d.faz);
    P.ay = 0.4 * sn(d.t * 0.1);
    P.hz = 2 * s;

    return P;
}
```
