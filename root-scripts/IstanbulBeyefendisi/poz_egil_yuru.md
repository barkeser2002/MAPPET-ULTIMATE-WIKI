# IstanbulBeyefendisi.js — poz_egil_yuru() (satır 533)

[← IstanbulBeyefendisi.js](index.md) · [← Master](../../wiki.md)

```javascript
function poz_egil_yuru(d)
{
    var P = poz_egil(d);
    var s = sn(d.faz);
    var amp = sinirla(d.vs / 0.1, 0.7, 1.1);

    P.rlx = 11 * amp * s + 3;
    P.llx = -11 * amp * s - 1;
    P.by = 2.5 * s;
    P.hy = -2 * s;
    P.ay = -0.9 + 0.25 * Math.abs(Math.cos(d.faz));

    return P;
}
```
