# Örnek: Hikâye bölümleri

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](hikaye-bolumleri-2.md)

**Düzey:** Orta · **Dosya:** [hikaye-bolumleri.js](../../raw/ornekler/npc-gorev/hikaye-bolumleri.js)

Bütün hikâyenin omurgası tek tabloda: her bölümün adı, başlarken yapacağı iş ve bitiş koşulu. Başka scriptler ve paneldeki koşullar `hikaye.bolum` state'ini okur. Yönetici sohbetten bölüm değiştirip deneyebilir.

> Oyunda denenmedi. Sözdizimi ve API çağrıları denetlendi, akış Mappet'i taklit eden bir ortamda çalıştırıldı.

## Kurulum

Adım adım anlatım: [NPC örneklerini kurma](kurulum.md). Script adı: `hikaye-bolumleri`.

| Nerede | Tetikleyici | Fonksiyon | Sıklık |
| --- | --- | --- | --- |
| Genel tetikleyiciler | Sunucu: tik | `tik` | 40 |
| Genel tetikleyiciler | Oyuncu: sohbet mesajı | `sohbet` | - |

- Kendine yetki ver: `/mp state set <adın> hikaye.yonetici 1`. Sonra `.hikaye` listeler, `.hikaye <oyuncu> <no>` bölüm değiştirir.

## Kod

```javascript
/*
 * hikaye-bolumleri.js
 * Oyuncunun hikâyenin neresinde olduğunu tutan, koşul sağlanınca sonraki bölüme geçiren yönetici.
 *
 * Bağlama (Genel tetikleyiciler):
 *   Sunucu: tik             -> fonksiyon "tik", Sıklık 40
 *   Oyuncu: sohbet mesajı   -> fonksiyon "sohbet"
 * Yönetici: /mp state set <oyuncu> hikaye.yonetici 1
 */

var STATE = "hikaye.bolum";             // başka scriptler ve paneldeki koşullar bunu okur
```
