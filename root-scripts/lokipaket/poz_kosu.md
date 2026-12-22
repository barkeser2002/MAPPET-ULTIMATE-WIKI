# lokipaket.js — poz_kosu() (satır 577)

[← lokipaket.js](index.md) · [← Master](../../wiki.md)

```javascript
// Kosu: one egik, genis adimlar, kollar sallanir
function poz_kosu(d)
{
    var P = bosPoz();
    var s = sn(d.faz);
    var amp = sinirla(d.vs / 0.3, 0.8, 1.2);

    P.rlx = 52 * amp * s;
    P.llx = -52 * amp * s;
    P.rax = -62 * amp * s;
    P.lax = 62 * amp * s;
    P.raz = 10 + 4 * Math.abs(s);
    P.laz = 10 + 4 * Math.abs(s);
    P.arx = 16 + 2 * Math.cos(2 * d.faz);
    P.kom = 0.9;
    P.hx = -12;
    P.by = 8 * amp * s;
    P.hy = -4 * amp * s;
    P.bz = 2 * s;
    P.ay = 1.4 * Math.abs(Math.cos(d.faz)) - 0.5;

    return P;
}
```
