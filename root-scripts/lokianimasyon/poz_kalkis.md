# lokianimasyon.js — poz_kalkis() (satır 669)

[← lokianimasyon.js](index.md) · [← Master](../../wiki.md)

```javascript
// Kalk\u0131\u015f: kollar s\u00fcz\u00fclerek a\u00e7\u0131l\u0131r, ayaklar yerden kesilir
function poz_kalkis(d, u)
{
    var P = bosPoz();
    var e = yumusat(u);

    P.ka = 0.55 * (1 - e);
    P.ay = -1.8 * (1 - e) + 2.0 * sn(u * Math.PI);
    P.arx = -2 * e;
    P.kom = 0.5;
    P.hx = -8 * e;
    P.hz = 5 * (1 - e);
    P.rax = 30 * e;
    P.lax = 30 * e;
    P.raz = 34 * e;
    P.laz = 34 * e;
    P.ary = 18 * sn(u * Math.PI);
    P.rlx = -9 * e;
    P.llx = -9 * e;
    P.rlz = 4;
    P.llz = 4;

    return P;
}
```
