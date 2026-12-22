# HologramByPolat.js — üst seviye kod

[← HologramByPolat.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_ust-seviye-2.md)

```javascript
// ==========================================
// Kendi Hologramim - Ayarlı Sürüm
// Mappet 0.9 / Minecraft 1.12.2
// ==========================================
//
// * Scripti NORMAL çalıştırınca: kayıtlı ayarlarla tek seferlik hologram belirir.
// * Scripti SHIFT BASILI TUTARAK çalıştırınca: AYAR EKRANI açılır.
//   Ayarlar her oyuncuya ayrı kaydedilir.
//
// * Hologram oluşunca sen otomatik GM3 (izleyici) olursun; hologram süresi (ayarlardaki "Süre")
//   dolunca ESKİ oyun moduna dönersin. Ayar ekranından kapatılabilir.
//
// Hologram, oluşturulduğu ANDAKİ gerçek kafa yönünü (yawHead + pitch) alır.
// Tick döngüsü YOKTUR, sadece tek bir displayMorph çağrısıdır; süre dolunca kendiliğinden kaybolur.
// ---- Varsayılan ayarlar (ekrandan değiştirilebilir) ----
var VARSAYILAN_SURE = 15;        // saniye
var VARSAYILAN_Y = 0;            // hologramın oyuncunun ne kadar üstünde olacağı (blok)
var VARSAYILAN_ILERI = 0;        // baktığın yöne doğru kaç blok önde (negatif = arkada)
var VARSAYILAN_MENZIL = 64;      // kaç blok uzaktaki oyunculara gösterilsin
var VARSAYILAN_SADECE_BEN = false;   // true: hologramı sadece sen görürsün
var VARSAYILAN_KENDI_SKIN = false;   // true: morph yerine hesap skinini kullan
var VARSAYILAN_KAFA = true;          // true: kafa yönünü, false: gövde yönünü kullan
var VARSAYILAN_GM3 = true;           // true: hologram boyunca GM3 olursun, sonra eski moduna dönersin
// ---- Girilebilecek sınırlar ----
var MIN_SURE = 1;
var MAX_SURE = 600;
var MIN_Y = -5;
var MAX_Y = 10;
var MIN_ILERI = -10;
var MAX_ILERI = 10;
var MIN_MENZIL = 8;
var MAX_MENZIL = 256;
// ---- Oyuncu state anahtarları ----
```
