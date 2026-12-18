# doom.js — üst seviye kod

[← doom.js](index.md) · [← Master](../../wiki.md)

Parça 6/19 · [önceki](_ust-seviye-5.md) · [sonraki](_ust-seviye-7.md)

```javascript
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
    blastHasar:      [8, 26],    // en az, en cok (sarja gore)
    blastYaricap:    [2.5, 5.0],
    blastHiz:        1.5,        // blok / tick
    blastBlokKir:    false,      // true: gercek patlama, bloklari kirar
    // --- FORCE FIELD ---
    kalkanBedel:     6.0,        // saniyede Tech
    kalkanYaricap:   2.2,
    kalkanItme:      0.9,
    kalkanKirilma:   100,        // Tech bitince kac tick kullanilamaz
    // --- TELEKINESIS ---
    tkBedel:         2.5,        // saniyede Magic
    tkEnCok:         8,          // ayni anda en cok kac varlik
    tkAci:           20,         // bakis konisi (derece)
    tkMenzil:        26,
    tkAdim:          1.5,        // tekerlek basina mesafe
    // --- DOOMBOT ---
    botSablon:       "doombot",  // yoksa "illusion" denenir
    botDurum:        "default",
    botSayi:         3,
    botSure:         1800,       // tick (90 sn)
```
