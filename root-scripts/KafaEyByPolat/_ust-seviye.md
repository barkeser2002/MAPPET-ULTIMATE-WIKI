# KafaEyByPolat.js — üst seviye kod

[← KafaEyByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================
//  İTAAT SCRİPTİ - Mappet Script
//  Giriş fonksiyonu: main
//
//  * Scripti çalıştırınca BAKTIĞIN oyuncunun kafası animasyonla aşağı eğilir
//  * Kafa, ona tekrar bakıp scripti TEKRAR çalıştırana kadar eğik KALIR (kaldıramaz)
//  * Eğik olan oyuncuya bakıp scripti ikinci kez çalıştırınca kafası animasyonla geri kalkar
//  * Eğik kaldığı sürece YERİNDEN DE KIPIRDAYAMAZ (yürüyemez, zıplayamaz)
//  * Hedefin yetkisi gerekmez. Hiçbir yazı / mesaj yok
// =====================================================
var YETKILILER = ["oyuncuadi"];      // Scripti kullanabilen isimler (küçük harf). Boş bırakırsan herkes kullanır
var MENZIL = 30;                 // Bakarak seçebileceğin en uzak mesafe (blok)
var EGIK_PITCH = 80;             // Kafa ne kadar eğilsin (0 = düz, 90 = tam yere bakar)
var EGILME_TICK = 14;            // Kafanın aşağı inme süresi (tick, 20 tick = 1 sn)
var KALKMA_TICK = 16;            // Kafanın geri kalkma süresi (tick)
var TUTMA_ARALIK = 2;            // Eğik beklerken kaç tickte bir yeniden sabitlensin
var BEKLEME_MS = 1000;           // Art arda basmayı engelleyen bekleme (ms)
var HATA_AYIKLA = false;         // true: hangi yöntemin çalıştığını sana yazar
var K_AKTIF = "itaat_aktif";     // Oyuncu state: kafa eğik mi (1/0)
var K_LOOP = "itaat_loop";       // Oyuncu state: animasyon kimliği
var K_PITCH = "itaat_pitch";     // Oyuncu state: şu anki pitch
var K_PITCH0 = "itaat_pitch0";   // Oyuncu state: eğilmeden önceki pitch
var K_YAW = "itaat_yaw";         // Oyuncu state: sabitlenen yaw
var K_PX = "itaat_px";           // Oyuncu state: sabitlenen konum
var K_PY = "itaat_py";
var K_PZ = "itaat_pz";
var K_SON = "itaat_son";         // Oyuncu state: son kullanım zamanı
var DURUM = "";
```
