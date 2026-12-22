# Örnek: Günlük görev panosu

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](gunluk-gorev-panosu-2.md)

**Düzey:** Orta · **Dosya:** [gunluk-gorev-panosu.js](../../raw/ornekler/npc-gorev/gunluk-gorev-panosu.js)

Tabelaya sağ tıklayınca günün üç ilanı açılır. Görevler herkes için aynı, sayaçlar kişiseldir. Gece yarısı (Türkiye saati) yenilenir.

> Oyunda denenmedi. Sözdizimi ve API çağrıları denetlendi, akış Mappet'i taklit eden bir ortamda çalıştırıldı.

## Kurulum

Adım adım anlatım: [NPC örneklerini kurma](kurulum.md). Script adı: `gunluk-gorev-panosu`.

| Nerede | Tetikleyici | Fonksiyon | Sıklık |
| --- | --- | --- | --- |
| Genel tetikleyiciler | Blok: oyuncu etkileşime girdi | `pano` | - |
| Genel tetikleyiciler | Varlık: öldü | `olum` | - |
| Genel tetikleyiciler | Blok: oyuncu tarafından kırıldı | `kir` | - |

## Kod

```javascript
/*
 * gunluk-gorev-panosu.js
 * Her gün havuzdan üç görev seçen ilan panosu. Görevler herkes için aynıdır, sayaçlar kişiseldir.
 *
 * Bağlama (Genel tetikleyiciler):
 *   Blok: oyuncu etkileşime girdi -> fonksiyon "pano"
 *   Varlık: öldü                  -> fonksiyon "olum"
 *   Blok: oyuncu tarafından kırıldı -> fonksiyon "kir"
 */

var PANO = { x: 100, y: 65, z: 200 };                   // sağ tıklanan tabela ya da blok
var GUNLUK_ADET = 3;
```
