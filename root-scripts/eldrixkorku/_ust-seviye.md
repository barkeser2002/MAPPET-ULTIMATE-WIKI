# eldrixkorku.js — üst seviye kod

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

Parça 1/11 · [sonraki](_ust-seviye-2.md)

```javascript
// =====================================================================// ---------------------------------------------------
var YETKILILER = ["oyuncuadi"];            // Boş = scripti çalıştıran herkes kullanır. Örn: ["Oyuncu1", "Oyuncu2"]
var YETKILILER = ["oyuncuadi"];  
var DIL = "tr";                 // Sahte sistem mesajlarının dili: "tr" veya "en"
var YAKIN_MESAFE = 20;          // "Yakındakiler" hedefinin yarıçapı (blok)
var BAKIS_MESAFESI = 48;        // "Baktığım kişi" için maksimum mesafe
var MENZIL = 64;                // Sahte morphların görüneceği maksimum mesafe
var MAKS_BLOK = 160;            // Tek bir sahte blok yapısındaki en fazla blok
var YOKOL_MESAFE = 15;          // "Yaklaş-Yok Ol" hareketinde gölgenin hedeften uzaklığı (blok)
var YOKOL_ADIM = 3.5;           // Hedef bu kadar yaklaşınca (≈3-4 adım) gölge yok olur
var MAKS_ADET = 12;             // Tek seferde en fazla gölge sayısı
var MAKS_KILIT_SN = 120;        // Kaçış kilidinin üst sınırı (saniye)
var GLITCH_ARALIK = 5;          // Glitch karesi aralığı (tick). Büyütürsen daha yavaş/yumuşak olur
var VARSAYILAN_MODEL = "blockbuster.fred";   // Oyuncu görünümlü morphlar için model
// Skin kütüphanesine hazır eklemek istediklerin: [ad, değer]
// Değer: PNG adresi, kaynak yolu, @hedef, @ben veya oyuncu adı olabilir.
// Örnek: ["Gölge", "https://siten.com/golge.png"]
var SKIN_ONAYARLARI = [];
// Blok morphları ızgaraya oturmuyorsa (yarım blok kayma) bunları ayarla:
var BLOK_OFS_X = 0.5;
var BLOK_OFS_Y = 0.0;
var BLOK_OFS_Z = 0.5;
// ---------------------------------------------------
//  SABİTLER
// ---------------------------------------------------
```
