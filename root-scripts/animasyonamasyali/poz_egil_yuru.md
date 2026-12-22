# animasyonamasyali.js — poz_egil_yuru() (satır 485)

[← animasyonamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function poz_egil_yuru(d)
{
    var P = poz_egil(d);
    var s = sn(d.faz);
    var amp = sinirla(d.vs / 0.1, 0.7, 1.1);

    P.rlx = 14 * amp * s + 6;
    P.llx = -14 * amp * s - 2;
    P.by = 4 * s;
    P.hy = -2 * s;
    P.rax = 2 * s;
    P.lax = -2 * s;
    P.ay = -1.2 + 0.4 * Math.abs(Math.cos(d.faz));

    return P;
}
```
