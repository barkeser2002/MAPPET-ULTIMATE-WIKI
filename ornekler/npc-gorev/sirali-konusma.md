# Örnek: Sırayla konuşan NPC

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](sirali-konusma-2.md)

**Düzey:** Başlangıç · **Dosya:** [sirali-konusma.js](../../raw/ornekler/npc-gorev/sirali-konusma.js)

Uzun bir hikâyeyi parça parça anlatan NPC. Her tıklama bir satır ilerler; son satırda hediye verilir ve sonra hep aynı söz söylenir.

> Oyunda denenmedi. Sözdizimi ve API çağrıları denetlendi, akış Mappet'i taklit eden bir ortamda çalıştırıldı.

## Kurulum

Adım adım anlatım: [NPC örneklerini kurma](kurulum.md). Script adı: `sirali-konusma`.

| Nerede | Tetikleyici | Fonksiyon | Sıklık |
| --- | --- | --- | --- |
| NPC | NPC etkileşim | `main` | - |

## Kod

```javascript
/*
 * sirali-konusma.js
 * Her sağ tıkta sıradaki cümleyi söyleyen, sonunda bir kez hediye veren NPC.
 *
 * Bağlama: NPC etkileşim tetikleyicisi -> Script "sirali-konusma", fonksiyon "main"
 */

var AD = "Yaşlı Balıkçı";
var BASA_DON_DK = 10;          // bu kadar dakika konuşulmazsa hikâye baştan başlar

var SATIRLAR = [
    "Gel evlat, otur. Sana bu gölün hikâyesini anlatayım.",
    "Eskiden burada koca bir köy vardı. Bir gece sular yükseldi...",
    "Sabah olduğunda yalnızca kilisenin çan kulesi görünüyordu.",
    "Hâlâ bazı geceler o çanın sesini duyarım.",
    "Al bunu. Bir gün aşağı inecek olursan işine yarar."
];

var HEDIYE = { esya: "minecraft:prismarine_crystals", adet: 3 };
var TEKRAR = "Anlatacağımı anlattım evlat. Göle dikkat et.";
```
