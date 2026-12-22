# Örnek: Teslim olan NPC

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](teslim-olan-npc-2.md)

**Düzey:** Orta · **Dosya:** [teslim-olan-npc.js](../../raw/ornekler/npc-gorev/teslim-olan-npc.js)

Savaşın sonunda ahlaki bir seçim. NPC canının dörtte biri kalınca diz çöker ve saldırmayı bırakır. Seçim `vicdan` state'ine yazılır, konuşturan oyuncu bir sır öğrenir.

> Oyunda denenmedi. Sözdizimi ve API çağrıları denetlendi, akış Mappet'i taklit eden bir ortamda çalıştırıldı.

## Kurulum

Adım adım anlatım: [NPC örneklerini kurma](kurulum.md). Script adı: `teslim-olan-npc`.

| Nerede | Tetikleyici | Fonksiyon | Sıklık |
| --- | --- | --- | --- |
| NPC | NPC hasar alma | `hasar` | - |
| NPC | NPC etkileşim | `tikla` | - |

- Hasar sekmesinde Öldürülebilir'i kapat. Açık kalırsa tek vuruşta ölen NPC teslim olmaya fırsat bulamaz; "Öldür" seçeneği kapalıyken de çalışır.

## Kod

```javascript
/*
 * teslim-olan-npc.js
 * Canı azalınca silahını bırakan NPC. Kararı oyuncu verir: bağışla, konuştur ya da öldür.
 *
 * Bağlama (NPC'nin tetikleyicileri):
 *   NPC hasar alma tetikleyicisi -> fonksiyon "hasar"
 *   NPC etkileşim tetikleyicisi  -> fonksiyon "tikla"
 * Bağışlanan NPC remove() ile kaldırılır: panelde "Yeniden doğma" açık olsa da geri gelmez.
 */

var AD = "Eşkıya";
var ESIK = 0.25;                       // canın dörtte biri kalınca
var SIR = "Reisin sandığı değirmenin altında, üçüncü basamağın arkasında.";
```
