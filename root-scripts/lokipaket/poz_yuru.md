# lokipaket.js — poz_yuru() (satır 551)

[← lokipaket.js](index.md) · [← Master](../../wiki.md)

```javascript
// Yavas yuruyus: eller arkada, dik, olculu adimlar
function poz_yuru(d)
{
    var P = bosPoz();
    var s = sn(d.faz);
    var amp = sinirla(d.vs / 0.2, 0.7, 1.1);

    P.ka = 1;
    P.arx = -2;
    P.kom = 1;
    P.rlx = 22 * amp * s;
    P.llx = -22 * amp * s;
    P.rlz = 3;
    P.llz = 3;
    P.rax = 3 * s;
    P.lax = -3 * s;
    P.by = 3.5 * amp * s;
    P.hy = -2 * s;
    P.hx = -4;
    P.bz = 1.6 * s;
    P.arz = 1.5 * s;
    P.ay = Math.abs(Math.cos(d.faz)) * 0.6 - 0.2;

    return P;
}
```
