# doom.js — üst seviye kod

[← doom.js](index.md) · [← Master](../../wiki.md)

Parça 4/11 · [önceki](_ust-seviye-3.md) · [sonraki](_ust-seviye-5.md)

```javascript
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
    // fonksiyon adi -> tus. Harf (A-Z), rakam (0-9) ya da LWJGL tus kodu (sayi). "" = bu fonksiyona tus yok.
    // Her tus sunucu ayarlarindaki tus tetikleyicisi listesinde de olmali (script = doom, fonksiyon = tus).
    tuslar: {
        main:       "G",    // mod ac / kapa, SHIFT ile ayar paneli
        ucus:       "Y",
        hiz:        "U",
        blink:      "R",
        shock:      "F",
        blast:      "Q",    // toggle
        kalkan:     "E",
        doombot:    "V",    // SHIFT ile botlari geri cagirir
        telekinezi: "C",    // SHIFT basiliyken birakirsan firlatir
        portal:     "B",
        bolt:       "Z",    // toggle
        lanet:      "N",
        isin:       "X",    // toggle
        ulti:       "H"
    },
    // --- GENEL ---
    partikul:        true,
    ses:             true,
    oyuncuyaHasar:   true,       // false: yetenekler oyunculara hasar vermez
```
