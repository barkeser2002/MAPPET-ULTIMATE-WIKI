# Örnek: Günlük programı olan NPC

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](gunluk-program-2.md)

**Düzey:** Orta · **Dosya:** [gunluk-program.js](../../raw/ornekler/npc-gorev/gunluk-program.js)

Köylüye bir hayat verir: sabah dükkânına yürür, öğlen yemeğe gider, gece evine döner. Sağ tıklanınca o anki işine uygun konuşur.

> Oyunda denenmedi. Sözdizimi ve API çağrıları denetlendi, akış Mappet'i taklit eden bir ortamda çalıştırıldı.

## Kurulum

Adım adım anlatım: [NPC örneklerini kurma](kurulum.md). Script adı: `gunluk-program`.

| Nerede | Tetikleyici | Fonksiyon | Sıklık |
| --- | --- | --- | --- |
| NPC | NPC tik | `tik` | 20 |
| NPC | NPC etkileşim | `tikla` | - |

- Hareket sekmesinde Hareket ettirilemez ve Devriye kapalı olsun; yürütmeyi script yapar.

## Kod

```javascript
/*
 * gunluk-program.js
 * Oyun saatine göre evi, işi ve hanı arasında yürüyen NPC.
 *
 * Bağlama (NPC'nin tetikleyicileri):
 *   NPC tik tetikleyicisi       -> fonksiyon "tik", Sıklık 20
 *   NPC etkileşim tetikleyicisi -> fonksiyon "tikla"
 */

var AD = "Demirci Osman";
var HIZ = 1.0;
var GEC_KALMA_SN = 40;         // bu sürede varamazsa hedefe ışınlanır (bir oyun saati 50 saniyedir)

// saat: oyun saati (6 = gün doğumu, 18 = gün batımı). Küçükten büyüğe sırala.
var PROGRAM = [
    { saat: 6,  is: "dükkâna gidiyor", x: 120, y: 64, z: 80,  soz: "Ateşi yakmam lazım, sonra konuşuruz." },
    { saat: 12, is: "yemekte",         x: 128, y: 64, z: 95,  soz: "İki lokma yiyeyim de kolum kalksın." },
    { saat: 14, is: "çalışıyor",       x: 120, y: 64, z: 80,  soz: "Buyur, kılıç mı zırh mı?" },
    { saat: 19, is: "handa",           x: 140, y: 64, z: 60,  soz: "Bir şerbet ısmarla da anlatayım." },
    { saat: 22, is: "evde uyuyor",     x: 105, y: 65, z: 110, soz: "Hırrr... Yarın gel..." }
];
```
