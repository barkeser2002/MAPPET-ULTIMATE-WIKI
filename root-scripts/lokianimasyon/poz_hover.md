# lokianimasyon.js — poz_hover() (satır 534)

[← lokianimasyon.js](index.md) · [← Master](../../wiki.md)

```javascript
// Sei\u00f0r b\u00fcy\u00fcs\u00fc: s\u00fcz\u00fclme, kollar a\u00e7\u0131k, ellerde d\u00f6nen sihir
function poz_hover(d)
{
    var P = bosPoz();
    var b = sn(d.t * 0.05);

    P.ay = 1.7 * b;
    P.arx = -2 + 1.5 * sn(d.t * 0.04);
    P.kom = 0.5;
    P.hx = -8 + 2 * sn(d.t * 0.035 + 1);
    P.hy = 10 * sn(d.t * 0.025);
    P.hz = 4 * sn(d.t * 0.03);
    P.rax = 30 + 9 * sn(d.t * 0.07);
    P.lax = 30 + 9 * sn(d.t * 0.07 + 1.5);
    P.raz = 34 + 4 * sn(d.t * 0.05);
    P.laz = 34 + 4 * sn(d.t * 0.05 + 1.2);
    P.ray = 24 * sn(d.t * 0.09);
    P.lay = -24 * sn(d.t * 0.09 + 1);
    P.rlx = -10 + 3 * sn(d.t * 0.045 + 2);
    P.llx = -5 + 3 * sn(d.t * 0.045 + 3);
    P.rlz = 3;
    P.llz = 3;
    P.bz = 1.5 * sn(d.t * 0.03);
    P.by = 3 * sn(d.t * 0.04);

    return P;
}
```
