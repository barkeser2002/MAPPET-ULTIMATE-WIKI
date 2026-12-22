# IstanbulBeyefendisi.js — poz_inis() (satır 696)

[← IstanbulBeyefendisi.js](index.md) · [← Master](../../wiki.md)

```javascript
// Yumusak inis (u: 0..1): hafifce diz kirip yere basar
function poz_inis(d, u)
{
    var P = bosPoz();
    var dip = sn(u * Math.PI);

    P.ka = 1;
    P.ay = -0.9 * dip;
    P.arx = 3 * dip;
    P.kom = 0.9;
    P.hx = -2;
    P.rlx = 6 * dip;
    P.llx = 3 * dip;
    P.rlz = 3;
    P.llz = 3;

    return P;
}
```
