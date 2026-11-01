# ezoic_viltrumite.js — üst seviye kod

[← ezoic_viltrumite.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_ust-seviye-2.md)

```javascript
// =====================================================================
//  EZOIC VILTRUMITE — Invincible Güç Sistemi (Mappet 1.12.2)
// =====================================================================
//  6 yetenek, tek script, ayrı entry function'lar:
//
//   1) antiknockback  — Toggle: knockback yeme, sabit dur
//   2) punch          — Sağ tık: bakış yönünde yumruk, entity uçar + krater
//   3) thunderclap    — Bakış yönünde sweep saldırısı, 10 blok, blok kır
//   4) headbutt       — Roket gibi fırla, çarpınca patlama
//   5) rage           — 15sn buff: strength + speed + resistance + aura
//   6) seismicstomp   — Havadan yere vur, şok dalgası
//
//  Sadece "Ezoic" kullanabilir.
// =====================================================================

var EZOIC_NAME      = "Ezoic";
var RESTORE_TICKS   = 60;
var FB_LIFETIME     = 14;

var CD = {
    punch: 500,
    clap:  4000,
    headbutt: 6000,
    rage: 30000,
    stomp: 5000,
    speedblitz: 12000
};

// =====================================================================
//  Entry noktaları
// =====================================================================









// =====================================================================
//  Yardımcılar
// =====================================================================











// --- Blok yıkım sistemi ---






// Tek blok kır + geri yükle


// =====================================================================
//  1) ANTI-KNOCKBACK — Toggle (agresif versiyon)
//     HP düşüşü algılar → 5 tick boyunca tüm motion'u sıfırlar
```
