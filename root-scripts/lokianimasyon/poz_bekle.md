# lokianimasyon.js — poz_bekle() (satır 394)

[← lokianimasyon.js](index.md) · [← Master](../../wiki.md)

```javascript
// Kibirli tilki duru\u015fu: a\u011f\u0131rl\u0131k tek bacakta, ba\u015f yana yat\u0131k, alayc\u0131 s\u00fczme, arada zarif el jesti
function poz_bekle(d)
{
    var P = bosPoz();
    var s = sn(d.t * 0.045);
    var j = darbe(d.t * 0.019, 10);          // nadir, k\u0131sa el jesti
    var bak = darbe(d.t * 0.013 + 1.2, 14);  // ani yan bak\u0131\u015f

    P.ay = 0.25 * s;
    P.arx = -1.5 + 0.6 * sn(d.t * 0.045 + 0.4);
    P.kom = 1;
    P.arz = 2.2 + 0.7 * s;
    P.bz = -1.6 - 0.5 * s;
    P.by = 2 * sn(d.t * 0.02);
    P.hx = -3 + 1.0 * sn(d.t * 0.04);
    P.hz = 5 + 2 * sn(d.t * 0.03);
    P.hy = 12 * sn(d.t * 0.014) + 16 * bak;
    P.rlx = -4;
    P.llx = 5;
    P.rlz = 5;
    P.llz = 3;

    if (TABAN_IDLE)
    {
        P.tb = 1;
        P.laz = 1.2 * s;
        P.raz = 1.2 * s;
        P.lax = 50 * j;
    }
    else
    {
        P.ka = 0.55;
        P.raz = 3 + 0.8 * s;
        P.laz = 4 + 10 * j;
        P.lax = 8 + 50 * j;
        P.lay = 22 * j;
    }

    return P;
}
```
