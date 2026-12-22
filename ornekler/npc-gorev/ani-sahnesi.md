# Örnek: Anı sahnesi

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](ani-sahnesi-2.md)

**Düzey:** Orta · **Dosya:** [ani-sahnesi.js](../../raw/ornekler/npc-gorev/ani-sahnesi.js)

Yanan değirmende bir bloğa dokunan oyuncu geçmişi görür: baba ile kızı konuşur, sonra duman olup giderler. Oyuncu hareketini kaybetmez; çevredeki herkes sahneyi izler.

> Oyunda denenmedi. Sözdizimi ve API çağrıları denetlendi, akış Mappet'i taklit eden bir ortamda çalıştırıldı.

## Kurulum

Adım adım anlatım: [NPC örneklerini kurma](kurulum.md). Script adı: `ani-sahnesi`.

| Nerede | Tetikleyici | Fonksiyon | Sıklık |
| --- | --- | --- | --- |
| Genel tetikleyiciler | Blok: oyuncu etkileşime girdi | `dokun` | - |
| Hayalet NPC'ler | NPC tik | `omur` | 20 |

- `hayalet_kiz` ve `hayalet_baba` NPC'lerini yarı saydam bir morph ile oluştur; Hareket ettirilemez açık olsun.

## Kod

```javascript
/*
 * ani-sahnesi.js
 * Eski bir eşyaya dokununca geçmişten kısa bir anı canlanır: iki hayalet konuşur ve kaybolur.
 *
 * Bağlama:
 *   Genel tetikleyiciler > Blok: oyuncu etkileşime girdi -> fonksiyon "dokun"
 *   Hayalet NPC'lerin NPC tik tetikleyicisi              -> fonksiyon "omur", Sıklık 20
 */

var BLOK = { x: 82, y: 66, z: -214 };                   // dokunulan blok
var DUYMA = 20;                                         // anıyı görenlerin uzaklığı

var HAYALETLER = [
    { npc: "hayalet_kiz",  x: 84.5, y: 66, z: -211.5, yaw: 90 },
    { npc: "hayalet_baba", x: 81.5, y: 66, z: -211.5, yaw: -90 }
];

// [bekleme tiki, konuşan, söz]
var SOZLER = [
    [30, "Kız",  "Baba, değirmen neden dönmüyor?"],
    [60, "Baba", "Dere kurudu kızım. Ama merak etme, bahara döner."],
    [70, "Kız",  "Söz mü?"],
    [50, "Baba", "...Söz."]
];
```
