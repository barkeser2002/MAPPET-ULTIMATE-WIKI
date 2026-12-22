# TelekineziByPolat.js — hedefEfekti() (satır 161)

[← TelekineziByPolat.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](hedefEfekti-2.md)

```javascript
// Hedefin etrafinda: yorungede donen cift halka, yukselen cift sarmal, nabiz atan aura, kivilcimlar.
// Ilk 14 adimda ek olarak "yakalama" animasyonu: yerden yayilan sok dalgalari + yukselen sutun.
//  (cx, cy, cz) = hedefin govde merkezi
function hedefEfekti(world, cx, cy, cz, adim)
{
    var t = adim * 0.3;

    // 1) Iki yorunge halkasi, ters yonlerde donen kometler (kuyruklu)
    kometHalka(world, cx, cy, cz, 1.15, adet(3), 4, 0.55, t * 1.6, t * 0.4, 1);
    kometHalka(world, cx, cy, cz, 1.15, adet(3), 4, -0.55, -t * 1.6, -t * 0.4, -1);

    // 2) Yukselen cift sarmal (DNA gibi), asagi dogru sonen iz
    for (var s = 0; s < 2; s++)
    {
        var yuk = ((adim * 0.05 + s * 0.5) % 1) * 2.4 - 1.2;

        for (var q = 0; q < 4; q++)
        {
            var a = t * 2.2 + s * 3.14159 - q * 0.32;

            toz(world, s === 1 ? (q < 2 ? PARLAK : PEMBE) : (q === 0 ? PEMBE : (q < 3 ? KIRMIZI : KOYU_KIRMIZI)), cx + Math.cos(a) * 0.6, cy + yuk - q * 0.13, cz + Math.sin(a) * 0.6);
        }
    }

    // 3) Nabiz atan aura: yaricap sinuzle buyuyup kuculur
    var puls = 0.95 + Math.sin(adim * 0.22) * 0.18;

    kure(world, cx, cy, cz, puls, adet(4), KIRMIZI);
    kure(world, cx, cy, cz, puls * 0.8, adet(2), PEMBE);

    // 4) Her ~16 adimda bir kalp atisi gibi bir kabuk patlar
    if (adim % 16 === 0) kure(world, cx, cy, cz, 0.55, adet(14), PARLAK);

    // 5) Yukari suzulen kivilcimlar
    for (var e = 0; e < adet(3); e++)
    {
        toz(world, TON[e % TON.length], cx + (Math.random() * 2 - 1) * 0.7, cy - 1.0 + Math.random() * 2.0, cz + (Math.random() * 2 - 1) * 0.7);
    }
```
