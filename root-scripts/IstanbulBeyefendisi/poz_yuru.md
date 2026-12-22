# IstanbulBeyefendisi.js — poz_yuru() (satır 464)

[← IstanbulBeyefendisi.js](index.md) · [← Master](../../wiki.md)

```javascript
// Olculu, agirbasli yuruyus: eller arkada
function poz_yuru(d)
{
    var P = bosPoz();
    var s = sn(d.faz);
    var amp = sinirla(d.vs / 0.2, 0.7, 1.05);

    P.ka = 1;
    P.arx = -1;
    P.kom = 1;
    P.rlx = 20 * amp * s;
    P.llx = -20 * amp * s;
    P.rlz = 2;
    P.llz = 2;
    P.rax = -1.5 * s;
    P.lax = 1.5 * s;
    P.by = 2 * amp * s;
    P.bz = 0.8 * s;
    P.hz = 0.8 * sn(d.faz * 0.5);
    P.hy = 2 * s;
    P.hx = -3;
    P.ay = Math.abs(Math.cos(d.faz)) * 0.25 - 0.1;

    return P;
}
```
