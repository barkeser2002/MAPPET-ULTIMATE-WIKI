# KaranlikKollar.js — kolYaricap() (satır 219)

[← KaranlikKollar.js](index.md) · [← Master](../../wiki.md)

```javascript
// Kolun t (0..1) noktasındaki yarıçapı: omuzda kalın, dirsek yakınında kas şişliği, bilekte ince
function kolYaricap(t)
{
    var taban = KOL_SPIRAL_YARICAP * (1 - 0.5 * t);
    var kas = 1 + 0.35 * Math.exp(-Math.pow((t - 0.3) / 0.14, 2));
    var giris = Math.min(1, 0.5 + 2.5 * t);   // omuzda yumuşak başlangıç

    return taban * kas * giris * KOL_KALINLIK;
}
```
