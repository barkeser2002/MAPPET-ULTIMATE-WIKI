# KaranlikPortalPolat.js — üst seviye kod

[← KaranlikPortalPolat.js](index.md) · [← Master](../../wiki.md)

Parça 5/6 · [önceki](_ust-seviye-4.md) · [sonraki](_ust-seviye-6.md)

```javascript
var OYUNCU_TP_BEKLE  = 3;        // başka boyuta geçişte, boyut değişince konuma kaç tick sonra ışınlanılsın
var KAFA_UZUNLUK   = 1.8;    // ayaktan kafa tepesine yükseklik (oyuncu boyu)
var KAFA_USTU      = 5;      // portalı kafanın kaç blok ÜSTÜNE koysun (yürüyerek girmek için -1.7 yap = yerde)
var FRAME_TICKS    = 2;      // kaç tick'te bir güncellensin (2 = akıcı)
var SPIN_PER_FRAME = -10;    // her karede kaç derece dönsün (negatif = ters yön)
var SCALE          = 7.0;    // resim boyutu
var RANGE          = 96;     // kaç blok uzaktaki oyunculara gösterilsin
var IMG_URL        = "https://i.hizliresim.com/chx2q6uu.png";
var YATIKLIK       = 90;     // 90 = yere paralel. Alttan ters/görünmez görünürse -90 dene
var IMG_Y          = 0.0;    // Pose içi dikey kayma (yatıkken 0 kalsın)
var YAW_FIX        = 0;      // başlangıç yönü ince ayarı
// DÖNÜŞ EKSENİ: "y" -> R = [yatıklık, dönüş, 0] (önerilen) | "z" -> R = [yatıklık, 0, dönüş]
var DONUS_EKSENI   = "y";
var SUNUCU_OLARAK_CALISTIR = true;  // true: komut sunucu yetkisiyle çalışır (@s -> oyuncu adı). Eski davranış için false
var DEBUG          = false;
var K_OZEL  = "portal_ozel";   // SUNUCU state: özel butonlar (JSON)
var K_SAHIP = "portal_sahip";  // SUNUCU state: düzenleme sahibi
var K_KISISEL = "portal_kisisel"; // OYUNCU state: kişisel butonlar (JSON)
var K_RESIM   = "portal_resim";    // OYUNCU state: kişisel portal resmi (URL)
var K_YETKI = "portal_yetki";  // SUNUCU state: menüden verilen yetkiler (JSON)
var MAKS_YETKILI = 30;         // menüden en fazla kaç kişiye yetki verilebilir
// ---------------------------------------------------
```
