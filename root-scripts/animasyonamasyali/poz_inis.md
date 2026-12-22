# animasyonamasyali.js — poz_inis() (satır 681)

[← animasyonamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
// Yumuşak iniş (u: 0..1): Doom süzülerek yere basar
function poz_inis(d, u)
{
    var P = bosPoz();
    var dip = sn(u * Math.PI);

    P.ka = 0.5 + 0.5 * u;
    P.ay = -1.8 * dip;
    P.arx = 8 * dip;
    P.kom = 0.8;
    P.hx = -4 * dip;
    P.raz = 18 * (1 - u);
    P.laz = 18 * (1 - u);
    P.rlx = 10 * dip;
    P.llx = 10 * dip;
    P.rlz = 6 * dip;
    P.llz = 6 * dip;

    return P;
}
```
