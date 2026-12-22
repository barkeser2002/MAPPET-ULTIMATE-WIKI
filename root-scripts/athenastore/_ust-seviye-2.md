# athenastore.js — üst seviye kod

[← athenastore.js](index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](_ust-seviye.md) · [sonraki](_ust-seviye-3.md)

```javascript
//   * 3D önizleme: ürüne "morf" olarak morph NBT yazarsan mağazada
//     "3D Önizleme" düğmesi çıkar (örn: '{Name:"blockbuster.fred"}').
// =====================================================================
// ---------------------------------------------------
//  AYARLAR
// ---------------------------------------------------
var SATICI = "SaticiAdi";                               // Fiyat soran oyuncuların haber verdiği kişi
var NOT_METNI = "Fiyat Almak İçin SaticiAdi İle Görüşün";
var TALEP_BUTONU = "SaticiAdi'a Haber Ver";
var TALEP_AKTIF = true;                              // false: haber verme düğmesi görünmez
var TALEP_BEKLEME_SN = 60;                           // Aynı oyuncunun iki talebi arası bekleme
var YONETICILER = [];                                // Satıcı dışında talepleri görebilecekler. Örn: ["oyuncuadi"]
var ACILIS_SESI = true;
var LOG = true;
// ---------------------------------------------------
//  SABİTLER
// ---------------------------------------------------
var S = "\u00a7";
var ST_SEC = "athena_sec";          // Oyuncu state: seçili ürün
var ST_KAT = "athena_kat";          // Oyuncu state: sekme (tum / Aksesuar / Büyük Model / fav)
var ST_FAV = "athena_fav";          // Oyuncu state: favoriler (JSON)
var ST_MOD = "athena_3d";           // Oyuncu state: 1 = 3D önizleme
var ST_MSG = "athena_msg";          // Oyuncu state: bir kerelik durum mesajı
var ST_SAYFA = "athena_sayfa";      // Oyuncu state: liste sayfası
var ST_TALEP = "athena_talep_son";  // Oyuncu state: son talep zamanı
var K_TALEP = "athena_talepler";    // Sunucu state: talep kayıtları (JSON)
var W = 440;
var H = 268;
var MARJ = 16;
```
