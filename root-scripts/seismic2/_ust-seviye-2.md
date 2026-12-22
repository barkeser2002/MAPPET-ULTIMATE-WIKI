# seismic2.js — üst seviye kod

[← seismic2.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](_ust-seviye.md)

```javascript
 * NOT: Mappet'in scripting API'si sürümden sürüme küçük farklılıklar
 * gösterebilir (özellikle getEntities'in parametre sırası). Bir satır
 * hata verirse oyun içi Mappet dashboard > Scripts > "?" panelinden
 * ilgili fonksiyonun güncel imzasını kontrol edip düzeltin.
 */
// ==================== AYARLAR ====================
var RADIUS_H      = 20;      // yatay yarıçap -> 50 blok çap
var RADIUS_V      = 1;      // dikey yarıçap -> 30 blok toplam yükseklik
var LAYER_DELAY   = 1;       // her dikey katman kaç tick arayla açılır (merkezden dışa)
var RESTORE_DELAY = 2*60*20; // 2 dakika = 2400 tick
var DAMAGE        = 150;     // damage() fonksiyonuna verilen hasar puanı
var LAUNCH_UP     = 1;     // fırlatmadaki dikey güç
var LAUNCH_SIDE   = 5;     // fırlatmadaki yatay (merkezden uzaklaşma) güç
```
