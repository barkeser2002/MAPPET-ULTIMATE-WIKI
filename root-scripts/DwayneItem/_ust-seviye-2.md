# DwayneItem.js — üst seviye kod

[← DwayneItem.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](_ust-seviye.md)

```javascript
var YEDEK_SKIN      = "https://minotar.net/skin/{ad}";   // {ad} oyuncunun adıyla değişir
// --- PANEL GÖRÜNÜMÜ ---
var SLOT_BOYUT      = 20;           // slot kutusunun boyutu (piksel)
var SLOT_ARALIK     = 22;           // iki slot arası (piksel)
var DEBUG           = false;   // true: olum izleme durumunu ve yere birakma sonucunu sana yazar (sadece test icin)
var CIFT_ENGEL_MS   = 3000;    // ayni esya bu sureden kisa surede tekrar dusurulmez
var IZLEME_SURE_MS  = 30 * 60 * 1000;   // NPC'nin olumu bu sureden sonra artik izlenmez
var IZLEME_TICK     = 5;                // olum kontrolu kac tick'te bir
var K_ESYA   = "ienpc_esya";        // OYUNCU state: seçilen eşya (SNBT)
var K_ESYAAD = "ienpc_esya_ad";     // OYUNCU state: seçilen eşyanın adı (mesaj için)
var K_HEDEF  = "ienpc_hedef";       // OYUNCU state: görünümü alınacak oyuncunun adı
var K_MORPH  = "ienpc_morph";       // OYUNCU state: o oyuncunun seçim anındaki morph'u (SNBT, yoksa "")
var K_BAKILAN = "ienpc_bakilan";    // OYUNCU state: şu an paneli açık olan oyuncunun adı
```
