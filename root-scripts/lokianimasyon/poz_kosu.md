# lokianimasyon.js — poz_kosu() (satır 462)

[← lokianimasyon.js](index.md) · [← Master](../../wiki.md)

```javascript
// K\u0131vrak sprint: \u00f6ne e\u011fik, kollar savrulur
function poz_kosu(d)
{
    var P = bosPoz();
    var s = sn(d.faz);
    var amp = sinirla(d.vs / 0.3, 0.8, 1.2);

    P.ka = 0.15;
    P.rax = 46 * amp * s;
    P.lax = -46 * amp * s;
    P.raz = 5;
    P.laz = 5;
    P.arx = 17;
    P.kom = 0.9;
    P.rlx = 46 * amp * s + 4;
    P.llx = -46 * amp * s + 4;
    P.rlz = 2;
    P.llz = 2;
    P.by = -7 * amp * s;
    P.hy = 3 * s;
    P.hx = -13;
    P.hz = 3 * s;
    P.arz = 2.5 * s;
    P.bz = 1.5 * s;
    P.ay = 1.6 * Math.abs(Math.cos(d.faz)) - 0.6;

    return P;
}
```
