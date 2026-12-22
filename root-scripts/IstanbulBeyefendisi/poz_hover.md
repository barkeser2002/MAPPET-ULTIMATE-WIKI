# IstanbulBeyefendisi.js — poz_hover() (satır 549)

[← IstanbulBeyefendisi.js](index.md) · [← Master](../../wiki.md)

```javascript
// Havada sakinlik: dik, eller arkada, hafif sallanis
function poz_hover(d)
{
    var P = bosPoz();

    P.ka = 1;
    P.ay = 1.2 * sn(d.t * 0.04);
    P.arx = -2 + 1.0 * sn(d.t * 0.035);
    P.kom = 0.5;
    P.hx = -3 + 1.5 * sn(d.t * 0.03);
    P.hy = 8 * sn(d.t * 0.02);
    P.hz = 2 * sn(d.t * 0.025);
    P.rlx = -6 + 2 * sn(d.t * 0.04 + 2);
    P.llx = 4 + 2 * sn(d.t * 0.04 + 3);
    P.rlz = 3;
    P.llz = 3;
    P.by = 1.5 * sn(d.t * 0.03);
    P.bz = 1.0 * sn(d.t * 0.025);

    return P;
}
```
