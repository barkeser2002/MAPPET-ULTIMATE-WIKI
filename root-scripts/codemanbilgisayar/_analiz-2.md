# codemanbilgisayar.js — analiz

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](_analiz.md) · [sonraki](_analiz-3.md)

## Veri
- Kalıcı veri sunucu state'inde, oyuncu adına göre anahtarla durur ([yukle()](yukle.md), [kaydet()](kaydet.md), [sil()](sil.md)). Sebep script notunda yazılı: Mohist'te boyut değişiminde oyuncu state'i kaybolabiliyor.
- Okunan değer `ONB` önbelleğinde tutulur; aynı tıklamada ikinci okuma state'e gitmez.
- Uzun metin parçalara bölünür ([setStr()](setStr.md), [getStr()](getStr.md)): `anahtar__0`, `anahtar__1` diye yazılır, parça sayısı `anahtar__n` içinde durur. Tek state değerine sığmayan posta kutusu ve çizimler böyle saklanır.
- Arayüz durumu (açık uygulama, seçimler, taslak yazılar) geçici bellektedir ([durumAl()](durumAl.md), [durumYaz()](durumYaz.md), [hafizaAl()](hafizaAl.md)); `state_changed` üretmez.
- Önceki sürümün anahtarları (`pc_mail_`, `pc_files_`, `pc_gallery_`, `pc_ayar_`) okunur ve yeni biçime taşınır.
- Çizimler sıkıştırılmış metindir: her piksel `PALET_HARF` içinden tek karakter ([griddenPx()](griddenPx.md), [pxAl()](pxAl.md)).
