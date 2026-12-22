# lokianimasyon.js — poz_inis() (satır 740)

[← lokianimasyon.js](index.md) · [← Master](../../wiki.md)

```javascript
// Yumu\u015fak ini\u015f (u: 0..1): k\u0131vrak, hafif ayakla yere basar
function poz_inis(d, u)
{
    var P = bosPoz();
    var dip = sn(u * Math.PI);

    P.ka = 0.3 + 0.25 * u;
    P.ay = -1.6 * dip;
    P.arx = 7 * dip;
    P.kom = 0.8;
    P.hx = -3 * dip;
    P.hz = 5 * u;
    P.raz = 22 * (1 - u);
    P.laz = 22 * (1 - u);
    P.rlx = 11 * dip;
    P.llx = 6 * dip;
    P.rlz = 6 * dip;
    P.llz = 4 * dip;

    return P;
}
```
