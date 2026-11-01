# chroma_trail.js — üst seviye kod

[← chroma_trail.js](index.md) · [← Master](../../wiki.md)

Parça 2/6 · [önceki](_ust-seviye.md) · [sonraki](_ust-seviye-3.md)

```javascript
//      Oyuncu cikar ya da boyut degistirirse geride kalan iz hemen toplanir.
//    • Kendi izinin ustunden tekrar gecince o blogun suresi yenilenir.
//    • Baskasinin izine dokunmaz.
//    • Survival/adventure'da iz blogu sadece chroma, yun, beton, terracotta
//      olabilir (patlama ile degerli blok kopyalanmasin). Creative serbest.
// =====================================================================

var DEFAULT_BLOCK = "blockbuster:green";
var DEFAULT_META  = 6;      // White chroma block (#4279/6)
var DEFAULT_LIFE  = 12;     // saniye
var MIN_LIFE      = 2;
var MAX_LIFE      = 60;

var HALF_W            = 0.299;  // oyuncu hitbox yari genisligi 0.3, kenar payi
var FOOT_DROP         = 0.05;   // ayak hizasinin hemen altindaki blok
var FLUSH_EPS         = 0.01;   // ayak, blok ustune bu kadar yakin olmali
var REFRESH_MS        = 500;    // ayni blogun suresini en fazla bu siklikla yenile
var SAVE_EVERY        = 10;     // tick; yeni blok yoksa bekleyen liste bu siklikla
var MIRROR_EVERY      = 40;     // tick; oyuncu state'indeki yedek liste
var HB_TIMEOUT_TICKS  = 40;     // bu kadar tick kalp atisi yoksa loop olu sayilir
var CLICK_DEBOUNCE_MS = 350;    // basili tutulan / cift tetiklenen sag tiki yut
var RETRY_MS          = 1000;   // geri konamayan blok icin tekrar deneme araligi
var MAX_TRIES         = 30;     // sonra kalici listeye birakilir (recover dener)

// Oyuncu state anahtarlari (kalici)
var K_ON          = "ctrail_on";
var K_BLOCK       = "ctrail_block";
var K_META        = "ctrail_meta";
var K_LIFE        = "ctrail_life";
var K_FLUSH       = "ctrail_flush";
```
