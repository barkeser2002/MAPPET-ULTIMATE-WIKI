# doom.js — üst seviye kod

[← doom.js](index.md) · [← Master](../../wiki.md)

Parça 5/19 · [önceki](_ust-seviye-4.md) · [sonraki](_ust-seviye-6.md)

```javascript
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
    // --- OTOMATIK TUS KURULUMU (yeni Mappet: c.getServer().setHotkey) ---
    // Mod acilirken ve giriste eksik Doom tuslari sunucu ayarlarina kendiliginden eklenir.
    // Istenen tus baska bir scriptte doluysa tusYedek'teki ilk bos tus alinir. Hepsini yeniden dizmek: kur
    otoTus:          true,
    tusYedek:        ["K", "L", "O", "P", "I", "M", "F7", "F8", "F9"],
    scriptAdi:       "doom",     // bu dosyanin kimligi (mappet/scripts/doom.js). Bulunabilirse c.getScript() kullanilir.
    // --- GORUNUM ---
    // Mod acilinca oyuncu Doom karakterine (Blockbuster morph'u, DOOM_MORPH) burunur, kapaninca eski morph'una doner.
    morphGiy:        true,
    // --- OZEL SESLER (Mappet ses sistemi) ---
    // Paketteki ses dosyalari: world/mappet/sounds/doom/*.ogg. Dosya yoksa ya da eski Mappet'te Minecraft sesleri calar.
    ozelSes:         true,
    sesKlasor:       "doom/",
    sesMenzil:       32,         // blok
    sesSiddet:       1.0,        // 0-1, butun ozel seslerin carpani
    // --- GENEL ---
    partikul:        true,
```
