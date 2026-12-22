# IstanbulBeyefendisi.js — poz_yukselis() (satır 614)

[← IstanbulBeyefendisi.js](index.md) · [← Master](../../wiki.md)

```javascript
// Hizla yukselis: bir eliyle sapkasini tutar
function poz_yukselis(d)
{
    var P = bosPoz();

    sapkaTut(P, true);
    P.arx = -2;
    P.kom = 0;
    P.ay = 1.0;
    P.hx = -12;
    P.rlx = -4;
    P.llx = -6;
    P.rlz = 1;
    P.llz = 1;
    P.by = 1.0 * sn(d.t * 1.8);
    P.bz = 0.7 * sn(d.t * 2.2);

    return P;
}
```
