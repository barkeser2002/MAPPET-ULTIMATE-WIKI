# zihingucu.js — üst seviye kod

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](_ust-seviye.md) · [sonraki](_ust-seviye-3.md)

```javascript
//     restore(c)       -> oyuncu girince kalkani / bagi yeniden canlandirir
//
//  Turkce karakterler \u kodlariyla yazildi, dosya kodlamasi fark etmez.
//  Nashorn (ES5) uyumlu.
// =====================================================================
var TITLE_TXT = "Z\u0130H\u0130N G\u00dc\u00c7\u00dc";
var SUB_TXT = "Oku \u2022 F\u0131s\u0131lda \u2022 Koru";
var CHAT = "\u00a75[\u00a7dZihin\u00a75] \u00a7f";
var DEFAULT_POWER = 3;        // 1..5
var POWER = {};               // oyuncu adi -> zihin gucu (1..5)
var STAFF = [];               // girisim / okuma olaylarini bildirmek istedigin yetkili adlari
var READ_RANGE = 45;          // okuma / radar menzili (blok)  (en fazla 45)
var READ_COST = 15;           // okuma baslatma odak maliyeti
var READ_DRAIN = 1.5;         // okurken saniyede odak kaybi
var AIM_RANGE = 40;           // bakisla hedef secme menzili
var AIM_COS = 0.97;           // bakis hassasiyeti (yaklasik 14 derece)
var STAGE2 = 80;              // derin okuma icin gereken sure (tick) - zihin gucuyle azalir
var STAGE3 = 200;             // tam okuma icin gereken sure (tick)
var FOCUS_MAX = 100;
var FOCUS_REGEN = 1.6;        // kalkan kapaliyken saniyede odak
var SHIELD_DRAIN = 0.35;      // kalkan acikken saniyede odak kaybi
var SHIELD_MIN = 15;          // kalkan yukseltmek icin gereken odak
var SHIELD_LOCK = 200;        // kirilan kalkan kac tick yeniden kurulamaz (10 sn)
var BURST_COST = 40;          // zihin patlamasi maliyeti
var SCAN_COST = 10;           // zihin taramasi maliyeti
var BOND_REQ_TICKS = 1200;    // bag istegi gecerlilik suresi (60 sn)
var MSG_MAX = 140;            // mesaj uzunlugu siniri
var MSG_RANGE = 0;            // 0 = sinirsiz, >0: bu kadar blok
```
