# doom.js — üst seviye kod

[← doom.js](index.md) · [← Master](../../wiki.md)

Parça 2/9 · [önceki](_ust-seviye.md) · [sonraki](_ust-seviye-3.md)

```javascript
//      Bunlari tus tetikleyicisine baglarsan kaydin "toggle" kutusunu isaretle: tusa basili tuttukca calisir,
//      birakinca biter (tetikleyici "down" degerini 1 / 0 olarak yollar, script bunu kendisi okur).
//
//      HUD'da ve panelde tus harfi gormek istersen YET tablosundaki "harf" alanina bagladigin tusu yaz
//      (ornek: harf: "V"). Bos birakirsan yalnizca yetenek adi gorunur.
//   4) (Onerilir)      player_login + player_respawn -> doom / giris : mod aciksa dongu ve HUD geri gelir,
//                      ucarken cikan oyuncuda kalan ucus izni giriste geri alinir
//      (Istege bagli)  entity_damaged -> doom / hasar                : kalkan vurani geri iter
//   5) Doombot icin panoda "doombot" adli bir NPC sablonu olmali ("default" durumu, yapay zeka acik).
//      Yoksa "illusion" sablonu denenir; o sablonda kendini silen tick scripti varsa botlar erken kaybolur.
//
//  Telekinezide fare tekerlegi (hotbar yuvasi degisimi) tutulanlari yaklastirir / uzaklastirir.
//  SHIFT basiliyken: telekinezi birakirken firlatir, doombot botlari geri cagirir (firlat / botGeri ile ayni).
//
//  Not: doom.js.json icinde Unique = 1b olmali; oyuncularin anlik enerjisi RT tablosunda tutulur.
//  Not: Mappet'te setHotkeyOverride varsa (tus bypass), mod acikken sunucu ayarlarindaki tus tetikleyicilerinin
//       tuslari yalnizca tetikleyiciye gider: E envanteri acmaz, Q esya atmaz. Listedeki BUTUN tuslar bastirilir.
//       Eski Mappet'te bu adim sessizce atlanir. Istemiyorsan CFG.tusBypass = false yap.
//  Not: Death Ray'in kirdigi bloklar isinOnarSn saniye sonra geri gelir. Sunucu o arada kapanirsa kirik kalir;
//       istemiyorsan CFG.isinBlokKir = false yap.
// ============================================================================
var CFG = {
    baslik:          "DOOM",
```
