# lokianimasyon.js — poz_egil() (satır 491)

[← lokianimasyon.js](index.md) · [← Master](../../wiki.md)

```javascript
// Sinsi av: al\u00e7ak, kollar \u00f6nde ve a\u00e7\u0131k, av arayan tilki
function poz_egil(d)
{
    var P = bosPoz();
    var s = sn(d.t * 0.05);

    P.arx = 18;
    P.kom = 0.7;
    P.ay = -1.7 + 0.15 * s;
    P.hx = -13 + 1.2 * s;
    P.hy = 11 * sn(d.t * 0.021);
    P.hz = 4 * sn(d.t * 0.03);
    P.rax = 20 + 3 * s;
    P.lax = 16 - 3 * s;
    P.raz = 20;
    P.laz = 22;
    P.rlz = 10;
    P.llz = 10;
    P.rlx = 8;
    P.llx = -3;
    P.by = 2.5 * s;
    P.arz = 1.3 * s;

    return P;
}
```
