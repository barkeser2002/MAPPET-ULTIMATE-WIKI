# IstanbulBeyefendisi.js — poz_slam() (satır 670)

[← IstanbulBeyefendisi.js](index.md) · [← Master](../../wiki.md)

```javascript
// BEYEFENDI SELAMI (u: 0..1): yere inince kendine gelir, eli gogsunde derin selam, sonra dogrulur
function poz_slam(d, u)
{
    var T = poz_bekle(d);
    var B = bosPoz();

    B.ka = 1;
    B.arx = 38;
    B.kom = 1;
    B.hx = 12;
    B.by = -2;
    B.rax = 100;
    B.ray = 60;
    B.raz = -10;
    B.rlx = -2;
    B.llx = 2;
    B.rlz = 3;
    B.llz = 3;
    B.ay = -0.3;

    if (u < 0.45) return pozKarisim(T, B, yumusat(u / 0.45));
    if (u < 0.7) return B;

    return pozKarisim(B, T, yumusat((u - 0.7) / 0.3));
}
```
