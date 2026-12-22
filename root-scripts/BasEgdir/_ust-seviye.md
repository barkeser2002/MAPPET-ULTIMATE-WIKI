# BasEgdir.js — üst seviye kod

[← BasEgdir.js](index.md) · [← Master](../../wiki.md)

```javascript
// ==========================================
// Bas Egdir - Sadece OyuncuAdi
// Mappet / Minecraft 1.12.2   (script: BasEgdir.js)
// main  -> 30 blok icindekiler OyuncuAdi'ya doner, basini yere egip diz coker
//          (tekrar calistirinca kapanir)
// kapat -> aninda durdurur
// ==========================================
var IZINLI_OYUNCU = "OyuncuAdi";
var SCRIPT_ADI = "BasEgdir.js";
var YARICAP = 30;         // etki alani (blok)
var SURE = 200;           // sure (tick, 20 = 1 saniye). 0 = sen kapatana kadar
var BAS_ACI = 75;         // bas ne kadar egilsin (90 = tam yere, 0 = duz)
var ARTIS = 6;            // her tickte kac derece egilsin (yavas egilme icin kucult)
var DONDUR = 1;           // 1 = egilirken yerinde dondurur (yavaslik), 0 = kapali
var GORUNUM_ARALIK = 4;   // gorsel cizim araligi (lag olursa artir)
var DEBUG = 1;            // 1 = kac hedef bulundugunu bir kez yazar
// ---------- Yardimcilar ----------
// ---------- Ana dongu ----------
```
