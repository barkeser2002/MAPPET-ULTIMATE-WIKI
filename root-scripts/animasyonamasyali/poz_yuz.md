# animasyonamasyali.js — poz_yuz() (satır 737)

[← animasyonamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function poz_yuz(d)
{
    var P = bosPoz();
    var s = sn(d.faz);

    P.arx = 58;
    P.kom = 0;
    P.hx = -36;
    P.rax = 70 * s;
    P.lax = -70 * s;
    P.raz = 14;
    P.laz = 14;
    P.rlx = 18 * sn(2 * d.faz);
    P.llx = -18 * sn(2 * d.faz);
    P.ay = 0.5 * sn(d.t * 0.1);

    return P;
}
```
