# doom.js — üst seviye kod

[← doom.js](index.md) · [← Master](../../wiki.md)

Parça 3/26 · [önceki](_ust-seviye-2.md) · [sonraki](_ust-seviye-4.md)

```javascript
//   4) (Onerilir)      player_login + player_respawn -> doom / giris : mod aciksa dongu ve HUD geri gelir,
//                      ucarken cikan oyuncuda kalan ucus izni giriste geri alinir
//      (Istege bagli)  entity_damaged -> doom / hasar                : kalkan vurani geri iter
//   5) Doombot icin panoda "doombot" adli bir NPC sablonu olmali ("default" durumu, yapay zeka acik).
//      Yoksa "illusion" sablonu denenir; o sablonda kendini silen tick scripti varsa botlar erken kaybolur.
//
//  Telekinezide fare tekerlegi (hotbar yuvasi degisimi) tutulanlari yaklastirir / uzaklastirir.
//  SHIFT basiliyken: telekinezi birakirken firlatir, doombot botlari geri cagirir (firlat / botGeri ile ayni).
//
//  Gorunum: mod acilinca oyuncu Doom karakterine (DOOM_MORPH, Blockbuster) burunur, kapaninca eski morph'una doner.
//           Her yetenek karaktere kendi hareketini oynatir (POZ / ANIM tablolari, CFG.morphAnim).
//  3D efektler: parlayan kureler, sok dalgalari, rune cemberleri, simsek sutunlari, portal girdabi, kalkan kabarcigi,
//           roket alevi ve gercek isik (Blockbuster morph'lari, textures/doom/fx_*.png). Kapatmak: CFG.fx3d = false.
//  Sesler: yetenekler world/mappet/sounds/doom/*.ogg dosyalarini calar (playAudio); kalkan, telekinezi, isin ve
//          ucusta oyuncuyu izleyen dongu sesi vardir. Dosya yoksa ya da eski Mappet'te Minecraft sesleri calar.
//  Not: doom.js.json icinde Unique = 1b olmali; oyuncularin anlik enerjisi RT tablosunda tutulur.
//  Not: Tus bypass'i (setHotkeyOverride) mod acikken sunucu ayarlarindaki BUTUN tus tetikleyicilerinin tuslarini
//       bastirir, baska scriptlere ait olanlari da. Istemiyorsan CFG.tusBypass = false yap.
//       Eski Mappet'te bu adim ve resimler sessizce atlanir; HUD yazili haliyle acilir.
```
