# Örnek: Yaklaşınca laf atan NPC

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](yaklasinca-konusan-2.md)

**Düzey:** Başlangıç · **Dosya:** [yaklasinca-konusan.js](../../raw/ornekler/npc-gorev/yaklasinca-konusan.js)

Pazarcı, dilenci ya da tellal için: tıklamaya gerek kalmadan, menziline giren oyuncuya rastgele bir laf atar. Eğilerek geçen fark edilmez.

> Oyunda denenmedi. Sözdizimi ve API çağrıları denetlendi, akış Mappet'i taklit eden bir ortamda çalıştırıldı.

## Kurulum

Adım adım anlatım: [NPC örneklerini kurma](kurulum.md). Script adı: `yaklasinca-konusan`.

| Nerede | Tetikleyici | Fonksiyon | Sıklık |
| --- | --- | --- | --- |
| NPC | NPC tik | `main` | 20 |

## Kod

```javascript
/*
 * yaklasinca-konusan.js
 * Yanından geçen oyuncuya kendiliğinden laf atan NPC (pazarcı, dilenci, tellal).
 *
 * Bağlama: NPC tik tetikleyicisi -> Script "yaklasinca-konusan", fonksiyon "main", Sıklık 20
 */

var AD = "Pazarcı Nuri";
var YARICAP = 6;               // blok
var BEKLEME_SN = 45;           // aynı oyuncuya yeniden seslenmeden önce geçecek süre

var LAFLAR = [
    "Taze ekmek! Fırından yeni çıktı!",
    "Gel abi gel, bakmak bedava!",
    "Kılıcın körelmiş senin, bir bileyelim mi?",
    "Bugün son gün, yarın gemi kalkıyor!"
];
```
