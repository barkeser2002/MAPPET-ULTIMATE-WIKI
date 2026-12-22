# KaranlikPortalPolat.js — üst seviye kod

[← KaranlikPortalPolat.js](index.md) · [← Master](../../wiki.md)

Parça 4/6 · [önceki](_ust-seviye-3.md) · [sonraki](_ust-seviye-5.md)

```javascript
var VARIS_MAKS_DENEME   = 60;    // en fazla kaç kontrol beklensin (60 x 5 tick = 15 sn). Warp gecikmesi uzunsa artır
var VARIS_UZAKLIK       = 4;     // portaldan bu kadar blok uzaklaşırsan "ışınlandı" sayılır
// --- SÜZÜLEREK İNİŞ (varış portalından yavaşça aşağı) ---
var SUZUL_ACIK     = true;   // false: süzülme yok, sadece varış portalı açılır
var SUZUL_SEVIYE   = 250;    // iniş hızı: 254 = yavaş (~1 blok/sn) | 253 = biraz hızlı (~2 blok/sn)
                             // 255 = havada asılı kalır (inmez), kullanma
var SUZUL_SURE     = 12;     // en fazla kaç saniye süzülsün (yere inince zaten biter)
var SUZUL_PARCACIK = true;   // süzülürken ayaklarının altında bulut efekti
var SUZUL_KONTROL  = 4;      // yere indi mi diye kaç tick'te bir bakılsın
// --- UÇMAYI KAPAT (ışınlanıp varınca) ---
var UCMA_KAPAT     = true;   // true: portala girip ışınlanınca uçma otomatik kapanır
var UCMA_OYUN_MODU = "survival";  // Yaratıcı (creative) moddaysan uçmayı kapatmanın tek yolu oyun modunu değiştirmek.
                             // "survival" veya "adventure" yaz. Oyun modunu hiç değiştirmesin istersen "" yap
                             // (o zaman yaratıcı moddakinin uçması kapanmaz)
var UCMA_KORUMA    = 8;      // uçmayı kapatınca havadan düşerse hasar almasın diye kaç saniye hasar koruması
// --- OYUNCUYA IŞINLAN (portalla) ---
var OYUNCU_TP_YETKI  = "sahip";  // "sahip": sadece sahip kullanır (Düzenle yetkisi olan) | "herkes": herkes kullanır
var OYUNCU_TP_BILDIR = true;     // true: ışınlanılan oyuncuya "X sana ışınlandı" mesajı gider
```
