# amasyalimentalhistory.js — ekranFilm() (satır 1557)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](ekranFilm-2.md)

```javascript
    dugme(B, "|<", "a_f_ilk", CX, 204, 28, 16, C_DUGME, "Başa sar");
    dugme(B, "<", "a_f_geri", CX + 30, 204, 28, 16, C_DUGME, "Önceki kare");
    dugme(B, oyn ? "Dur" : "Oynat", "a_f_oynat", CX + 60, 204, 50, 16, oyn ? C_TURUNCU : C_YESIL);
    dugme(B, ">", "a_f_ileri", CX + 112, 204, 28, 16, C_DUGME, "Sonraki kare");
    dugme(B, ">|", "a_f_son", CX + 142, 204, 28, 16, C_DUGME, "Sona git");
    dugme(B, HIZLAR[hiz % HIZLAR.length][0], "a_f_hiz", CX + 172, 204, 44, 16, C_DUGME, "Oynatma hızı");

    var fAd = "Hepsi";

    for (var f = 0; f < FILTRELER.length; f++) if (FILTRELER[f][0] === filtre) fAd = FILTRELER[f][1];

    if (filtre === "ara") fAd = "Arama";

    dugme(B, "Filtre: " + fAd, "a_f_filtre", CX + 218, 204, 84, 16, C_MOR, "Kare türünü değiştir");
    dugme(B, "Sinema", "a_f_sinema", CX + 304, 204, 58, 16, C_CYAN, "Sahneleri ekranda başlık olarak oynatır (eğil = durdur)");

    // satır 2
    var tp = B.ui.trackpad(idx + 1).id("t_sahne").limit(1, Math.max(1, n), true);

    yer(tp, CX, 224, 64, 16);
    dugme(B, "Git", "a_f_git", CX + 66, 224, 28, 16, C_DUGME);
    kutu(B, "f_ara", CX + 96, 224, 84, 24);
    dugme(B, "Bul", "a_f_bul", CX + 182, 224, 26, 16, C_TURUNCU, "Anahtar kelimeyi tüm hayatta ara (boş bırakırsan aramayı kaldırır)");
    dugme(B, "Özet", "a_f_ozet", CX + 210, 224, 50, 16, C_DUGME, "Özeti sohbetine yazar");
    dugme(B, "Arşivle", "a_f_arsiv", CX + 262, 224, 52, 16, C_YESIL, "Kimlik dosyasını Arşiv sekmesine kaydeder");
    dugme(B, "Kes", "a_kes", CX + 316, 224, 46, 16, C_KIRMIZI, "Bağlantıyı kes");
}
```
