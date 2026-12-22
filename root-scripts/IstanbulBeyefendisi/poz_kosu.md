# IstanbulBeyefendisi.js — poz_kosu() (satır 490)

[← IstanbulBeyefendisi.js](index.md) · [← Master](../../wiki.md)

```javascript
// Telasli beyefendi: sol eliyle sapkasini tutar, tempolu adimlar
function poz_kosu(d)
{
    var P = bosPoz();
    var s = sn(d.faz);
    var amp = sinirla(d.vs / 0.3, 0.8, 1.15);

    sapkaTut(P, false);
    P.arx = 9;
    P.kom = 0.9;
    P.rlx = 38 * amp * s + 3;
    P.llx = -38 * amp * s + 3;
    P.rlz = 2;
    P.llz = 2;
    P.by = -4 * amp * s;
    P.hx = -8;
    P.hy = 2 * s;
    P.ay = 1.0 * Math.abs(Math.cos(d.faz)) - 0.4;

    return P;
}
```
