# lokipaket.js — poz_selam() (satır 676)

[← lokipaket.js](index.md) · [← Master](../../wiki.md)

```javascript
// Loki selami (u: 0..1): sag el goguste capraz, sol el arkada, hafif egilme
function poz_selam(d, u)
{
    var P = bosPoz();
    var w = yamuk(u, 0.25, 0.72);

    P.ay = -1.0 * w;
    P.arx = 28 * w;
    P.hx = -6 * w;
    P.rax = 82 * w + 6 * sn(u * 9) * w;
    P.ray = -52 * SGN_KOL_Y * w;
    P.lax = -34 * w;
    P.laz = -10 * w;
    P.rlx = 8 * w;
    P.llx = -6 * w;

    return P;
}
```
