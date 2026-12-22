# simbiyort.js — üst seviye kod

[← simbiyort.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_ust-seviye-2.md)

```javascript
// =====================================================================
//  S İ M B İ Y O T  v2  -  Mappet script          (script adı: symbiote)
//
//  main(c)   : simbiyotun kontrol paneli (tetikleyiciye bunu bağla)
//  panel(c)  : panel butonları
//  tick(c)   : aura / kontrol / yetenek döngüsü (kendi kendini zamanlar)
//
//  Modlar:
//   BAĞ      -> konak kendi karakterini kullanır, aura + güçlenme
//   KONTROL  -> simbiyot spectator'da uçar, konak onu takip eder
//  Yetenekler:
//   KARANLIK DALGA -> yakındaki oyuncuları iter
//   ÖFKE           -> geçici güç artışı, kızıl aura
//   FISILDA        -> konağa özel mesaj (sadece o duyar)
// =====================================================================
// ------------------------- AYARLAR -----------------------------------
var QUALITY = 2;               // 1 = hafif (düşük TPS/çok oyuncu), 2 = normal, 3 = ağır görsel
var RANGE = 8;                 // bağ kurma menzili (blok)
var LEASH = 14;                // kontrol modunda simbiyot en fazla bu kadar uzaklaşabilir
var TICK = 1;                  // döngü aralığı (tick)
var INTRO = 60;                // sızma animasyonu (tick)
var NORMAL_MODE = "survival";  // bırakınca simbiyotun döneceği oyun modu
var WAVE_RANGE = 6;            // karanlık dalga menzili
var CD_WAVE = 200;             // dalga bekleme süresi (tick, 200 = 10 sn)
var RAGE_TIME = 300;           // öfke süresi (tick, 300 = 15 sn)
var CD_RAGE = 1200;            // öfke bekleme süresi (tick, 1200 = 60 sn)
var WHISPERS_ON = true;        // konak arada rastgele fısıltı duysun mu
var WHISPERS = [
    "Hissediyor musun? Güçlüsün...",
    "Bizimle gel...",
```
