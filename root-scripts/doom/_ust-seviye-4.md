# doom.js — üst seviye kod

[← doom.js](index.md) · [← Master](../../wiki.md)

Parça 4/19 · [önceki](_ust-seviye-3.md) · [sonraki](_ust-seviye-5.md)

```javascript
//       bastirir, baska scriptlere ait olanlari da. Istemiyorsan CFG.tusBypass = false yap.
//       Eski Mappet'te bu adim ve resimler sessizce atlanir; HUD yazili haliyle acilir.
//  Not: Death Ray'in kirdigi bloklar isinOnarSn saniye sonra geri gelir. Sunucu o arada kapanirsa kirik kalir;
//       istemiyorsan CFG.isinBlokKir = false yap.
// ============================================================================
var CFG = {
    baslik:          "DOOM",
    onek:            "\u00a72[DOOM] \u00a77",
    // --- YETKI ---
    herkesKullansin: true,       // false: yalnizca "yetkililer" listesindekiler kullanir
    yetkililer:      [],         // ornek: ["Ali", "Veli"]
    // --- ENERJI ---
    techMax:         100,
    magicMax:        100,
    techYenile:      3.0,        // saniyede
    magicYenile:     3.0,        // saniyede
    yenileBekleme:   30,         // harcadiktan kac tick sonra yenilenme baslar
    // --- HUD ---
    hudSahne:        "doom_hud",      // resimli HUD: world/mappet/huds/doom_hud.json ; "" = kullanma
    hudSahneYazi:    "doom_hud_yazi", // yedek HUD (yalnizca yazi): resimler hazir degilse ya da hudGrafik = false
    hudGrafik:       true,            // false: hep yazili HUD
    hudIndex:        0,          // sahnedeki yazi morph'unun sirasi (resimli sahnede 1 plaka, 2 Tech, 3 Magic cubugu)
    hudGenislik:     160,        // yazi alaninin genisligi (piksel)
    hudAralik:       4,          // HUD kac tick'te bir yenilenir
    hudZemin:        0xb0081c12, // yazili HUD zemini (ARGB)
    hudZeminGrafik:  0xc8081610, // resimli HUD'da plakanin altindaki yazi alaninin zemini (ARGB)
    doku:            "doom/",    // resimlerin doku kutuphanesindeki klasoru (world/mappet/textures/doom/)
    // --- TUSLAR ---
```
