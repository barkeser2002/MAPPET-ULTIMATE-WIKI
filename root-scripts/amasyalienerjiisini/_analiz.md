# amasyalienerjiisini.js — analiz

[← amasyalienerjiisini.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_analiz-2.md)

## Ne yapar
Bakılan nokta ya da varlık hedef olarak eklenir. Ateş edince oyuncunun çevresinde dönen enerji kürelerinden her hedefe ışın çıkar; değdiği yerde patlama ve hasar olur. İşaretsiz ateş tek seferlik hızlı ışındır.

## Giriş noktaları
- [main()](main.md): radar, hedef listesi ve ayarların olduğu paneli açar.
- [isaretle()](isaretle.md): bakılan noktayı ya da varlığı hedefe ekler.
- [ates()](ates.md): işaretli hedeflere ateş eder.
- [kalkanToggle()](kalkanToggle.md): kalkanı açar ya da kapatır.
- [hedefTemizle()](hedefTemizle.md): işaretleri siler.
- [enerjiCikis()](enerjiCikis.md): oyuncu çıkışı tetikleyicisi.
- [enerjiGiris()](enerjiGiris.md): oyuncu girişi tetikleyicisi.
- [enerjiAcil()](enerjiAcil.md): herkesin kalkanını ve işaretlerini sıfırlar.

## Ayarlar
Dosyada açıklamalı 18 ayar var; ilk 14 tanesi:
- `AYAR.kullanicilar` (`[]`): dolu ise sadece bu oyuncular (küçük harf). Boş = herkes
- `AYAR.korumali` (`[]`): lazerden/ kalkan itmesinden etkilenmeyecek oyuncular (küçük harf)
- `AYAR.maxIsaret` (`5`): en fazla işaretli hedef
- `AYAR.yenilenmeSn` (`6`): saniyede dolan enerji (kalkan kapalıyken)
- `AYAR.isinMaliyet` (`10`): her lazer işınının enerjisi
- `AYAR.atesBeklemeMs` (`1200`): iki ateş arası bekleme
- `AYAR.isinGecikmeTick` (`3`): çoklu ateşte işınlar arası gecikme (tick)
- `AYAR.isinSureTick` (`14`): bir işının görünür kalma süresi
- `AYAR.hasarYaricap` (`1.8`): darbe yarıçapı (blok)
- `AYAR.hasarlar` (`[0, 6, 12, 24, 50]`): güç seviyesi 1..4 hasarı (HP)
- `AYAR.menzilSecenek` (`[10, 15, 20]`): "kısa mesafe" seçenekleri (blok)
- `AYAR.kalkanMaliyet` (`15`): kalkan açma enerjisi
