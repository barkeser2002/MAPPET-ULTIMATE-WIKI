# doom.js — üst seviye kod

[← doom.js](index.md) · [← Master](../../wiki.md)

Parça 3/11 · [önceki](_ust-seviye-2.md) · [sonraki](_ust-seviye-4.md)

```javascript
//                      ucarken cikan oyuncuda kalan ucus izni giriste geri alinir
//      (Istege bagli)  entity_damaged -> doom / hasar                : kalkan vurani geri iter
//   5) Doombot icin panoda "doombot" adli bir NPC sablonu olmali ("default" durumu, yapay zeka acik).
//      Yoksa "illusion" sablonu denenir; o sablonda kendini silen tick scripti varsa botlar erken kaybolur.
//
//  Telekinezide fare tekerlegi (hotbar yuvasi degisimi) tutulanlari yaklastirir / uzaklastirir.
//  SHIFT basiliyken: telekinezi birakirken firlatir, doombot botlari geri cagirir (firlat / botGeri ile ayni).
//
//  Not: doom.js.json icinde Unique = 1b olmali; oyuncularin anlik enerjisi RT tablosunda tutulur.
//  Not: Tus bypass'i (setHotkeyOverride) mod acikken sunucu ayarlarindaki BUTUN tus tetikleyicilerinin tuslarini
//       bastirir, baska scriptlere ait olanlari da. Istemiyorsan CFG.tusBypass = false yap.
//       Eski Mappet'te bu adim ve resimler sessizce atlanir; HUD yazili haliyle acilir.
//  Not: Death Ray'in kirdigi bloklar isinOnarSn saniye sonra geri gelir. Sunucu o arada kapanirsa kirik kalir;
//       istemiyorsan CFG.isinBlokKir = false yap.
// ============================================================================
var CFG = {
    baslik:          "DOOM",
    onek:            "\u00a72[DOOM] \u00a77",
    // --- YETKI ---
    herkesKullansin: true,       // false: yalnizca "yetkililer" listesindekiler kullanir
    yetkililer:      [],         // ornek: ["Ali", "Veli"]
    // --- ENERJI ---
    techMax:         100,
    magicMax:        100,
    techYenile:      3.0,        // saniyede
    magicYenile:     3.0,        // saniyede
    yenileBekleme:   30,         // harcadiktan kac tick sonra yenilenme baslar
    // --- HUD ---
```
