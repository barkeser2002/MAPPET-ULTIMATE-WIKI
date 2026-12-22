# Örnek: Eskort görevi

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/6 · [sonraki](eskort-gorevi-2.md)

**Düzey:** İleri · **Dosya:** [eskort-gorevi.js](../../raw/ornekler/npc-gorev/eskort-gorevi.js)

Sağ tıklayınca kervancı peşine takılır. Yolda iki pusu kurulur. Oyuncu uzaklaşırsa geri sayım başlar; süre dolarsa, kervancı ölürse ya da oyuncu çıkarsa görev düşer ve NPC başa döner.

> Oyunda denenmedi. Sözdizimi ve API çağrıları denetlendi, akış Mappet'i taklit eden bir ortamda çalıştırıldı.

## Kurulum

Adım adım anlatım: [NPC örneklerini kurma](kurulum.md). Script adı: `eskort-gorevi`.

| Nerede | Tetikleyici | Fonksiyon | Sıklık |
| --- | --- | --- | --- |
| Kervancı | NPC etkileşim | `basla` | - |
| Kervancı | NPC tik | `tik` | 10 |
| Kervancı | NPC ölüm | `oldu` | - |

- `default` durumunu bitir, tetikleyicileri bağla, sonra durumu kopyalayıp `takip` adıyla yapıştır. Yalnızca `takip` durumunda Hareket sekmesinin Hedefi takip et alanına `@p` yaz.
- Yeniden doğma sekmesini aç; yoksa bir kez ölen kervancı geri gelmez.
- Pusudaki `haydut` NPC'sini de oluştur.

## Kod

```javascript
/*
 * eskort-gorevi.js
 * Oyuncuyu takip eden NPC'yi pusulardan geçirip hedefe ulaştırma görevi.
 *
 * Bağlama (kervancı NPC'sinin tetikleyicileri):
 *   NPC etkileşim tetikleyicisi -> fonksiyon "basla"
 *   NPC tik tetikleyicisi       -> fonksiyon "tik", Sıklık 10
 *   NPC ölüm tetikleyicisi      -> fonksiyon "oldu"
 * NPC'nin iki durumu olmalı: "default" (yerinde bekler) ve "takip" (Hedefi takip et: @p).
 * Tetikleyiciler durumun içinde saklanır: "takip" durumunu bitmiş "default" durumunun kopyasından yap.
 * Ölünce geri gelmesi için panelde Yeniden doğma açık olmalı.
 */
```
