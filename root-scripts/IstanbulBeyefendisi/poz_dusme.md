# IstanbulBeyefendisi.js — poz_dusme() (satır 733)

[← IstanbulBeyefendisi.js](index.md) · [← Master](../../wiki.md)

```javascript
// Dusus: sapkasini tutar, sakin
function poz_dusme(d)
{
    var P = bosPoz();

    sapkaTut(P, true);
    P.rlx = -5;
    P.llx = -2;
    P.rlz = 4;
    P.llz = 4;
    P.hx = -3;
    P.arz = 2 * sn(d.t * 0.3);
    P.by = 0.8 * sn(d.t * 1.4);

    return P;
}
```
