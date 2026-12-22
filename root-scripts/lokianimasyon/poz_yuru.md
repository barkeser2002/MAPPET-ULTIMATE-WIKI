# lokianimasyon.js — poz_yuru() (satır 435)

[← lokianimasyon.js](index.md) · [← Master](../../wiki.md)

```javascript
// Sal\u0131na sal\u0131na y\u00fcr\u00fcy\u00fc\u015f: uzun ad\u0131mlar, kal\u00e7a sallan\u0131\u015f\u0131, kibirli omuz
function poz_yuru(d)
{
    var P = bosPoz();
    var s = sn(d.faz);
    var amp = sinirla(d.vs / 0.2, 0.7, 1.1);

    P.ka = 0.6;
    P.arx = -1;
    P.kom = 1;
    P.rlx = 27 * amp * s;
    P.llx = -27 * amp * s;
    P.rlz = 2;
    P.llz = 2;
    P.rax = -6 * s;
    P.lax = 6 * s;
    P.by = 5 * amp * s;
    P.bz = 2.4 * s;
    P.hz = 4 * sn(d.faz * 0.5);
    P.hy = -3 * s;
    P.hx = -3;
    P.arz = 2.2 * s;
    P.ay = Math.abs(Math.cos(d.faz)) * 0.7 - 0.3;

    return P;
}
```
