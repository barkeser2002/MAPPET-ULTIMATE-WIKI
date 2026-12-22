# Örnek: Kendi aralarında konuşan NPC'ler

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](iki-npc-sohbeti-2.md)

**Düzey:** Orta · **Dosya:** [iki-npc-sohbeti.js](../../raw/ornekler/npc-gorev/iki-npc-sohbeti.js)

Nöbetçiler oyuncuya değil birbirlerine konuşur. Kulak misafiri olan oyuncu hikâyeden ipucu toplar. Dinleyen kalmazsa, eşi ölürse ya da kavga çıkarsa sohbet yarıda kesilir.

> Oyunda denenmedi. Sözdizimi ve API çağrıları denetlendi, akış Mappet'i taklit eden bir ortamda çalıştırıldı.

## Kurulum

Adım adım anlatım: [NPC örneklerini kurma](kurulum.md). Script adı: `iki-npc-sohbeti`.

| Nerede | Tetikleyici | Fonksiyon | Sıklık |
| --- | --- | --- | --- |
| Birinci NPC | NPC tik | `main` | 20 |

- Script yalnızca birinci NPC'ye bağlanır. İkincisinin panel kimliği `ESI` ile aynı olmalı ve 8 blok içinde durmalı.

## Kod

```javascript
/*
 * iki-npc-sohbeti.js
 * Yanlarından geçen oyuncu varken kendi aralarında konuşan iki NPC.
 *
 * Bağlama: yalnızca BİRİNCİ NPC'nin NPC tik tetikleyicisi -> fonksiyon "main", Sıklık 20
 */

var ESI = "nobetci_b";                  // ikinci NPC'nin panel kimliği
var DUYMA = 10;                         // konuşmayı duyan oyuncuların uzaklığı
var ARA_SN = 90;                        // iki sohbet arasındaki süre
```
