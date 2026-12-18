# doom.js — üst seviye kod

[← doom.js](index.md) · [← Master](../../wiki.md)

Parça 2/19 · [önceki](_ust-seviye.md) · [sonraki](_ust-seviye-3.md)

```javascript
//      Eski Mappet'te: Sunucu ayarlari > "Tetikleyici kisayol tuslarini duzenle..." listesine her tus icin bir
//      kayit ekle (script = doom, fonksiyon = tus; Q, Z, X toggle) ya da doom_tuslar.json'u kullan (KURULUM.txt).
//
//      Varsayilan tuslar (CFG.tuslar'dan degistir, sonra "kur"):
//        G  mod ac / kapa  (SHIFT+G: ayar paneli)     Y  ucus ac / kapa     U  ucus hizi (1, 2, 3)
//        R  Blink          F  Shock                   Q  Blast       [basili tut, birakinca firlar]
//        E  Force Field    V  Doombot (SHIFT+V: botlari geri cagir)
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
```
