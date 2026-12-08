# doom.js — üst seviye kod

[← doom.js](index.md) · [← Master](../../wiki.md)

Parça 2/11 · [önceki](_ust-seviye.md) · [sonraki](_ust-seviye-3.md)

```javascript
//        C  Telekinesis    (SHIFT basiliyken birakirsan firlatir; fare tekerlegi yaklastirir / uzaklastirir)
//        B  Portal (A, B, kapat)    Z  Mystic Bolt [basili tut]    N  Curse
//        X  Death Ray      [basili tut]    H  Judgment
//
//      Mod acikken bu tuslarin Minecraft'taki isi calismaz (E envanteri acmaz, Q esya atmaz, F el degistirmez).
//      Mod kapaliyken G disindaki tuslar Doom'a hicbir sey yaptirmaz ve Minecraft'taki islerini yapar.
//      Oyuncu Mappet ayarlarinda "Sunucu tuslarimi devralabilsin" secenegini kapatirsa yetenekler yine calisir,
//      yalnizca tuslarin Minecraft isi de calisir.
//
//   3) Tus yerine baska tetikleyici de kullanilabilir: her yetenek ayri bir fonksiyondur (script = doom):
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
//      [surekli] yetenekler: ilk cagri baslatir, ikinci cagri bitirir (tetikleyici "down" 1 / 0 yollarsa basili tutma).
//   4) (Onerilir)      player_login + player_respawn -> doom / giris : mod aciksa dongu ve HUD geri gelir,
```
