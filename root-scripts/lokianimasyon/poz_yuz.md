# lokianimasyon.js — poz_yuz() (satır 806)

[← lokianimasyon.js](index.md) · [← Master](../../wiki.md)

```javascript
// Zarif kurba\u011falama y\u00fcz\u00fc\u015f
function poz_yuz(d)
{
    var P = bosPoz();
    var s = sn(d.faz);

    P.arx = 58;
    P.kom = 0;
    P.hx = -36;
    P.rax = 64 * s;
    P.lax = -64 * s;
    P.raz = 16;
    P.laz = 16;
    P.rlx = 18 * sn(2 * d.faz);
    P.llx = -18 * sn(2 * d.faz);
    P.ay = 0.5 * sn(d.t * 0.1);
    P.hz = 3 * s;

    return P;
}
```
