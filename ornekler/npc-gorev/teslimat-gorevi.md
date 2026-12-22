# Örnek: Süreli teslimat

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](teslimat-gorevi-2.md)

**Düzey:** Orta · **Dosya:** [teslimat-gorevi.js](../../raw/ornekler/npc-gorev/teslimat-gorevi.js)

Postacı mektubu verir, süre başlar. Fener bekçisine ne kadar erken varılırsa ödül o kadar büyür. Geç kalan mektubu kaybeder ve bir süre yeni iş alamaz.

> Oyunda denenmedi. Sözdizimi ve API çağrıları denetlendi, akış Mappet'i taklit eden bir ortamda çalıştırıldı.

## Kurulum

Adım adım anlatım: [NPC örneklerini kurma](kurulum.md). Script adı: `teslimat-gorevi`.

| Nerede | Tetikleyici | Fonksiyon | Sıklık |
| --- | --- | --- | --- |
| Gönderen NPC | NPC etkileşim | `gonderen` | - |
| Alıcı NPC | NPC etkileşim | `alici` | - |

## Kod

```javascript
/*
 * teslimat-gorevi.js
 * Bir NPC'den alınan mektubu süresi dolmadan başka bir NPC'ye götürme görevi.
 *
 * Bağlama:
 *   Gönderen NPC'nin NPC etkileşim tetikleyicisi -> fonksiyon "gonderen"
 *   Alıcı NPC'nin NPC etkileşim tetikleyicisi    -> fonksiyon "alici"
 */

var GONDEREN = "Postacı Şükrü";
var ALICI = "Fener Bekçisi";
var SURE_SN = 300;
var BEKLEME_SN = 600;                   // iki teslimat arasındaki süre
var ODUL = { esya: "minecraft:emerald", az: 2, cok: 6 };    // ne kadar erken, o kadar çok
```
