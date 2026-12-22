# spatial_interference.js — panelAc() (satır 1390)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](panelAc.md) · [sonraki](panelAc-3.md)

```javascript
    if (toplamSayfa > 1)
    {
        var o = dugme(ui, "b_onc", "◄", 10, 198, 24, 14, argb(0xFF, 0x0B1420));
        var s = dugme(ui, "b_snr", "►", 126, 198, 24, 14, argb(0xFF, 0x0B1420));

        o.enabled(nav.pg > 0);
        s.enabled(nav.pg < toplamSayfa - 1);
        etiket(ui, null, S + "7" + (nav.pg + 1) + "/" + toplamSayfa, 36, 198, 88, 14, 0xFFFFFF, 0.5);
    }

    dugme(ui, "b_yeni", S + "b+ Yeni Bölge (Buradan)", 8, 218, 144, 18, argb(0xFF, 0x0B5A4A), "Bulunduğun konumda yeni bir parazit bölgesi oluşturur");

    // ---- sağ: form ----
    g.rect(158, 40, 274, 196, argb(0x44, 0x000000));
    g.rect(158, 40, 274, 1, argb(0x88, 0xFF2BD6));

    if (z === null)
    {
        etiket(ui, null, S + "7Henüz bölge yok.", 164, 70, 262, 12, 0xFFFFFF, 0);
        metin(ui, S + "8Bir mekânın içinde dururken soldaki '+ Yeni Bölge' düğmesine bas. Bölge bulunduğun konumda oluşur; sonra boyutunu, şiddetini ve efektlerini buradan ayarlarsın. 'Sınırı Göster' ile bölgenin sınırını parçacıklarla görürsün, 'Test Et' ile efekti kendi üzerinde denersin.", 164, 86, 262, 70);
    }
    else
    {
        var kutu = (z.sek === "kutu");

        etiket(ui, null, S + "7Ad", 162, 44, 20, 16, 0xFFFFFF, 0);
        girdi(X, "i_ad", 182, 44, 108, 16, 24);
        anahtar(X, "g_aktif", "Aktif", 294, 44, 64, 16, "Bölgeyi aç / kapat");
        dugme(ui, "b_sekil", S + "7Şekil: " + S + "e" + (kutu ? "Kutu" : "Küre"), 362, 44, 66, 16, argb(0xFF, 0x240B2E), "Küre ya da kutu şeklinde bölge");
```
