# IstanbulBeyefendisi.js — poz_ziplama() (satır 715)

[← IstanbulBeyefendisi.js](index.md) · [← Master](../../wiki.md)

```javascript
// Sicrama: bir eliyle sapkasini tutar
function poz_ziplama(d)
{
    var P = bosPoz();

    sapkaTut(P, false);
    P.arx = 4;
    P.kom = 0.4;
    P.ay = 0.4;
    P.hx = -6;
    P.rlx = 20;
    P.llx = -15;
    P.rlz = 3;
    P.llz = 3;

    return P;
}
```
