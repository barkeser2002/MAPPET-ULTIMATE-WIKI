# zamankontrol.js — saatCiz() (satır 1626)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  Saat kadranı (sadece şifre ekranındaki süs)
// ---------------------------------------------------------------------
function saatCiz(B, cx, cy, r)
{
    var durdu = donduMu();
    var hizli = hizKademesi() > 0;
    var halka = durdu ? C_KIRMIZI : (hizli ? C_TURUNCU : C_CYAN);
    var t = 0;

    try { t = Number(B.dunya.getTime()) % 24000; } catch (err) {}

    for (var i = 0; i < 60; i++)
    {
        var a = i * Math.PI / 30;
        var x = Math.round(cx + Math.sin(a) * r);
        var y = Math.round(cy - Math.cos(a) * r);
        var buyuk = i % 5 === 0;

        B.g.rect(x - (buyuk ? 1 : 0), y - (buyuk ? 1 : 0), buyuk ? 2 : 1, buyuk ? 2 : 1, argb(buyuk ? C_ALTIN : halka, buyuk ? 255 : 150));
    }

    var saat = (t / 1000 + 6) % 24;
    var aSaat = (saat % 12) / 12 * 2 * Math.PI;
    var aDakika = (t % 1000) / 1000 * 2 * Math.PI;
    var k;

    for (k = 0; k <= r * 0.5; k++) B.g.rect(Math.round(cx + Math.sin(aSaat) * k), Math.round(cy - Math.cos(aSaat) * k), 2, 2, argb(C_ALTIN, 255));
    for (k = 0; k <= r * 0.8; k++) B.g.rect(Math.round(cx + Math.sin(aDakika) * k), Math.round(cy - Math.cos(aDakika) * k), 1, 1, argb(halka, 255));

    B.g.rect(cx - 1, cy - 1, 3, 3, argb(0xffffff, 255));

    if (durdu) B.g.text("II", cx - 3, cy + r + 4, argb(C_KIRMIZI, 255));
}
```
