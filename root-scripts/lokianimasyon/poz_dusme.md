# lokianimasyon.js — poz_dusme() (satır 785)

[← lokianimasyon.js](index.md) · [← Master](../../wiki.md)

```javascript
// Serbest d\u00fc\u015f\u00fc\u015f: k\u0131vrak, kollar a\u00e7\u0131k, bacaklar hafif b\u00fck\u00fck
function poz_dusme(d)
{
    var P = bosPoz();

    P.ka = 0.2;
    P.raz = 26 + 6 * sn(d.t * 0.5);
    P.laz = 26 + 6 * sn(d.t * 0.5 + 1);
    P.rax = 10;
    P.lax = 10;
    P.rlx = -7;
    P.llx = -3;
    P.rlz = 8;
    P.llz = 8;
    P.hx = -3;
    P.hz = 4;
    P.by = 1.0 * sn(d.t * 1.4);

    return P;
}
```
