# Örnek: Hediye ve yakınlık

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](hediye-ve-yakinlik-2.md)

**Düzey:** Orta · **Dosya:** [hediye-ve-yakinlik.js](../../raw/ornekler/npc-gorev/hediye-ve-yakinlik.js)

Elinde eşyayla sağ tıklayan oyuncu hediye verir, eli boşsa sohbet eder. Sevdiği eşya çok, sıradan eşya az puan getirir; çürük et küstürür. Her kalpte sözleri değişir.

> Oyunda denenmedi. Sözdizimi ve API çağrıları denetlendi, akış Mappet'i taklit eden bir ortamda çalıştırıldı.

## Kurulum

Adım adım anlatım: [NPC örneklerini kurma](kurulum.md). Script adı: `hediye-ve-yakinlik`.

| Nerede | Tetikleyici | Fonksiyon | Sıklık |
| --- | --- | --- | --- |
| NPC | NPC etkileşim | `main` | - |

## Kod

```javascript
/*
 * hediye-ve-yakinlik.js
 * Hediye verdikçe yakınlaşan NPC: kalpler, günlük sınır ve seviye ödülleri.
 *
 * Bağlama: NPC etkileşim tetikleyicisi -> Script "hediye-ve-yakinlik", fonksiyon "main"
 * Oyuncu eli boşken sağ tıklarsa sohbet eder, elinde eşyayla tıklarsa hediye verir.
 */

var AD = "Çiçekçi Defne";
var GUNLUK_SINIR = 2;                   // günde kaç hediye kabul eder
var KALP_PUANI = 50;                    // bir kalp kaç puan
var EN_COK_KALP = 5;

var HEDIYELER = {
    "minecraft:red_flower":    { puan: 20, soz: "Bayılırım bunlara! Nereden bildin?" },
    "minecraft:double_plant":  { puan: 20, soz: "Bunu hemen vazoya koyuyorum!" },
    "minecraft:cake":          { puan: 15, soz: "Benim için mi pişirdin?" },
    "minecraft:rotten_flesh":  { puan: -20, soz: "Bu... Bu ne böyle?!" }
};
var DIGER = { puan: 4, soz: "Düşünmen yeter, sağ ol." };
```
