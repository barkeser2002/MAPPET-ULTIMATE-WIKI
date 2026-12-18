# doom.js — üst seviye kod

[← doom.js](index.md) · [← Master](../../wiki.md)

Parça 6/26 · [önceki](_ust-seviye-5.md) · [sonraki](_ust-seviye-7.md)

```javascript
    // Blockbuster resim / parcacik morph'lari (parlayan kureler, sok dalgalari, rune cemberleri, simsek sutunlari)
    // ve gercek isik. Resimler: world/mappet/textures/doom/fx_*.png. Kapatmak icin false (parcaciklar kalir).
    fx3d:            true,
    fxIsik:          true,           // patlama / isin / portalda cevreyi gercekten aydinlatan isik
    fxButce:         40,             // oyuncu basina tick'te en fazla bu kadar efekt morph'u gonderilir
    fxMenzil:        64,             // efektleri bu kadar blok uzaktaki oyuncular gorur
    secimSahne:      "doom_secim",   // hotbar'in ustundeki secim yazisi (world/mappet/huds/doom_secim.json)
    // --- OZEL SESLER (Mappet ses sistemi) ---
    // Paketteki ses dosyalari: world/mappet/sounds/doom/*.ogg. Dosya yoksa ya da eski Mappet'te Minecraft sesleri calar.
    ozelSes:         true,
    sesKlasor:       "doom/",
    sesMenzil:       32,         // blok
    sesSiddet:       1.0,        // 0-1, butun ozel seslerin carpani
    // --- GENEL ---
    partikul:        true,
    ses:             true,
    oyuncuyaHasar:   true,       // false: yetenekler oyunculara hasar vermez
    seriVurus:       true,       // seri yeteneklerde (bolt, isin, lanet) vanilla'nin yarim saniyelik hasar bagisikligini sifirla
    menzil:          40,         // isin, mermi ve bakis hedefi icin en uzak mesafe
    tusBypass:       true,       // mod acikken tetikleyici tuslari yalnizca yeteneklere gitsin (Mappet setHotkeyOverride ister)
    // --- UCUS ---
    ucusHiz:         [0.05, 0.11, 0.2],   // kademe 0, 1, 2 ucus hizi (0.05 = normal)
    ucusBedel:       [0.6, 1.4, 2.6],     // saniyede Tech
    // --- BLINK ---
    blinkMenzil:     28,
    // --- SHOCK ---
    sokHasar:        14,
    sokSekme:        4,          // kac hedefe seker
    sokSekmeMenzil:  6,
```
