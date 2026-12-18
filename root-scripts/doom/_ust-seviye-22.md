# doom.js — üst seviye kod

[← doom.js](index.md) · [← Master](../../wiki.md)

Parça 22/26 · [önceki](_ust-seviye-21.md) · [sonraki](_ust-seviye-23.md)

```javascript
    blast_bit: [[0, "atis", 2, 8], [6, "geriTep", 4, 11], [14, "", 8, 21]],
    kalkan:    [[0, "kalkanAc", 4, 11]],
    bot:       [[0, "cagir1", 5, 5], [7, "cagir2", 3, 8], [18, "", 8, 21]],
    botGeri:   [[0, "geriCagir", 4, 11], [12, "", 8, 21]],
    tk:        [[0, "hazir", 3, 5]],
    tk_bit:    [[0, "savurma", 3, 5], [4, "firlat", 2, 8], [14, "", 8, 21]],
    portal:    [[0, "portal1", 4, 5], [5, "portal2", 5, 11], [18, "", 8, 21]],
    bolt:      [[0, "gokCagir", 4, 5], [6, "isaret", 2, 8], [16, "", 8, 21]],
    lanet:     [[0, "pence", 4, 5], [8, "lanet", 6, 14], [22, "", 8, 21]],
    isin:      [[0, "sarj", 6, 5]],
    isin_bit:  [[0, "geriTep", 3, 11], [10, "", 8, 21]],
    ulti:      [[0, "cokme", 4, 5], [5, "ultiYuk", 10, 11]],
    ulti_bit:  [[0, "ultiDus", 4, 8], [10, "hazir", 6, 21], [20, "", 8, 21]],
    ucus:      [[0, "cokme", 2, 5], [3, "ucus", 6, 11]],
    ucus_bit:  [[0, "hazir", 6, 17], [10, "", 8, 21]]
};
var DURUS_POZ = { ulti: "ulti", isin: "isin", blast: "sarj", tk: "tk", kalkan: "kalkan", ucus: "ucus", hizlan: "hizlan" };
var ANIM_PARCA = null;      // DOOM_MORPH'un poz oncesi / sonrasi parcalari ve temel P'ler
// ============================================================================
//  YETENEK CUBUGU  (tussuz kullanim: hotbar = yetenek menusu, tekerlek = secim)
// ============================================================================
// Mod acilinca hotbar'daki esyalar yedeklenir (oyuncu verisine, state doom_hotbar) ve 9 yuvaya yetenek
// ikonlu esyalar konur. Orta yuva (5. yuva) secili yetenektir; fare tekerlegi ya da 1-9 tuslari cubugu
// dondurur, secili yetenek hep ortada kalir. 12 yetenek: Ucus + 11 guc.
//   sag tik             secili yetenegi kullanir
```
