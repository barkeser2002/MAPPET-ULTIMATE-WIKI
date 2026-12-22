# Örnek: Dallanan diyalog penceresi

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](dallanan-diyalog-2.md)

**Düzey:** Orta · **Dosya:** [dallanan-diyalog.js](../../raw/ornekler/npc-gorev/dallanan-diyalog.js)

Panelde diyalog kurmadan, bütün konuşmayı tek bir tabloda yazarsın. Her seçeneğin görünme koşulu ve seçilince yaptığı iş olabilir. Örnekte şifacı ot ister, getirince yeni seçenekler açılır.

> Oyunda denenmedi. Sözdizimi ve API çağrıları denetlendi, akış Mappet'i taklit eden bir ortamda çalıştırıldı.

## Kurulum

Adım adım anlatım: [NPC örneklerini kurma](kurulum.md). Script adı: `dallanan-diyalog`.

| Nerede | Tetikleyici | Fonksiyon | Sıklık |
| --- | --- | --- | --- |
| NPC | NPC etkileşim | `main` | - |

## Kod

```javascript
/*
 * dallanan-diyalog.js
 * Seçenekleri oyuncunun yaptıklarına göre değişen, tamamı scriptte yazılı diyalog penceresi.
 *
 * Bağlama: NPC etkileşim tetikleyicisi -> Script "dallanan-diyalog", fonksiyon "main"
 */

var AD = "Şifacı Elvan";
var GEN = 260;                                         // pencere genişliği

var OT = "minecraft:red_flower";                       // gelincik
var OT_ADET = 5;
```
