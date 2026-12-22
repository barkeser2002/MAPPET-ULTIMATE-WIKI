# lokipaket.js — poz_inis() (satır 654)

[← lokipaket.js](index.md) · [← Master](../../wiki.md)

```javascript
// Kahraman inisi (u: 0..1): bir diz onde, bir bacak arkada, yumruk yerde, bas egik
function poz_inis(d, u)
{
    var P = bosPoz();
    var w = yamuk(u, 0.1, 0.72);

    P.ay = -7 * w;
    P.arx = 20 * w;
    P.bx = 8 * w;
    P.hx = 26 * w;
    P.rax = 38 * w;
    P.raz = 12 * w;
    P.lax = -30 * w;
    P.laz = 22 * w;
    P.llx = 70 * w;
    P.llz = 4 * w;
    P.rlx = -38 * w;
    P.rlz = 3 * w;

    return P;
}
```
