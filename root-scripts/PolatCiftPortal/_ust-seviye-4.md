# PolatCiftPortal.js — üst seviye kod

[← PolatCiftPortal.js](index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](_ust-seviye-3.md) · [sonraki](_ust-seviye-5.md)

```javascript
var RANGE          = 96;       // kaç blok uzaktaki oyunculara gösterilsin
var FRAME_TICKS    = 2;        // kaç tick'te bir güncellensin (2 = akıcı)
var DONUS_UST      = -10;      // üstteki portal her karede kaç derece dönsün
var DONUS_ALT      = -10;      // alttaki portal her karede kaç derece dönsün
var YATIKLIK       = 90;       // 90 = yere paralel. Alttan ters/görünmez görünürse -90 dene
var IMG_Y          = 0.0;      // Pose içi dikey kayma
var YAW_FIX        = 0;        // başlangıç yönü ince ayarı
var DONUS_EKSENI   = "y";      // "y" -> R = [yatıklık, dönüş, 0] | "z" -> R = [yatıklık, 0, dönüş]
// --- PARTİKÜL / SES (v3) ---
var PARTIKUL       = true;     // false: bütün partikül efektleri kapanır
var SES            = true;     // false: efekt sesleri kapanır
var YAKALA_SURE    = 30;       // yakalanma sarmalının süresi (tick, 30 = 1.5 sn)
var RIM_YARICAP    = 3.4;      // portal çerçevesindeki halkanın yarıçapı (resmin boyuna göre ayarla; SCALE/2 civarı)
var RIM_PARTIKUL   = true;     // false: portal çerçevesi halkaları kapanır (sunucu yükünü azaltır)
var MOR            = [0.62, 0.15, 1.0];   // toz rengi: R, G, B (0-1; R sıfır olmasın)
var CYAN           = [0.05, 0.85, 1.0];
var PEMBE          = [1.0, 0.25, 0.7];
var DEBUG          = false;    // true: sohbette teknik teşhis mesajları (normalde kapalı)
// --- STATE ANAHTARLARI ---
// Hedef oyuncuda:
var K_AKTIF = "cp_aktif";      // döngü açık mı
var K_LOOP  = "cp_loop";       // döngü kimliği
var K_NABIZ = "cp_nabiz";      // döngünün son çalışma zamanı
var K_SAHIPADI = "cp_sahip";   // döngüyü başlatanın adı
```
