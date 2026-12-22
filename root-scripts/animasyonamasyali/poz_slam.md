# animasyonamasyali.js — poz_slam() (satır 653)

[← animasyonamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
// ÇAKILIŞ: süper kahraman inişi (u: 0..1). Diz çök, yumruk yerde, sonra heybetle ayağa kalk
function poz_slam(d, u)
{
    var C = bosPoz();
    var yol = (u < 0.25) ? yumusat(u / 0.25) : 1;
    var titre = (u >= 0.25 && u < 0.55) ? 1 : 0;

    C.ay = -3.2 * yol + titre * 0.35 * sn(d.t * 2.6);
    C.arx = 28 * yol;
    C.kom = 0.2;
    C.hx = 20 * yol;
    C.by = -6 * yol;
    C.bz = titre * 1.4 * sn(d.t * 2.2);
    C.rax = 62 * yol;
    C.raz = 6 * yol;
    C.lax = -28 * yol;
    C.laz = 14 * yol;
    C.rlx = -42 * yol;
    C.rlz = 6 * yol;
    C.llx = 38 * yol;
    C.llz = 16 * yol;

    if (u < 0.55) return C;

    // Ayağa kalkış: çömelmeden Doom duruşuna
    return pozKarisim(C, poz_bekle(d), yumusat((u - 0.55) / 0.45));
}
```
