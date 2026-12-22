# animasyonamasyali.js — poz_bekle() (satır 378)

[← animasyonamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
// Doom duruşu: eller arkada, göğüs dik, çene havada, yavaş etrafı süzme
function poz_bekle(d)
{
    var P = bosPoz();
    var s = sn(d.t * 0.06);

    P.ay = 0.3 * s;
    P.arx = -2 + 0.8 * sn(d.t * 0.06 + 0.5);
    P.kom = 1;
    P.hx = -4 + 1.2 * sn(d.t * 0.05);
    P.hy = 8 * sn(d.t * 0.018);
    P.bz = 1.2 * sn(d.t * 0.035);
    P.arz = 1.0 * sn(d.t * 0.035 + 1);
    P.rlz = 6;
    P.llz = 6;
    P.rlx = -3;
    P.llx = -1;

    if (TABAN_IDLE)
    {
        P.tb = 1;
        P.raz = 1.2 * s;
        P.laz = 1.2 * s;
    }
    else
    {
        P.ka = 1;
        P.raz = 1.5 + 0.8 * s;
        P.laz = 1.5 + 0.8 * s;
    }

    return P;
}
```
