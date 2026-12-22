# cekim_kuyusu.js — üst seviye kod

[← cekim_kuyusu.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_ust-seviye-2.md)

```javascript
/*
 * ============================================================
 *  ÇEKİM KUYUSU  -  Mappet 1.12.2 (JavaScript / ES5)
 * ============================================================
 *
 *  "Baktığın noktada karadelik açar; 20 blok yakınındaki
 *   herkesi (sen hariç) içine çeker."
 *
 *  - Sağ tık: baktığın yere çekim kuyusu açar.
 *  - Tekrar sağ tık: kuyuyu kapatır.
 *  - Açıkken 20 blok yarıçaptaki tüm varlıkları merkeze çeker.
 *  - Mesaj YALNIZCA kuyuya çekilecek oyunculara ve kullanan kişiye gider.
 *  - Otomatik kapanma süresi vardır.
 *  - Merkeze yakın varlıklar ezilir (hasar alır).
 *
 *  KURULUM:
 *  1) Mappet panosunda "cekim_kuyusu" adıyla script oluştur.
 *  2) Özel eşyanın "Right-click air / block / entity" tetikleyicilerine
 *     cekim_kuyusu / main fonksiyonunu bağla.
 *
 *  Not: Mappet 1.12.2 Nashorn kullanır; let/const/arrow function yok.
 * ============================================================
 */
/* ======================= AYARLAR ======================= */
var DURATION_SECONDS = 20;        // Otomatik kapanma süresi
var COOLDOWN_SECONDS = 15;        // Kapandıktan sonraki bekleme süresi
var RADIUS = 20.0;                // Çekim yarıçapı (blok)
var PULL_INTERVAL = 4;            // Kaç tick'te bir çekim (4 = 0.2 sn)
var PULL_SPEED = 0.35;            // Çekim hızı (blok/tick)
var CRUSH_RADIUS = 1.6;           // Bu mesafeden yakın olanlar ezilir
var CRUSH_DAMAGE = 1.0;           // Her çekim tick'inde verilen ezilme hasarı
var MAX_TARGET_DISTANCE = 32.0;   // Bakılan nokta maks. mesafe
var SHOW_ACTIONBAR = true;        // Action bar'da geri sayım gösterilsin mi?
```
