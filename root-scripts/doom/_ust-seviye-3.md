# doom.js — üst seviye kod

[← doom.js](index.md) · [← Master](../../wiki.md)

Parça 3/9 · [önceki](_ust-seviye-2.md) · [sonraki](_ust-seviye-4.md)

```javascript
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
    hudSahne:        "doom_hud", // world/mappet/huds/doom_hud.json ; "" = HUD sahnesi kullanma
    hudIndex:        0,          // sahnedeki yazi morph'unun sirasi
    hudGenislik:     160,        // panel genisligi (piksel)
    hudAralik:       4,          // HUD kac tick'te bir yenilenir
    hudZemin:        0xb0081c12, // panel zemini (ARGB)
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
    sokAzalma:       0.75,       // her sekmede hasar carpani
    // --- BLAST ---
    blastSarj:       40,         // tam sarj icin tick
```
