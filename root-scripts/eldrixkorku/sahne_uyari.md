# eldrixkorku.js — sahne_uyari() (satır 2236)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
// --- Sistem uyarısı: ortada küçük sahte pencere
function sahne_uyari(ui, i, n, tohum, metin)
{
    var satirlar = metinSatirlari(metin, "Gerçeklik doğrulaması başarısız oldu.|Algıların artık güvenilir değil.");
    var bw = 300, bh = 66 + satirlar.length * 12 + 26;
    var g;

    tamGrafik(ui).rect(argb(0x88, 0x000000));
    g = ui.graphics();
    g.rx(0.5).ry(0.5).wh(bw + 20, bh + 20).anchor(0.5, 0.5);
    g.shadow(10, 10, bw, bh, argb(0x88, 0xFF2040), argb(0, 0xFF2040), 10);
    g.gradient(10, 10, bw, bh, argb(0xFF, 0x20202A), argb(0xFF, 0x101018));
    g.rect(10, 10, bw, 18, argb(0xFF, 0x8A1020));
    g.text(T("Sistem Uyarısı", "System Warning"), 18, 15, argb(0xFF, 0xFFFFFF));
    g.rect(10, 10, bw, 1, argb(0xFF, 0xFF6070));

    for (var k = 0; k < satirlar.length; k++)
    {
        ortaEtiket(ui, satirlar[k], -bh / 2 + 44 + k * 12, 0xE8E8F0, bw - 20);
    }

    var b = ui.button(T("Tamam", "OK")).id("tamam");

    b.rx(0.5).ry(0.5, Math.round(bh / 2 - 28)).wh(120, 18).anchor(0.5, 0.5);
}
```
