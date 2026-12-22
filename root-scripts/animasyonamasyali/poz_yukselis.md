# animasyonamasyali.js — poz_yukselis() (satır 587)

[← animasyonamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
// Hızla yükseliş: roket duruşu
function poz_yukselis(d)
{
    var P = bosPoz();

    P.arx = -3;
    P.kom = 0;
    P.ay = 1.2;
    P.hx = -14;
    P.rax = -10;
    P.lax = -10;
    P.raz = 4;
    P.laz = 4;
    P.rlx = -7;
    P.llx = -7;
    P.rlz = 0;
    P.llz = 0;
    P.by = 1.2 * sn(d.t * 1.8);
    P.bz = 0.8 * sn(d.t * 2.2);

    return P;
}
```
