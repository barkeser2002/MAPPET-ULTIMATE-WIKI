# Örnek: Boss sunağı

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](boss-sunagi-2.md)

**Düzey:** Orta · **Dosya:** [boss-sunagi.js](../../raw/ornekler/npc-gorev/boss-sunagi.js)

Oyuncu elinde Nether Yıldızı ile sunağa tıklar, eşya yanar, beş saniyelik geri sayımdan sonra boss doğar. Boss yaşarken ya da sunak soğurken yenisi çağrılamaz.

> Oyunda denenmedi. Sözdizimi ve API çağrıları denetlendi, akış Mappet'i taklit eden bir ortamda çalıştırıldı.

## Kurulum

Adım adım anlatım: [NPC örneklerini kurma](kurulum.md). Script adı: `boss-sunagi`.

| Nerede | Tetikleyici | Fonksiyon | Sıklık |
| --- | --- | --- | --- |
| Genel tetikleyiciler | Blok: oyuncu etkileşime girdi | `sunak` | - |
| Boss NPC'si | NPC ölüm | `bossOldu` | - |

## Kod

```javascript
/*
 * boss-sunagi.js
 * Elinde anahtar eşyayla sunağa sağ tıklayan oyuncu geri sayımla boss çağırır.
 *
 * Bağlama:
 *   Genel tetikleyiciler > Blok: oyuncu etkileşime girdi -> fonksiyon "sunak"
 *   Boss NPC'sinin NPC ölüm tetikleyicisi                -> fonksiyon "bossOldu"
 */

var SUNAK = { x: 500, y: 41, z: 480 };
var DOGUS = { x: 500.5, y: 41, z: 500.5 };
var BOSS = "kul_lordu";                 // panel kimliği
var BOSS_ADI = "Kül Lordu";
var ANAHTAR = { id: "minecraft:nether_star", adet: 1, ad: "Nether Yıldızı" };
var BEKLEME_DK = 30;                    // boss ölünce sunağın soğuma süresi
var SAYIM_SN = 5;
```
