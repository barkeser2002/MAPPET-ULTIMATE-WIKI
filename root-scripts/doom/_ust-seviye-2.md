# doom.js — üst seviye kod

[← doom.js](index.md) · [← Master](../../wiki.md)

Parça 2/26 · [önceki](_ust-seviye.md) · [sonraki](_ust-seviye-3.md)

```javascript
//        SHIFT + sag tik          Ucus: hiz kademesi, Doombot: geri cagir, Telekinezi: firlat, digerleri: secim menusu
//      Esya sayisi = kalan bekleme (saniye). Hotbar'in ustunde secili yetenek, bedeli ve durumu yazar
//      (mappet/huds/doom_secim.json). Mod kapaninca hotbar geri gelir; mod acikken toplanan esyalar envanterde kalir.
//      Telekinezi acikken tekerlek tutulan nesneyi yaklastirir / uzaklastirir (yetenek degistirmez).
//
//      TUSLA KULLANIM (istege bagli, CFG.otoTus = true; scriptten tus ekleyebilen yeni Mappet gerekir):
//        /mp script exec @p doom kur  tuslari sunucu ayarlarina ekler (tus_main, tus_blink ...; Q, Z, X toggle'li).
//      Istenen tus baska bir scriptte doluysa CFG.tusYedek'teki ilk bos tusu alir; hepsini silmek icin "tusSil".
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
```
