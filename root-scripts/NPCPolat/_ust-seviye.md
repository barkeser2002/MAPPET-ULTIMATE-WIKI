# NPCPolat.js — üst seviye kod

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

Parça 1/6 · [sonraki](_ust-seviye-2.md)

```javascript
var SAHIPLER = ["oyuncuadi"]; // Script sahipleri (küçük harfle). Yönetim butonları sadece bu kişilerde görünür
var NPC_ID = "npcpolat";          // Mappet NPC panelindeki NPC ID
var MAX_BOT = 100;                // Tek seferde max bot sayısı
var VARSAYILAN_HASAR = 10;        // NPC'nin hasarı okunamazsa kullanılacak hasar (2 = 1 kalp)
var SIRA_BOT = 4;                 // Bir sırada kaç bot olsun (4'lü sıralar)
var SPAWN_ONU = 3;                // Doğarken ilk sıra senden kaç blok ilerde olsun
var TICK_ARALIK = 2;              // Döngü hızı (tick). 20 tick = 1 sn. Küçük = gecikme az
var YURUME_HIZ = 1.6;             // Yol bulma hızı çarpanı (1.0 normal)
var ARKA_MESAFE = 1.8;            // İlk sıranın arkanda duracağı mesafe (blok). Küçük = daha yakın
var ARALIK = 1.1;                 // Botlar arası boşluk (blok). 1.0'ın altına düşürme, üst üste biner
var BOT_DURMA = 0.5;              // Yerine bu kadar yaklaşan bot durur
var SEP_MESAFE = 0.9;             // Bundan yakın botlar birbirini iter
var SEP_KUVVET = 0.1;             // İtme gücü (büyütürsen daha sert ayrılırlar)
var VURUS_MESAFE = 3.0;           // Saldırıda bu mesafeye gelince vur
var VURUS_ARALIK = 5;             // Her kaç döngüde bir vuruş (5 x 2 tick = 0.5 sn)
var HEDEF_SURE = 150;             // Vuran/vurulan hedef en fazla kaç döngü kovalanır (150 x 2 tick = 15 sn)
var UZAK_ADIM = 14;               // Hedef bundan uzaksa bot kısa adımlarla (14 blok) ilerler (yol bulma uzakta çalışmaz)
var ASKER_MESAFE = 30;            // asker! cevaplarını bu mesafedeki (blok) tüm oyuncular görür
```
