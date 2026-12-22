# lokianimasyon.js — poz_yukselis() (satır 624)

[← lokianimasyon.js](index.md) · [← Master](../../wiki.md)

```javascript
// H\u0131zla y\u00fckseli\u015f: bir kol g\u00f6ky\u00fcz\u00fcn\u00fc i\u015faret eder, g\u00f6vde dimdik, hafif burgu
function poz_yukselis(d)
{
    var P = bosPoz();

    P.arx = -3;
    P.kom = 0;
    P.ay = 1.2;
    P.ary = 14 * sn(d.t * 0.06);
    P.hx = -16;
    P.rax = 168;
    P.raz = 4;
    P.lax = -14;
    P.laz = 10;
    P.rlx = -6;
    P.llx = -9;
    P.rlz = 1;
    P.llz = 1;
    P.by = 1.4 * sn(d.t * 1.8);
    P.bz = 0.9 * sn(d.t * 2.2);

    return P;
}
```
