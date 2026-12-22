# Örnek: Dedektif görevi

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/6 · [sonraki](dedektif-gorevi-2.md)

**Düzey:** Orta · **Dosya:** [dedektif-gorevi.js](../../raw/ornekler/npc-gorev/dedektif-gorevi.js)

Komiser olayı anlatır; oyuncu bloklara tıklayarak iz bulur, tanıklarla konuşur. Bulunanlar deftere yazılır. Üç ipucundan sonra bir şüpheli suçlanabilir; yanlış suçlama bekletir.

> Oyunda denenmedi. Sözdizimi ve API çağrıları denetlendi, akış Mappet'i taklit eden bir ortamda çalıştırıldı.

## Kurulum

Adım adım anlatım: [NPC örneklerini kurma](kurulum.md). Script adı: `dedektif-gorevi`.

| Nerede | Tetikleyici | Fonksiyon | Sıklık |
| --- | --- | --- | --- |
| Genel tetikleyiciler | Blok: oyuncu etkileşime girdi | `iz` | - |
| Tanık NPC'ler | NPC etkileşim | `tanik` | - |
| Komiser | NPC etkileşim | `defter` | - |

## Kod

```javascript
/*
 * dedektif-gorevi.js
 * İz ve tanık toplanan, sonunda bir şüphelinin suçlandığı soruşturma görevi.
 *
 * Bağlama:
 *   Genel tetikleyiciler > Blok: oyuncu etkileşime girdi     -> fonksiyon "iz"
 *   Tanık NPC'lerin NPC etkileşim tetikleyicisi              -> fonksiyon "tanik"
 *   Komiser NPC'sinin NPC etkileşim tetikleyicisi            -> fonksiyon "defter"
 */

var OLAY = "degirmen";                                  // state öneki, her olay için farklı olmalı
var BASLIK = "Değirmendeki Yangın";
var GEREKEN = 3;                                        // suçlama için gereken en az ipucu
var CEZA_DK = 15;                                       // yanlış suçlamadan sonra
```
