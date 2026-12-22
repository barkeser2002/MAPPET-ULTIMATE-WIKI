# animasyonamasyali.js — poz_hover() (satır 503)

[← animasyonamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
// Doom levitasyonu: yavaş süzülme, açık eller
function poz_hover(d)
{
    var P = bosPoz();
    var b = sn(d.t * 0.05);

    P.ay = 1.6 * b;
    P.arx = -3 + 1.5 * sn(d.t * 0.04);
    P.kom = 0.5;
    P.hx = -6 + 2 * sn(d.t * 0.035 + 1);
    P.hy = 12 * sn(d.t * 0.025);
    P.rax = -4 + 3 * b;
    P.lax = -4 + 3 * sn(d.t * 0.05 + 1);
    P.raz = 26 + 5 * sn(d.t * 0.05);
    P.laz = 26 + 5 * sn(d.t * 0.05 + 1.2);
    P.rlx = -9 + 3 * sn(d.t * 0.045 + 2);
    P.llx = -4 + 3 * sn(d.t * 0.045 + 3);
    P.rlz = 3;
    P.llz = 3;
    P.bz = 1.2 * sn(d.t * 0.03);

    return P;
}
```
