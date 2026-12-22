# IstanbulBeyefendisi.js — poz_dalis() (satır 634)

[← IstanbulBeyefendisi.js](index.md) · [← Master](../../wiki.md)

```javascript
// Hizla alcalis: ters donerek dalis, bir eliyle sapkasini tutar
function poz_dalis(d)
{
    var P = bosPoz();
    var k = sinirla((-d.vy - DALIS_ESIK) / 0.6, 0, 1);

    sapkaTut(P, true);
    P.arx = 95 + 35 * k;
    P.kom = 0;
    P.hx = -(P.arx * 0.55);
    P.rlx = -4 + 1.5 * sn(d.t * 0.8);
    P.llx = -4 - 1.5 * sn(d.t * 0.8);
    P.by = 1.0 * sn(d.t * 2.0);

    return P;
}
```
