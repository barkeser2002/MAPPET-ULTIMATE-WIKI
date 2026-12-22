# seismic.js — üst seviye kod

[← seismic.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](_ust-seviye.md)

```javascript
var DEPTH         = 62;     // yarığın derinliği (blok)
var STEP_DELAY    = 2;     // yeni sütun her STEP_DELAY tick'te bir açılır (20 tick = 1 sn)
var RESTORE_DELAY = 15*20; // sütun, açıldıktan kaç tick sonra eski haline döner (15 sn)
var LAUNCH_SIDE   = 8;   // fırlatmadaki yatay (yarıktan uzaklaşma) güç
var LAUNCH_UP     = 4;   // fırlatmadaki dikey (yukarı) güç
var DAMAGE        = 150;    // damage() fonksiyonuna verilen hasar puanı
                            // NOT: Minecraft'ta 1 kalp = 2 hasar puanıdır.
                            // Tam "30 kalp" (60 hasar puanı) istiyorsanız 60 yapın.
```
