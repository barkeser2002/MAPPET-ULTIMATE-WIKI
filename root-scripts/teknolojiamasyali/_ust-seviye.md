# teknolojiamasyali.js — üst seviye kod

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](_ust-seviye-2.md)

```javascript
// =====================================================================
//  T E K N O L O J İ K   H A K İ M İ Y E T   -   Technological Dominance
//                                              (script adı: tech_dominance)
//
//  Tek giriş noktası:  main(c)  -> NEURAL LINK terminalini açar.
//  Her şey panelden yapılır. Kısayollar: 1-5 sekmeler | Enter ana eylem | R tara
//
//  TARAMA     : çevredeki elektronik sistemleri (demir kapı, lamba, piston,
//               dağıtıcı, nota bloğu, raylar) ve robotları (demir golem, kar
//               golemi, shulker, endermite, "robot" etiketli varlıklar) bulur.
//               "Ele Geçir" ile canlı ilerleme çubuğuyla erişim kırılır.
//  SİSTEMLER  : ele geçirilen cihazlar ağa eklenir. Uzaktan aç/kapat, darbe,
//               aşırı yükleme. Cihazın yakınında olmana gerek yok.
//  ROBOTLAR   : ele geçirilen robotlar takip eder, saldırır, bekler, kapanır,
//               hızlanır. Başkasının robotunu da ele geçirebilirsin.
//  SİBER      : elektronik parazit, sahte alarm, sistem çöküşü (EMP).
//  AYARLAR    : filtreler, hack gücü, enerji, dost listesi, acil serbest bırakma.
//
//  Hiçbir güç doğrudan hasar vermez. Cihazlar, bir kırmızıtaş bloğunun
//  yanlarına geçici yerleştirilmesiyle çalıştırılır ve kapatılınca kaldırılır.
// =====================================================================
// ------------------------- AYARLAR -----------------------------------
var TICK = 1;
var MAX_ENERGY = 100;
var REGEN = 0.08;
var SCAN_MAX = 14;             // tarama yarıçapı sınırı (blok)
var MAX_NODES = 24;
var MAX_ROBOTS = 12;
```
