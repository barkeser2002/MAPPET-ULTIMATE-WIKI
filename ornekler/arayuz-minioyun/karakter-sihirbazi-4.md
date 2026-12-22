# Örnek: Karakter sihirbazı

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/7 · [önceki](karakter-sihirbazi-3.md) · [sonraki](karakter-sihirbazi-5.md)

## Kod (devam)

<!-- kontrol: atla -->
```javascript
        for (i = 0; i < 3; i++)
        {
            cubuk(g, i, SINIFLAR[s.sinif].puan[i] + s.ek[i], 60);
            yer(ui.button("-").id("eksi_" + i), 210, 56 + i * 16, 14, 13).enabled(s.ek[i] > 0);
            yer(ui.button("+").id("arti_" + i), 228, 56 + i * 16, 14, 13).enabled(kalanPuan(s) > 0);
        }
    }
    else
    {
        g.text("§l" + s.ad + " " + s.soyad, W / 2, 48, 0xffffffff, 0.5, 0);
        g.text("§b" + SINIFLAR[s.sinif].ad, W / 2, 62, 0xffffffff, 0.5, 0);

        for (i = 0; i < 3; i++) cubuk(g, i, SINIFLAR[s.sinif].puan[i] + s.ek[i], 82);
    }

    yer(ui.label("").id("hata").color(0xff6b5e).labelAnchor(0.5, 0.5), 10, 134, W - 20, 12);
    yer(ui.button("Geri").id("geri").background(0x3a4252), 14, 152, 80, 20).enabled(s.adim > 0);
    yer(ui.button(s.adim === 3 ? "Oluştur" : "İleri").id("ileri").background(s.adim === 3 ? 0x2e7d32 : 0x2f6fde), 166, 152, 80, 20);

    yaz(String(p.getName()), s);
    p.openUI(ui, true);
}
```
