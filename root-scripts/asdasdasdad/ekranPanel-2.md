# asdasdasdad.js — ekranPanel() (satır 852)

[← asdasdasdad.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](ekranPanel.md)

```javascript
    var ef = secilenEfekt(p, kat);
    kart(B, 310, 54, 152, 120, "NE İŞE YARAR?", C_ALTIN);
    if (ef !== null && ef !== undefined)
        yazi(B, "§6" + ef.ad + "\n§8Süre: §f" + ef.sn + " §8• §d" + YOG_AD[y] + "\n\n§f" + ef.ac, 318, 68, 140, 104);

    kart(B, 164, 178, 298, 66, "UYGULA  >  " + (herkes ? "HERKES" : (oyuncuAd === "" ? "-" : oyuncuAd)), C_KIRMIZI);
    dugme(B, "Yoğunluk: " + YOG_AD[y], "a_yog", 172, 192, 94, 16, y === 1 ? C_DUGME : (y === 2 ? C_TURUNCU : C_KIRMIZI), "Süreleri kısaltır/uzatır");
    dugme(B, herkes ? "Hedef: HERKES" : "Hedef: Seçili", "a_hedef", 270, 192, 100, 16, herkes ? C_KIRMIZI : C_DUGME, "Herkese uygulamak için aç");
    dugme(B, "Rastgele Korku", "a_rastgele", 374, 192, 82, 16, C_MOR, "Rastgele efekt");
    dugme(B, "UYGULA", "a_uygula", 172, 212, 176, 18, C_KAN, "Seçili efekti hedefe gönderir");
    dugme(B, "Sakinleştir", "a_temizle", 352, 212, 104, 18, C_YESIL, "Tüm efektleri ve döngüleri kapatır");

    var sk = sonKayit(c);
    etiket(B, sk === null ? "§8Henüz uygulama yok." : "§8Son: §f" + kisalt(sk.op + " > " + sk.h + ": " + sk.o, 40) + " §8(" + once(sk.t) + ")", 172, 232, 286, C_YAZI);
}
```
