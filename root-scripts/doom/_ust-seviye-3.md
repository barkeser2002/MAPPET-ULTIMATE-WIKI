# doom.js — üst seviye kod

[← doom.js](index.md) · [← Master](../../wiki.md)

Parça 3/19 · [önceki](_ust-seviye-2.md) · [sonraki](_ust-seviye-4.md)

```javascript
//        doombot     Doombot                   botGeri     botlari geri cagir
//        telekinezi  Telekinesis  (ac / kapa)  firlat      tutulanlari baktigin yone firlat
//        portal      Portal  (A, B, kapat)     bolt        Mystic Bolt  [surekli]
//        lanet       Curse                     isin        Death Ray    [surekli]
//        ulti        Judgment
//      [surekli] yetenekler: ilk cagri baslatir, ikinci cagri bitirir (tetikleyici "down" 1 / 0 yollarsa basili tutma).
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
//  Sesler: yetenekler world/mappet/sounds/doom/*.ogg dosyalarini calar (playAudio); kalkan, telekinezi, isin ve
//          ucusta oyuncuyu izleyen dongu sesi vardir. Dosya yoksa ya da eski Mappet'te Minecraft sesleri calar.
//  Not: doom.js.json icinde Unique = 1b olmali; oyuncularin anlik enerjisi RT tablosunda tutulur.
//  Not: Tus bypass'i (setHotkeyOverride) mod acikken sunucu ayarlarindaki BUTUN tus tetikleyicilerinin tuslarini
```
