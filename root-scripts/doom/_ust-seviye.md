# doom.js — üst seviye kod

[← doom.js](index.md) · [← Master](../../wiki.md)

Parça 1/19 · [sonraki](_ust-seviye-2.md)

```javascript
// ============================================================================
//  DOOM - zirh (Tech) + buyu (Magic) guc seti  |  Mappet 1.12.2, Nashorn ES5
// ----------------------------------------------------------------------------
//  Iki enerji havuzu (Tech / Magic), 11 yetenek, ucus, sol ustte resimli HUD ve ayar paneli.
//  Guncel Mappet (1.3 ve sonrasi) icin: tus atamalari, tus bypass'i (setHotkeyOverride) ve doku kutuphanesi (mp.tex).
//
//  KURULUM  (ayrintisi paketteki KURULUM.txt'de)
//   1) Paketteki "mappet" klasorunu dunyanin klasorune kopyala:
//        mappet/scripts/doom.js + doom.js.json        (doom.js.json icinde Unique = 1b olmali)
//        mappet/huds/doom_hud.json                     resimli HUD
//        mappet/huds/doom_hud_yazi.json                yedek HUD (yalnizca yazi; resimler hazir degilse kullanilir)
//        mappet/textures/doom/*.png                    HUD, panel ve ikon resimleri
//        mappet/sounds/doom/*.ogg                      ozel ses efektleri (Mappet ses sistemi)
//      Sonra sunucu konsolunda: /mp textures refresh
//   2) Tus atamalari OTOMATIK (scriptten tus ekleyebilen yeni Mappet): bir kez
//        /mp script exec @p doom kur          (ya da konsoldan: /mp script exec ~ doom kur)
//      calistir ya da oyuncu olarak /mp script exec @p doom ile modu ac. Script tuslari sunucu ayarlarina
//      kendisi ekler (her tus kendi fonksiyonuna: tus_main, tus_blink ...; Q, Z, X toggle'li). Istenen tus baska
//      bir scriptte doluysa CFG.tusYedek'teki ilk bos tusu alir ve sohbete yazar. Mod acilirken ve giriste eksik
//      tuslari yeniden ekler. Tuslari panelden baska tusa tasirsan oyle kalir; CFG.tuslar'a gore yeniden dizmek
//      icin tekrar "kur", hepsini silmek icin "tusSil".
```
