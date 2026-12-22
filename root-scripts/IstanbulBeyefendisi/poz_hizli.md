# IstanbulBeyefendisi.js — poz_hizli() (satır 593)

[← IstanbulBeyefendisi.js](index.md) · [← Master](../../wiki.md)

```javascript
// Hizli ucus: eller arkada, one yatik suzulus
function poz_hizli(d)
{
    var P = bosPoz();
    var k = sinirla((d.vs - 0.5) / 0.8, 0, 1);

    P.ka = 1;
    P.arx = 60 + 5 * k;
    P.kom = 0;
    P.hx = -46;
    P.by = 0.8 * sn(d.t * 1.7);
    P.bz = 0.6 * sn(d.t * 2.1);
    P.rlx = -3 + 1.5 * sn(d.t * 0.6);
    P.llx = -3 - 1.5 * sn(d.t * 0.6);
    P.rlz = 1;
    P.llz = 1;
    P.arz = sinirla(d.dyaw * 3.0, -35, 35) * SGN_BANK;

    return P;
}
```
