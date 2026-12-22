# animasyonamasyali.js — poz_kosu() (satır 438)

[← animasyonamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
// Hücum koşusu: öne eğik, eller arkada, uzun adımlar
function poz_kosu(d)
{
    var P = bosPoz();
    var s = sn(d.faz);
    var amp = sinirla(d.vs / 0.3, 0.8, 1.2);

    P.ka = 1;
    P.rax = -8;
    P.lax = -8;
    P.arx = 18;
    P.kom = 0.9;
    P.rlx = 44 * amp * s + 4;
    P.llx = -44 * amp * s + 4;
    P.rlz = 2;
    P.llz = 2;
    P.by = 6 * amp * s;
    P.hy = -3 * s;
    P.hx = -14;
    P.arz = 2 * s;
    P.bz = 1.5 * s;
    P.ay = 1.5 * Math.abs(Math.cos(d.faz)) - 0.6;

    return P;
}
```
