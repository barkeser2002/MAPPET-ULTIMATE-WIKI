# doom.js — üst seviye kod

[← doom.js](index.md) · [← Master](../../wiki.md)

Parça 1/26 · [sonraki](_ust-seviye-2.md)

```javascript
// ============================================================================
//  DOOM - zirh (Tech) + buyu (Magic) guc seti  |  Mappet 1.12.2, Nashorn ES5
// ----------------------------------------------------------------------------
//  Iki enerji havuzu (Tech / Magic), 11 yetenek, ucus, tussuz yetenek cubugu (hotbar), sol ustte resimli HUD ve ayar paneli.
//  Guncel Mappet (1.3 ve sonrasi) icin: tus atamalari, tus bypass'i (setHotkeyOverride) ve doku kutuphanesi (mp.tex).
//
//  KURULUM  (ayrintisi paketteki KURULUM.txt'de)
//   1) Paketteki "mappet" klasorunu dunyanin klasorune kopyala:
//        mappet/scripts/doom.js + doom.js.json        (doom.js.json icinde Unique = 1b olmali)
//        mappet/huds/doom_hud.json                     resimli HUD
//        mappet/huds/doom_hud_yazi.json                yedek HUD (yalnizca yazi; resimler hazir degilse kullanilir)
//        mappet/huds/doom_secim.json                   yetenek cubugunun secim yazisi (hotbar'in ustu)
//        mappet/textures/doom/*.png                    HUD, panel ve ikon resimleri
//        mappet/sounds/doom/*.ogg                      ozel ses efektleri (Mappet ses sistemi)
//      Sonra sunucu konsolunda: /mp textures refresh
//   2) TUSSUZ KULLANIM (varsayilan, CFG.cubuk = true): modu ac
//        /mp script exec @p doom            ya da    /mp script exec @p doom esya  -> "Doom Cekirdegi" esyasi
//      (Cekirdek: sag tik mod ac / kapa, SHIFT + sag tik ayar paneli.) Mod acilinca hotbar'daki esyalar yedeklenir
//      ve hotbar yetenek menusu olur: 12 ikon (Ucus + 11 guc), secili yetenek hep ortadaki yuvadadir.
//        fare tekerlegi / 1-9     yetenek sec              sag tik          secili yetenegi kullan
//        Q (esyayi at)            secim menusu (12 kart + "Modu kapat")
```
