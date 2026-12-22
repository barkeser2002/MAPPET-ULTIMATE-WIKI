# simbiyort.js — aura() (satır 568)

[← simbiyort.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  AURA
// ---------------------------------------------------------------------
function aura(host, n, hot)
{
    var col = hot ? C_HOT : C_BASE;
    var pulse = 1.5 + Math.sin(n * 0.08) * 0.2;

    // 1) yerde dönen rün halkası
    var pts = 4 + QUALITY * 3;

    for (var i = 0; i < pts; i++)
    {
        var a = n * (hot ? 0.07 : 0.04) + i * (6.2832 / pts);

        cfx(host, Math.cos(a) * pulse, 0.08, Math.sin(a) * pulse, col);
    }

    // 2) yükselen sarmal
    var arms = hot ? 4 : 3;

    for (var m = 0; m < arms; m++)
    {
        var ang = n * (hot ? 0.25 : 0.15) + m * (6.2832 / arms);
        var h = ((n * 0.03) + m * 0.5) % 2.0;
        var r = 0.75 + Math.sin(n * 0.1 + m) * 0.12;

        fx(host, "witchMagic", Math.cos(ang) * r, h, Math.sin(ang) * r, 0, 0, 0, 0, 1);
    }

    // 3) omuzlardan kıvrılan siyah dokunaçlar
    tendrils(host, n, hot);

    // 4) duman telleri
    fx(host, "largesmoke", (Math.random() - 0.5) * 0.8, 0.2 + Math.random() * 1.6, (Math.random() - 0.5) * 0.8, 0, 0.02, 0, 0.01, 1);

    // 5) parlayan gözler
    eyes(host, hot);

    // 6) sıcak modda ek efektler
    if (hot)
    {
        fx(host, "dragonbreath", (Math.random() - 0.5) * 0.6, 0.1 + Math.random() * 1.8, (Math.random() - 0.5) * 0.6, 0, 0.04, 0, 0.02, 1);
        fx(host, "magicCrit", (Math.random() - 0.5) * 0.4, 1.7, (Math.random() - 0.5) * 0.4, 0, 0, 0, 0.1, 2);
    }

    // 7) periyodik nabız
    if (n % 20 === 0) burst(host, hot ? 0.6 : 0.35, 10);
}
```
