# eldrixkorku.js — üst seviye kod

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

Parça 11/11 · [önceki](_ust-seviye-10.md)

```javascript
    "Arazi Yükleniyor": { yap: sahne_yukleme, plan: function (s) { return { n: aralikKare(s, 5, 2, 400), t: 5 }; } },
    "Sahte Ban": { yap: sahne_ban, plan: function (s) { return { n: 1, t: 1 }; } },
    "Bağlantı Koptu": { yap: sahne_koptu, plan: function (s) { return { n: 1, t: 1 }; } },
    "Sistem Uyarısı": { yap: sahne_uyari, plan: function (s) { return { n: 1, t: 1 }; } },
    "Çökme Raporu": { yap: sahne_cokme, plan: function (s) { return { n: 1, t: 1 }; } }
};
var DURDUR_IKSIRLER = ["nausea", "blindness", "levitation", "slowness", "jump_boost", "speed", "night_vision", "weakness", "mining_fatigue"];
// Gösteri listesini SPEC'e yansıt
SPEC.gosteri.liste.o = adlar(SHOWLAR, "ad");
SPEC.gosteri.liste.v = SHOWLAR[0].ad;
```
