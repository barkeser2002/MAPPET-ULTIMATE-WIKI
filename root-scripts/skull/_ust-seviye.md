# skull.js — üst seviye kod

[← skull.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_ust-seviye-2.md)

```javascript
// =====================================================================
//  KURU KAFALAR  -  Mistik guc scripti (Mappet 1.12.2)
//  Script adi: kuru_kafalar   (Mappet panelinde sonuna .js yazma)
//
//  Gucu acinca arkanda 5 dev kafatasi yukselir; her birinin agzindan
//  kirmizi bir isin cikip baktigin noktada birlesir.
//
//  Giris noktalari (tusa / item'a / komut blogu'na / katilma tetikleyicisine bagla):
//     main(c)          -> Guc panelini (GUI) acar
//     power_on(c)      -> Gucu dogrudan acar
//     power_off(c)     -> Gucu dogrudan kapatir
//     power_toggle(c)  -> Ac / kapat
//     salvo(c)         -> Buyuk kizil salvo (gucun acik olmasi gerekir)
//     restore(c)       -> Oyuncu girince acik kalan gucu yeniden baslatir
//
//  Panel: GUC / AYARLAR / EFEKTLER sekmeleri. Ayarlar oyuncunun kendi
//  state'lerinde kalici saklanir (sunucu yeniden baslasa da kaybolmaz).
//
//  Turkce karakterler \u kodlariyla yazildi, dosya kodlamasi fark etmez.
//  Nashorn (ES5) uyumlu.
// =====================================================================
var TITLE_TXT = "KURU KAFALAR";
var SUB_TXT = "Kafatas\u0131 ordusu arkandan y\u00fckselir";
var CHAT = "\u00a74[\u00a7cKuru Kafalar\u00a74] \u00a7f";
var HIT_NPCS = false;                 // Mappet NPC'lerine de hasar verilsin mi
var SALVO_COOLDOWN = 200;             // buyuk salvo bekleme suresi (tick)
var SALVO_TICKS = 28;                 // buyuk salvo suresi (tick)
// varsayilan ayarlar (oyuncu panelden degistirebilir)
var DEF = { range: 30, dmg: 1, assist: 1, mobs: 1, players: 0, crouch: 0, fx: 1, glow: 1, quality: 2, size: 1 };
var PW = 300, PH = 292;
// ---------------------------------------------------------------- kafatasi (16x16)
```
