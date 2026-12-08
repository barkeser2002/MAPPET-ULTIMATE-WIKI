# doom.js — üst seviye kod

[← doom.js](index.md) · [← Master](../../wiki.md)

Parça 1/11 · [sonraki](_ust-seviye-2.md)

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
//      Sonra sunucu konsolunda: /mp textures refresh
//   2) Tus atamalari: Sunucu ayarlari > "Tetikleyici kisayol tuslarini duzenle..." listesine asagidaki her tus
//      icin bir kayit ekle: tetikleyici = Script, script = doom, fonksiyon = tus.
//      Q, Z ve X kayitlarinda "Ac/kapat modu" (toggle) isaretli olmali: basili tuttukca calisir, birakinca biter.
//      Hazir liste: paketteki doom_tuslar.json (sunucu kapaliyken settings.json'a eklenir, bkz. KURULUM.txt).
//
//      Varsayilan tuslar (CFG.tuslar'dan degistir, sunucu ayarlarindaki listeyi de ayni tusa cek):
//        G  mod ac / kapa  (SHIFT+G: ayar paneli)     Y  ucus ac / kapa     U  ucus hizi (1, 2, 3)
//        R  Blink          F  Shock                   Q  Blast       [basili tut, birakinca firlar]
//        E  Force Field    V  Doombot (SHIFT+V: botlari geri cagir)
```
