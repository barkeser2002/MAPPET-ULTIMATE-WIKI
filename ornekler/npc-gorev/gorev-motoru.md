# Örnek: Görev motoru

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/7 · [sonraki](gorev-motoru-2.md)

**Düzey:** İleri · **Dosya:** [gorev-motoru.js](../../raw/ornekler/npc-gorev/gorev-motoru.js)

Görev sayın arttıkça panelde dosya açmak yorucu olur. Bu script görevleri bir tabloda tutar: öldürme, toplama, konuşma ve bir yere gitme hedefleri, ön koşullar, ödüller ve `.gorev` yazınca açılan günlük.

> Oyunda denenmedi. Sözdizimi ve API çağrıları denetlendi, akış Mappet'i taklit eden bir ortamda çalıştırıldı.

## Kurulum

Adım adım anlatım: [NPC örneklerini kurma](kurulum.md). Script adı: `gorev-motoru`.

| Nerede | Tetikleyici | Fonksiyon | Sıklık |
| --- | --- | --- | --- |
| Görevli bütün NPC'ler | NPC etkileşim | `npc` | - |
| Genel tetikleyiciler | Varlık: öldü | `olum` | - |
| Genel tetikleyiciler | Sunucu: tik | `tik` | 20 |
| Genel tetikleyiciler | Oyuncu: sohbet mesajı | `sohbet` | - |

## Kod

```javascript
/*
 * gorev-motoru.js
 * Panelde görev dosyası açmadan, bütün görevleri tek bir tablodan yürüten görev sistemi.
 *
 * Bağlama:
 *   Görev veren ve konuşulan NPC'lerin NPC etkileşim tetikleyicisi -> fonksiyon "npc"
 *   Genel tetikleyiciler > Varlık: öldü                            -> fonksiyon "olum"
 *   Genel tetikleyiciler > Sunucu: tik                             -> fonksiyon "tik", Sıklık 20
 *   Genel tetikleyiciler > Oyuncu: sohbet mesajı                   -> fonksiyon "sohbet" (.gorev günlüğü açar)
 */
```
