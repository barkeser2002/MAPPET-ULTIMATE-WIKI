# MercanRey2.js — üst seviye kod

[← MercanRey2.js](index.md) · [← Master](../../wiki.md)

Parça 6/7 · [önceki](_ust-seviye-5.md) · [sonraki](_ust-seviye-7.md)

```javascript
        id: "enigma",
        aliases: ["enigma", "rey"],
        className: "Enigma / Rey baglantisi",
        group: "Kurbanlar",
        will: "mutlak",
        playerData: true,
        tags: ["analysis", "knockout_ball", "teleport_ball", "gm3", "absolute_will"],
        enemies: ["Aile Uyeleri dusmanlari"],
        access: [],
        weakness: "bilgi toplamadan mat eksik kalir",
        plan: "bilgi seviyesi yukselt, sonra Cha ile kesinlestir"
    }
];

var ITEM_RULES = [
    { words: ["great master maskesi", "master mask", "great master mask"], kind: "kilitli", note: "Great Master maskesi calinamaz/kopyalanamaz; bayginken elden alinabilir penceresi var" },
    { words: ["spine gun", "spine"], kind: "kilitli", note: "Spine Gun dagitilamaz; Yuce Usta konseye verebilir" },
    { words: ["golden revolver"], kind: "kilitli", note: "Golden Revolver sadece Entity303 ve Yuce Usta tarafindan calinabilir" },
    { words: ["resetting sword", "resetting"], kind: "ozel", note: "Resetting Sword elden ele dagitilamaz; Lady/Hades penceresi disinda alinmaz" },
    { words: ["tft asa", "t.f.t asa", "primordial staff"], kind: "ozel", note: "TFT asalari calinabilir/yok edilebilir ama baskasi kullanamaz" },
    { words: ["voidlar eldiveni", "void glove"], kind: "kilitli", note: "Voidlar Eldiveni calinamaz/kopyalanamaz" },
    { words: ["glitch cube", "glitch cupe", "glitch kup"], kind: "kilitli", note: "Glitch Cube sadece Marcus/Minebay doktorlari tutabilir" },
    { words: ["worldbuster", "world buster"], kind: "kilitli", note: "WorldBuster sadece Chris tarafindan bulundurulup aktive edilir" },
```
