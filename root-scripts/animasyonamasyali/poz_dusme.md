# animasyonamasyali.js — poz_dusme() (satır 720)

[← animasyonamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
// Serbest düşüş: dik, kollar hafif açık
function poz_dusme(d)
{
    var P = bosPoz();

    P.ka = 0.3;
    P.raz = 20 + 5 * sn(d.t * 0.5);
    P.laz = 20 + 5 * sn(d.t * 0.5 + 1);
    P.rlx = -6;
    P.llx = -6;
    P.rlz = 8;
    P.llz = 8;
    P.hx = -3;
    P.by = 0.8 * sn(d.t * 1.4);

    return P;
}
```
