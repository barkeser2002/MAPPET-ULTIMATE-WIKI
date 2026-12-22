# lokianimasyon.js — poz_egil_yuru() (satır 516)

[← lokianimasyon.js](index.md) · [← Master](../../wiki.md)

```javascript
function poz_egil_yuru(d)
{
    var P = poz_egil(d);
    var s = sn(d.faz);
    var amp = sinirla(d.vs / 0.1, 0.7, 1.1);

    P.rlx = 15 * amp * s + 8;
    P.llx = -15 * amp * s - 3;
    P.by = 5 * s;
    P.hy = -3 * s;
    P.rax = 20 + 5 * s;
    P.lax = 16 - 5 * s;
    P.ay = -1.7 + 0.45 * Math.abs(Math.cos(d.faz));

    return P;
}
```
