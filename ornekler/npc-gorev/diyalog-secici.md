# Örnek: Diyalog seçici

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](diyalog-secici-2.md)

**Düzey:** Başlangıç · **Dosya:** [diyalog-secici.js](../../raw/ornekler/npc-gorev/diyalog-secici.js)

Konuşmaları panelde yazmayı seviyorsan: script yalnızca hangisinin açılacağına karar verir. İlk karşılaşma, görev sürerken, ödül zamanı ve sonrası için dört ayrı diyalog kullanılır.

> Oyunda denenmedi. Sözdizimi ve API çağrıları denetlendi, akış Mappet'i taklit eden bir ortamda çalıştırıldı.

## Kurulum

Adım adım anlatım: [NPC örneklerini kurma](kurulum.md). Script adı: `diyalog-secici`.

| Nerede | Tetikleyici | Fonksiyon | Sıklık |
| --- | --- | --- | --- |
| NPC | NPC etkileşim | `main` | - |
| `komutan_tanisma` diyaloğu | Tetikleyici düğümü | `kabul` | - |
| `komutan_odul` diyaloğu | Tetikleyici düğümü | `odul` | - |

- Panelde `kurt_avi` görevini ve `komutan_tanisma`, `komutan_bekliyor`, `komutan_odul`, `komutan_dost` diyaloglarını oluştur.

## Kod

```javascript
/*
 * diyalog-secici.js
 * Panelde hazırladığın diyaloglardan oyuncunun durumuna uyanı açar.
 *
 * Bağlama:
 *   NPC etkileşim tetikleyicisi              -> Script "diyalog-secici", fonksiyon "main"
 *   "komutan_tanisma" diyaloğundaki Tetikleyici düğümü -> fonksiyon "kabul"
 *   "komutan_odul" diyaloğundaki Tetikleyici düğümü    -> fonksiyon "odul"
 */

var GOREV = "kurt_avi";

// Yukarıdan aşağı bakılır; koşulu tutan ilk satırın diyaloğu açılır
var SIRA = [
    { diyalog: "komutan_odul",     kosul: hazir },
    { diyalog: "komutan_bekliyor", kosul: suruyor },
    { diyalog: "komutan_dost",     kosul: bitti },
    { diyalog: "komutan_tanisma" }
];
```
