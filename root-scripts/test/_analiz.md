# test.js — analiz

[← test.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](_analiz-2.md)

## Ne yapar
"EZOIC OS v2.0": rol yapma bilgisayarının eski sürümü. Masaüstü, görev çubuğu, başlat menüsü ve altı uygulama: Posta, Dosyalar, Çizim, Galeri, Haberler, Ayarlar. 4365 satır, 172 işlev. Yeniden yazılmış hali [codemanbilgisayar.js](../codemanbilgisayar/index.md); iki dosyayı yan yana okumak aynı işin iki kuruluşunu gösterir.

Bu dosya, wikideki `scripts/test/` sayfasındaki kısa `test.js` ile aynı script değildir; yalnızca adları aynıdır.

## Giriş noktaları
- [main()](main.md): bilgisayarı açar.
- [pcHandler()](pcHandler.md): arayüz işleyicisi; [pcHandlerIc()](pcHandlerIc.md) çağrısını hata yakalayıcıyla sarar.
- [haberEkle()](haberEkle.md): ayrı bir tetikleyiciden sunucu haberi ekler. Değer `Kategori|Başlık|Detay` biçiminde tek metindir.

## Ayarlar: `CONFIG`
- `pcW`, `pcH` (720x460): pencere ölçüsü sabittir; ekrana göre boyutlanmaz.
- `maxMail` (80), `maxDosya` (120), `maxHaber` (60), `maxGaleri` (24), `maxUndo` (12).
- `tuvalW`, `tuvalH`, `tuvalPx` (24x16, hücre 16 piksel): çizim tuvali.
- `RENKLER`: 16 renkli palet. `CDM_IKONLAR`: uygulama ikonlarının piksel verisi.

## Veri
- Kalıcı veri sunucu state'inde, oyuncu adına göre anahtarla durur: `pc_files_<ad>`, `pc_mail_<ad>`, `pc_gallery_<ad>`, `pc_paint_<ad>`, `pc_ayar_<ad>`. Büyük JSON metinleri 12000 karakterlik parçalara bölünür ([setStr()](setStr.md), [getStr()](getStr.md), [loadJSON()](loadJSON.md), [saveJSON()](saveJSON.md)).
- Arayüz durumu oyuncu state'indedir: açık uygulama (`pc_app`), posta sekmesi, seçili dosya gibi değerler ([ss()](ss.md), [stStr()](stStr.md), [stNum()](stNum.md), [durumOku()](durumOku.md)).
- [oyuncuHazirla()](oyuncuHazirla.md) ilk açılışta varsayılan dosyaları, ayarları, boş tuvali ve hoş geldin postasını kurar.
