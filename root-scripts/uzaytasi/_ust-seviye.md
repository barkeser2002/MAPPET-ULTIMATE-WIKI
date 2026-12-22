# uzaytasi.js — üst seviye kod

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](_ust-seviye-2.md)

```javascript
// =====================================================================
//   UZAY TAŞI  -  TESSERACT   (Mappet Script)  v1.0
//
//   Sonsuzluk Taşlarından Uzay Taşı: ışınlan, uzayı bük, portal aç,
//   düşmanları çek, boyutlar arasında geç, uzayı hapset.
//
//   YETENEKLER
//   ----------
//   * Işınlanma      : baktığın noktaya atla
//   * Uzay Çek       : baktığın varlığı önüne çek
//   * Yer Değiştir   : baktığın varlıkla yer değiştir
//   * Portal         : iki nokta arası geçit (boyutlar arası da olur, süreli)
//   * Çekim Kuyusu   : dönen bir uzay girdabı; yakındakileri merkeze çeker
//   * Uzay Kafesi    : bir kürenin içine hapseder (veya dışarıda tutar)
//   * Boyut Kapısı   : Ana Dünya / Nether / End arasında geçiş
//   * Konum Defteri  : yerleri kaydet, geri dön, son konuma dön
//   * Enerji + bekleme süreleri (Ayarlar'dan sınırsız yapılabilir)
//
//   KURULUM
//   -------
//   main      -> Paneli açar                          (eşya / komut / tuş)   [ZORUNLU]
//   handler   -> Panel işleyicisi (otomatik)
//   Hızlı tuşlar (isteğe bağlı): uzBlink, uzCek, uzYer, uzPortal, uzKuyu, uzKafes, uzGeri
//   uzAcil    -> Tüm portal / kuyu / kafesleri kapatır
//
//   Kimlerin kullanabileceği AYAR.yetkililer listesinden ayarlanır (boş = herkes).
// =====================================================================
var AYAR = {
    yetkililer: ["oyuncuadi"],       // küçük harf nick; boş liste = paneli açan herkes kullanır
    enerjiMax: 100,
    enerjiYenilenme: 3,             // saniyede dolan enerji
    maxPortal: 3,                   // oyuncu başına en fazla açık portal
```
