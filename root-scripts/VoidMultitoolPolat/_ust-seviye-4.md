# VoidMultitoolPolat.js — üst seviye kod

[← VoidMultitoolPolat.js](index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](_ust-seviye-3.md)

```javascript
// Oyuncu state anahtarları
var K_AKTIF = "kum_aktif";        // takip açık mı (1/0)
var K_LOOP = "kum_loop";          // döngü kimliği
var K_KIRIK = "kum_kirik";        // takip edilen kum kırıldı mı (1/0)
var K_X = "kum_x";                // takip edilen kumun koordinatları
var K_Y = "kum_y";
var K_Z = "kum_z";
var K_PITCH = "kum_pitch";        // script başındaki bakış yönü
var K_YAW = "kum_yaw";
var K_YAWHEAD = "kum_yawhead";
var K_ESKI_GM = "kum_eski_gm";    // scripti acmadan onceki oyun modu
var K_YANMA = "kum_yanma";        // yanma beklemesi aktif mi (1/0)
var K_YLOOP = "kum_yloop";        // yanma dongusu kimligi
var MORPH_YOK = "__yok__";
var BASLANGIC_BLOK = true;        // true: script blok koyar, sen kirip tekrar koyunca (ILK koyusunda) gm0 + tp. false: script blok koymaz, ilk konulan blok tetikler
var BASLANGIC_GM3 = true;         // true: script baslayinca GM3 (spectator, blok kiramazsin). false: modun degismez, blogu kirip elne alabilirsin
var YERE_KOYUNCA_GM = 0;          // blok konunca gecilecek oyun modu (0 = survival)
var YANMA_TICK = 2;               // yanma kontrol hizi (tick)
// Bir bloğun kendisi + 6 komşusu (yeni konan blok, bakılan bloğun komşusundadır)
var KOMSULAR = [[0, 0, 0], [1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
// ---------------------------------------------------
//  YARDIMCI FONKSİYONLAR
// ---------------------------------------------------
```
