# IstanbulBeyefendisi.js — poz_ucus() (satır 571)

[← IstanbulBeyefendisi.js](index.md) · [← Master](../../wiki.md)

```javascript
// Akici suzulus: dik, eller arkada, hiza gore yatma, virajda yana yatma
function poz_ucus(d)
{
    var P = bosPoz();
    var k = sinirla(d.vs / 0.55, 0, 1);
    var lean = 6 + 22 * k + sinirla(-d.vy * 70, -10, 10);

    P.ka = 1;
    P.arx = lean;
    P.kom = 0.35;
    P.hx = -lean * 0.8;
    P.rlx = -2 + 2 * sn(d.t * 0.2);
    P.llx = -2 - 2 * sn(d.t * 0.2);
    P.rlz = 2;
    P.llz = 2;
    P.ay = 0.3 * sn(d.t * 0.1);
    P.by = 1.2 * sn(d.t * 0.07);
    P.arz = sinirla(d.dyaw * 2.5, -25, 25) * (0.4 + 0.6 * k) * SGN_BANK;

    return P;
}
```
