# Örnek: Karakter sihirbazı

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/7 · [önceki](karakter-sihirbazi-2.md) · [sonraki](karakter-sihirbazi-4.md)

## Kod (devam)

<!-- kontrol: atla -->
```javascript
// Her adım menüyü baştan kurar; taslak bellekte durduğu için geri dönünce kaybolmaz
function ciz(c, p, s)
{
    var ui = mappet.createUI(c, "handler").background();
    var g = ui.graphics().rxy(0.5, 0.5).wh(W, H).anchor(0.5);
    var basliklar = ["Kimlik", "Sınıf", "Özellikler", "Özet"], i;

    g.rect(0, 0, W, H, 0xf0191d27);

    for (i = 0; i < 4; i++)                  // üstteki adım göstergesi
    {
        g.rect(10 + i * 61, 10, 57, 3, i <= s.adim ? 0xff4f8cff : 0xff333c4e);
        g.text(basliklar[i], 38 + i * 61, 17, i === s.adim ? 0xffffffff : 0xff7a8498, 0.5, 0);
    }

    if (s.adim === 0)
    {
        yer(ui.label("Ad").color(0xaab2c4), 30, 44, 90, 10);
        yer(ui.textbox(s.ad, 16).id("ad"), 30, 56, 200, 18);
        yer(ui.label("Soyad").color(0xaab2c4), 30, 84, 90, 10);
        yer(ui.textbox(s.soyad, 16).id("soyad"), 30, 96, 200, 18);
    }
    else if (s.adim === 1)
    {
        for (i = 0; i < SINIFLAR.length; i++)
        {
            yer(ui.button(SINIFLAR[i].ad).id("sinif_" + i), 16 + i * 77, 42, 74, 22)
                .background(i === s.sinif ? 0x2f6fde : 0x3a4252);
        }

        g.text(SINIFLAR[s.sinif].acik, W / 2, 80, 0xffd0d6e2, 0.5, 0);

        for (i = 0; i < 3; i++) cubuk(g, i, SINIFLAR[s.sinif].puan[i], 98);
    }
    else if (s.adim === 2)
    {
        g.text("Kalan puan: §e" + kalanPuan(s), W / 2, 40, 0xffffffff, 0.5, 0);
```
