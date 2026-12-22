# lokianimasyon.js — poz_dalis() (satır 648)

[← lokianimasyon.js](index.md) · [← Master](../../wiki.md)

```javascript
// H\u0131zla al\u00e7al\u0131\u015f: ba\u015f\u0131 a\u015fa\u011f\u0131 dal\u0131\u015f, kollar geride
function poz_dalis(d)
{
    var P = bosPoz();
    var k = sinirla((-d.vy - DALIS_ESIK) / 0.6, 0, 1);

    P.arx = 100 + 40 * k;
    P.kom = 0;
    P.hx = -(P.arx * 0.55);
    P.rax = -10;
    P.lax = -10;
    P.raz = 9;
    P.laz = 9;
    P.rlx = -5 + 2 * sn(d.t * 0.8);
    P.llx = -5 - 2 * sn(d.t * 0.8);
    P.by = 1.2 * sn(d.t * 2.0);
    P.ary = 8 * sn(d.t * 0.1);

    return P;
}
```
