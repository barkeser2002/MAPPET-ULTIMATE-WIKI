# doom.js — üst seviye kod

[← doom.js](index.md) · [← Master](../../wiki.md)

Parça 1/9 · [sonraki](_ust-seviye-2.md)

```javascript
// ============================================================================
//  DOOM - zirh (Tech) + buyu (Magic) guc seti  |  Mappet 1.12.2, Nashorn ES5
// ----------------------------------------------------------------------------
//  Iki enerji havuzu (Tech / Magic), 11 yetenek, ucus, sol ustte HUD ve ayar paneli.
//  Scriptin icinde tus kodu YOKTUR: her sey ayri bir fonksiyondur, hangi tetikleyiciye baglayacagini sen secersin.
//
//  KURULUM
//   1) doom.js + doom.js.json        -> world/mappet/scripts/
//   2) doom_hud.json                 -> world/mappet/huds/       (yoksa enerji aksiyon cubugunda gorunur)
//   3) Asagidaki fonksiyonlari istedigin tetikleyiciye bagla (tus tetikleyicisi, esya, NPC, bolge, komut...):
//      tetikleyiciye "Script" blogu koy, script = doom, fonksiyon = asagidaki adlardan biri.
//
//        main        mod ac / kapa (SHIFT basiliyken cagrilirsa ayar panelini acar)
//        modAc       yalnizca ac               modKapat    yalnizca kapat
//        panel       ayar paneli
//        ucus        ucus ac / kapa            hiz         ucus hiz kademesi (1, 2, 3, sonra yine 1)
//        blink       Blink                     shock       Shock
//        blast       Blast        [surekli]    kalkan      Force Field  (ac / kapa)
//        doombot     Doombot                   botGeri     botlari geri cagir
//        telekinezi  Telekinesis  (ac / kapa)  firlat      tutulanlari baktigin yone firlat
//        portal      Portal  (A, B, kapat)     bolt        Mystic Bolt  [surekli]
//        lanet       Curse                     isin        Death Ray    [surekli]
//        ulti        Judgment
//
//      [surekli] yetenekler: ilk cagri baslatir, ikinci cagri bitirir (blast'ta ikinci cagri topu firlatir).
```
