# zamantasi.js — üst seviye kod

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](_ust-seviye-2.md)

```javascript
// =====================================================================
//  Z A M A N   T A Ş I   -   Eye of Agamotto
//                                              (script adı: time_stone)
//
//  Tek giriş noktası:  main(c)  -> Zaman Taşı panelini açar.
//  Her şey panelden yapılır. Kısayollar: 1-4 sekmeler | Enter ana eylem | R geri sar
//
//  ZAMAN AKIŞI : Zamanı Durdur (varlıklar ve havadaki mermiler donar),
//                Yavaşlatma Alanı (mermiler ve düşmanlar yavaşlar),
//                Hızlanma (ardıl görüntülü), Agamotto Aurası.
//  GERİ SAR    : Varlıkları geçmişteki konumuna ve canına geri sarar,
//                Zaman Çıpası, Bölge Kaydı + Bölgeyi Onar (bloklar geri sarılır),
//                Tam Sarma (varlıklar + bloklar birlikte).
//  DÖNGÜ & ÇAĞ : Dormammu Döngüsü (hedef sürekli başa döner),
//                Yaşlandır / Gençleştir (taş, kırık taş, yosunlu taş).
//  AYARLAR     : filtreler, güç, enerji, kayıt, dost listesi, acil çözme.
//
//  Panel açıkken kamera sabittir: nişan gereken eylemler paneli AÇTIĞIN
//  andaki bakışa göre çalışır. Hedefi listeden de seçebilirsin.
// =====================================================================
// ------------------------- AYARLAR -----------------------------------
var TICK = 1;
var MAX_ENERGY = 100;
var REGEN = 0.08;              // tick başına enerji (~1.6/sn)
var HASTE_DRAIN = 0.05;
var AURA_DRAIN = 0.01;
var RADIUS_CAP = [6, 9, 12];   // güç seviyesine göre en büyük yarıçap
var DUR_CAP = [8, 12, 20];     // dondurma/yavaşlatma süresi sınırı (sn)
var REWIND_CAP = [8, 12, 15];  // geri sarma süresi sınırı (sn)
```
