# klon_siluet.js — üst seviye kod

[← klon_siluet.js](index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](_ust-seviye-3.md) · [sonraki](_ust-seviye-5.md)

```javascript
    { n:"§aSprint",        d:"Sadece sprint (CTRL) sirasinda. /speed degerinden bagimsiz — yururken ASLA cikmaz." },
    { n:"§eHiz",           d:"Sadece 'Hiz esigi' ustunde. Elytra / ucus / at icin." },
    { n:"§bSprint + Hiz",  d:"Hem sprint basili hem esik asilmis olmali (en sikisi)." }
];

// 1.12.2 partikul isimleri (yanlis isim sessizce calismaz!)
var PARTS = [
    { p:"",           n:"§8Yok" },
    { p:"cloud",      n:"§fBulut" },
    { p:"largesmoke", n:"§8Duman" },
    { p:"portal",     n:"§5Portal" },
    { p:"witchMagic", n:"§dBuyu" },
    { p:"endRod",     n:"§bEnd Rod" },
    { p:"flame",      n:"§6Alev" }
];

var PRESETS = {
    hafif:   { ghost:1, life:6,  alpha:55,  min:0.60, part:0, mode:0 },
    normal:  { ghost:3, life:11, alpha:100, min:0.45, part:0, mode:0 },
    yogun:   { ghost:5, life:18, alpha:85,  min:0.40, part:1, mode:0 },
    delilik: { ghost:8, life:30, alpha:70,  min:0.30, part:1, mode:0 }
};

var ST_ON    = "sil_aktif";
var ST_RUN   = "sil_run";
var ST_ALIVE = "sil_alive";   // dongu kalp atisi (reload sonrasi kilitlenmesin)
var ST_PART  = "sil_part";
var ST_MODE  = "sil_mode";
var ST_KILIK = "sil_kilik";   // secili siluet morph'u (NBT string), "" = kendi morphun

// =====================================================================
//  ENTRY
// =====================================================================





// =====================================================================
//  AC / KAPA
// =====================================================================




// =====================================================================
//  MENU
```
