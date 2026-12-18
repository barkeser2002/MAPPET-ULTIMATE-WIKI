# doom.js — üst seviye kod

[← doom.js](index.md) · [← Master](../../wiki.md)

Parça 7/26 · [önceki](_ust-seviye-6.md) · [sonraki](_ust-seviye-8.md)

```javascript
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
    botCan:          60,
    botHasar:        6,
    botHiz:          1.25,
    // --- PORTAL ---
    portalYaricap:   1.25,
    portalUzak:      3.5,        // onune kac blok uzaga acilir
    portalBagisik:   20,         // gecen varlik kac tick tekrar gecemez
    // --- MYSTIC BOLT ---
    boltHasar:       5,
    boltAralik:      3,          // acikken kac tick'te bir atar
    // --- DEATH RAY ---
    isinBedel:       1.0,        // tick basina Tech VE Magic (100 enerji = 5 saniye)
    isinHasar:       7,          // her 5 tick'te
    isinBlokKir:     true,       // isin bloklari parcalar
    isinOnarSn:      12,         // kirilan bloklar kac saniye sonra geri gelir (0 = kalici)
    isinKirma:       ["minecraft:bedrock", "minecraft:obsidian", "minecraft:barrier",
```
