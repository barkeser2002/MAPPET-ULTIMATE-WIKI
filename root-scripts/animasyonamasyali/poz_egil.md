# animasyonamasyali.js — poz_egil() (satır 464)

[← animasyonamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
// Pusu: alçak, öne eğik, bacaklar açık, avını gözleyen duruş
function poz_egil(d)
{
    var P = bosPoz();
    var s = sn(d.t * 0.05);

    P.ka = 1;
    P.arx = 14;
    P.kom = 0.8;
    P.ay = -1.2 + 0.15 * s;
    P.hx = -12 + 1.2 * s;
    P.hy = 5 * sn(d.t * 0.02);
    P.rlz = 9;
    P.llz = 9;
    P.rlx = 6;
    P.llx = -2;
    P.by = 2 * s;
    P.arz = 1.2 * s;

    return P;
}
```
