# animasyonamasyali.js — poz_kalkis() (satır 630)

[← animasyonamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
// Kalkış: eller arkadan açılır, Doom yükselmeye başlar
function poz_kalkis(d, u)
{
    var P = bosPoz();
    var e = yumusat(u);

    P.ka = 1 - e;
    P.ay = -2 * (1 - e) + 1.8 * sn(u * Math.PI);
    P.arx = -3 * e;
    P.kom = 0.5;
    P.hx = -10 * e;
    P.rax = -4 * e;
    P.lax = -4 * e;
    P.raz = 34 * e;
    P.laz = 34 * e;
    P.rlx = -8 * e;
    P.llx = -8 * e;
    P.rlz = 4;
    P.llz = 4;

    return P;
}
```
