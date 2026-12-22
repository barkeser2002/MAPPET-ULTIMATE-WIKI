# Örnek: Üç aşamalı boss

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](uc-asamali-boss-2.md)

**Düzey:** Orta · **Dosya:** [uc-asamali-boss.js](../../raw/ornekler/npc-gorev/uc-asamali-boss.js)

Boss %66 ve %33 canda öfkelenir: duruma göre hızı, hasarı ve görünüşü değişir, çevresindekileri fırlatır, son aşamada yandaş çağırır. Değişim sırasında iki saniye hasar almaz.

> Oyunda denenmedi. Sözdizimi ve API çağrıları denetlendi, akış Mappet'i taklit eden bir ortamda çalıştırıldı.

## Kurulum

Adım adım anlatım: [NPC örneklerini kurma](kurulum.md). Script adı: `uc-asamali-boss`.

| Nerede | Tetikleyici | Fonksiyon | Sıklık |
| --- | --- | --- | --- |
| Boss | NPC hasar alma | `hasar` | - |
| Boss | NPC ölüm | `oldu` | - |
| Boss | NPC yeniden doğma | `dogdu` | - |

- `default` durumunu tetikleyicileriyle bitir. Sonra kopyala, `ofkeli` ve `cilgin` adlarıyla yapıştır, kopyalarda hız, hasar ve morph değiştir.
- Yeniden doğma kullanmıyorsan `dogdu` gerekmez.

## Kod

```javascript
/*
 * uc-asamali-boss.js
 * Canı azaldıkça panelde hazırlanan başka durumlara geçen boss.
 *
 * Bağlama (boss NPC'sinin tetikleyicileri):
 *   NPC hasar alma tetikleyicisi     -> fonksiyon "hasar"
 *   NPC ölüm tetikleyicisi           -> fonksiyon "oldu"
 *   NPC yeniden doğma tetikleyicisi  -> fonksiyon "dogdu" (yeniden doğma açıksa)
 * NPC'nin durumları: "default", "ofkeli" (daha hızlı), "cilgin" (daha hızlı ve güçlü).
 * Tetikleyiciler durumun içinde saklanır: önce "default" durumunu tamamla, ötekileri onun kopyasından yap.
 */

var AD = "Bataklık Devi";
var KORUMA_TIK = 40;                    // aşama değişirken hasar almadığı süre
```
