# simbiyort.js — üst seviye kod

[← simbiyort.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](_ust-seviye.md)

```javascript
    "Artık yalnız değilsin.",
    "Onlar zayıf. Biz değiliz.",
    "Sessiz ol... dinle...",
    "Kanında akıyorum."
];
// renkler (0..1 RGB)
var C_BASE = [0.32, 0.0, 0.55];   // mor
var C_DARK = [0.05, 0.0, 0.10];   // siyaha yakın
var C_HOT  = [0.80, 0.02, 0.10];  // kızıl (kontrol / öfke)
var C_EYE  = [0.90, 0.65, 1.00];  // gözler
// ------------------------- DURUM -------------------------------------
var bonds = {};   // simbiyotAdı -> { host, mode, t, rage, cdWave, cdRage }
var looping = false;
```
