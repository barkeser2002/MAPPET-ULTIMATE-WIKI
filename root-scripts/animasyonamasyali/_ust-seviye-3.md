# animasyonamasyali.js — üst seviye kod

[← animasyonamasyali.js](index.md) · [← Master](../../wiki.md)

Parça 3/6 · [önceki](_ust-seviye-2.md) · [sonraki](_ust-seviye-4.md)

```javascript
var HIZLI_KOLLAR = "geri";    // Hızlı uçuşta kollar: "geri" (yanda, jet gibi) veya "ileri" (süpermen)
// Doom "eller arkada" duruşu (kol dönüşü, derece). Morph'undaki kol pozuyla aynı değerler.
var KOL_ARKA_X = 45;
var KOL_ARKA_Y = 45;
// Hız eşikleri (blok/tick). HIZ_GOSTER ile kendi sunucuna göre ayarla
var HOVER_ESIK = 0.05;        // Uçarken bu hızın altı = havada asılı
var KOSU_ESIK = 0.25;         // Yerde bu hızın üstü = koşu (Sprint basılıysa zaten koşu)
var HIZLI_ESIK = 0.62;        // Uçarken bu hızın üstü (veya sprint) = hızlı uçuş
var YUKSELIS_ESIK = 0.28;     // Yukarı bu hızdan hızlıysa = roket yükseliş
var DALIS_ESIK = 0.28;        // Aşağı bu hızdan hızlıysa = dalış
var SLAM_ESIK = 0.40;         // Yere bu hızla (veya daha hızlı) inerse = ÇAKILIŞ (şimşekler + süper kahraman inişi)
var SLAM_YUKSELIS_GEREK = false; // true: sadece hızla yükselip sonra çakılırsan çakılış sayılır
var KALKIS_TICK = 14;         // Uçmaya başlarken kalkış animasyonu süresi
var INIS_TICK = 10;           // Yumuşak iniş süresi
var SLAM_TICK = 42;           // Çakılış animasyonunun süresi (2.1 sn)
// Şimşekler
var SIMSEK_ADET = 3;          // Çakılışta kaç şimşek çarpsın
var SIMSEK_YARICAP = 4.5;     // Şimşekler merkezden kaç blok uzağa düşsün (0 = tam üstüne)
var SIMSEK_GECIKME = 6;       // İlk şimşek çakılıştan kaç tick sonra
var SIMSEK_ARALIK = 7;        // Şimşekler arası tick
var SIMSEK_GERCEK = true;     // true: gerçek yıldırım (hasar/yangın olabilir)  false: sadece efekt + ses
// Yön işaretleri: bir animasyon ters yöne gidiyorsa ilgili değeri -1 yap
```
