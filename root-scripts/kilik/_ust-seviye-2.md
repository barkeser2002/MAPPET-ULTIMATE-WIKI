# kilik.js — üst seviye kod

[← kilik.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](_ust-seviye.md)

```javascript
var MAKS_GECMIS = 20;            // Bir oyuncu icin tutulacak en fazla kayit
var SILME_DAKIKA = 60;           // Her oyuncunun gecmisi bu kadar dakikada bir silinir (0 = kapali)
var CIKINCA_TEMIZLE = true;      // true: oyuncu cikinca gecmisi de silinir
var MORPH_YOK = "__yok__";       // Script 2 ile AYNI olmali
// Elle calistirilirsa: calistiran kisinin kaydini (yeniden) baslatir
// ---------------------------------------------------
//  MORF SECICI (GUI)
// ---------------------------------------------------
var W = 300;
var H = 304;
var SAYFA = 4;            // sayfa basina kisi (2 x 2)
var KART_W = 132;
var KART_H = 96;
var SATIR_Y = [76, 180];  // iki satirin ust koordinatlari
var SUTUN_X = [14, 154];  // iki sutunun sol koordinatlari
```
