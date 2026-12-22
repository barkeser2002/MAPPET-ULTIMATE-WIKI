# Örnek: Üniformayla sızma

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](uniforma-ile-sizma-2.md)

**Düzey:** Orta · **Dosya:** [uniforma-ile-sizma.js](../../raw/ornekler/npc-gorev/uniforma-ile-sizma.js)

Dört parça haydut kıyafetini giyen oyuncu kampa girebilir. Reisin 5 blok yakınına gelir ya da bir hayduta vurursa yakalanır, çevredekiler saldırır ve üniforma birkaç dakika işe yaramaz.

> Oyunda denenmedi. Sözdizimi ve API çağrıları denetlendi, akış Mappet'i taklit eden bir ortamda çalıştırıldı.

## Kurulum

Adım adım anlatım: [NPC örneklerini kurma](kurulum.md). Script adı: `uniforma-ile-sizma`.

| Nerede | Tetikleyici | Fonksiyon | Sıklık |
| --- | --- | --- | --- |
| Genel tetikleyiciler | Sunucu: tik | `tik` | 20 |
| Genel tetikleyiciler | Varlık: hasar aldı | `hasar` | - |

- Parçaların adı `§c` renk koduyla yazılmalı. Oyuncu § yazamaz; parçaları scriptle ver: `stack.setDisplayName("§cHaydut Yeleği")`.

## Kod

```javascript
/*
 * uniforma-ile-sizma.js
 * Düşman üniformasını tam giyen oyuncuya düşman NPC'ler saldırmaz; subaya yaklaşırsa ya da vurursa yakalanır.
 *
 * Bağlama (Genel tetikleyiciler):
 *   Sunucu: tik        -> fonksiyon "tik", Sıklık 20
 *   Varlık: hasar aldı -> fonksiyon "hasar"
 */

var FRAKSIYON = "haydut";
var ORTULU_PUAN = 150;                  // panelin varsayılan eşiklerinde "pasif": saldırmazlar ama onlara vurabilirsin
var SUBAY = "haydut_reisi";             // bu NPC üniformaya kanmaz
var SUBAY_UZAKLIK = 5;
var IFSA_DK = 3;                        // yakalandıktan sonra üniformanın işe yaramadığı süre
```
