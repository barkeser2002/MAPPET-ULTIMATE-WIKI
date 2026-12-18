# doom.js — üst seviye kod

[← doom.js](index.md) · [← Master](../../wiki.md)

Parça 5/26 · [önceki](_ust-seviye-4.md) · [sonraki](_ust-seviye-6.md)

```javascript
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
    otoTus:          false,   // yetenek cubugu varken tus gerekmez; tus da istersen true yap
    tusYedek:        ["K", "L", "O", "P", "I", "M", "F7", "F8", "F9"],
    scriptAdi:       "doom",     // bu dosyanin kimligi (mappet/scripts/doom.js). Bulunabilirse c.getScript() kullanilir.
    // --- GORUNUM ---
    // Mod acilinca oyuncu Doom karakterine (Blockbuster morph'u, DOOM_MORPH) burunur, kapaninca eski morph'una doner.
    morphGiy:        true,
    // Her yetenek karaktere kendi hareketini oynatir (kollar, govde, havalanma). Yalnizca Doom morph'u giyiliyken.
    morphAnim:       true,
    // --- YETENEK CUBUGU (tussuz kullanim) ---
    // Mod acikken hotbar yetenek menusu olur: tekerlek secer, sag tik kullanir, Q secim menusunu acar.
    // Hotbar'daki esyalar yedeklenir, mod kapaninca geri gelir. Kapatmak icin false (o zaman tuslar/fonksiyonlar).
    cubuk:           true,
    // --- 3D EFEKTLER ---
```
