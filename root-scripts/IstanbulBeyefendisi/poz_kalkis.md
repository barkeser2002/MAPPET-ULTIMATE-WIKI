# IstanbulBeyefendisi.js — poz_kalkis() (satır 651)

[← IstanbulBeyefendisi.js](index.md) · [← Master](../../wiki.md)

```javascript
// Kalkis: dik durusla, ayaklar yerden kesilir
function poz_kalkis(d, u)
{
    var P = bosPoz();
    var e = yumusat(u);

    P.ka = 1;
    P.ay = -1.0 * (1 - e) + 1.2 * sn(u * Math.PI);
    P.arx = -2 * e;
    P.kom = 0.5;
    P.hx = -6 * e;
    P.rlx = -6 * e;
    P.llx = -3 * e;
    P.rlz = 3;
    P.llz = 3;

    return P;
}
```
