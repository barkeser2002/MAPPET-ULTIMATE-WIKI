# Ae.js — üst seviye kod

[← Ae.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_ust-seviye-2.md)

```javascript
// MappetToxido - Sorgu Alani
// Baglama:
//   Player Chat trigger   -> this script -> main
//   Player Damaged trigger -> this script -> main  (damage cancel icin)
//   Potion/Effect trigger  -> this script -> main  (varsa, extra koruma icin)
//   Morph Changed trigger  -> this script -> main  (varsa, extra koruma icin)
//
// Komutlar:
//   Sorgula!         - Si0n baktigi oyuncuyla alani acar.
//   Cevap!           - Si0n icin soru menusu acar.
//   Degisim!         - Hedefe morph basar ve morph kilidi koyar.
//   Cagir!           - Alanin 15 blok yakinindaki oyuncuyu taraflardan birine ceker.
//   MorphIzin!       - Si0n'un kendi morph tusu icin kisa izin penceresi acar.
//   Yok! / !Yok      - Aeon'u kan temali hizli vanish moduna alir veya geri getirir.
//   !Bag isim        - Bakilan oyuncunun bagini Aeon'a aktarir.
//   !OzelBag         - Bakilan hedefe ozel bag mesaji menusu acar.
//   Kiril!           - Alani kapatir.
//
// Turkce karakterler normalize edilir: Sorgula!, Cevap!, Degisim!, Cagir!, MorphIzin!, Yok!, Kiril!/Kiril!.

var OWNER = "Si0n";
var OWNER_RP_NAME = "Aeon";
var STATE_KEY = "toxido_efsane_alani_v1";
var BOND_UI_KEY = "toxido_ozel_bag_ui_v1";

var RADIUS = 9.0;
var LOOP_TICKS = 2;
var RAY_RANGE = 40.0;
var MAX_ANSWERS = 8;
var RESISTANCE_TICKS = 60;
var OPENING_TICKS = 36;
var BREAK_TICKS = 28;
var CALL_RANGE = 15.0;
var BOND_RANGE = 15.0;
var OWNER_MORPH_PERMIT_MS = 5000;
var VANISH_LOOP_TICKS = 8;
var VANISH_ALPHA_COLOR = -1593835521; // #a0ffffff as signed ARGB int
var BLOOD_DUST_BLOCK_STATE = 2432; // minecraft:redstone_block state id in 1.12.2 (152 << 4)

var TAG = "\u00a78[\u00a75\u00a7lSorgu\u00a78]\u00a7r ";
```
