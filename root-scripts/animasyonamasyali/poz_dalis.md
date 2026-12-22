# animasyonamasyali.js — poz_dalis() (satır 610)

[← animasyonamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
// Hızla alçalış: başı aşağı dalış
function poz_dalis(d)
{
    var P = bosPoz();
    var k = sinirla((-d.vy - DALIS_ESIK) / 0.6, 0, 1);

    P.arx = 100 + 40 * k;
    P.kom = 0;
    P.hx = -(P.arx * 0.55);
    P.rax = 160;
    P.lax = 160;
    P.raz = 4;
    P.laz = 4;
    P.rlx = -4 + 2 * sn(d.t * 0.8);
    P.llx = -4 - 2 * sn(d.t * 0.8);
    P.by = 1.0 * sn(d.t * 2.0);

    return P;
}
```
