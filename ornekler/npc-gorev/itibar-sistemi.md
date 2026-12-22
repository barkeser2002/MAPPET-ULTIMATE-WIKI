# Örnek: İtibar sistemi

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](itibar-sistemi-2.md)

**Düzey:** Orta · **Dosya:** [itibar-sistemi.js](../../raw/ornekler/npc-gorev/itibar-sistemi.js)

Haydut öldürmek şehir muhafızlarının gözünde seni yükseltir, muhafıza vurmak düşürür. Kademe değişince ekranda yazı çıkar, elçi NPC puanları çubuklarla gösterir.

> Oyunda denenmedi. Sözdizimi ve API çağrıları denetlendi, akış Mappet'i taklit eden bir ortamda çalıştırıldı.

## Kurulum

Adım adım anlatım: [NPC örneklerini kurma](kurulum.md). Script adı: `itibar-sistemi`.

| Nerede | Tetikleyici | Fonksiyon | Sıklık |
| --- | --- | --- | --- |
| Genel tetikleyiciler | Varlık: öldü | `olum` | - |
| Genel tetikleyiciler | Oyuncu: giriş yaptı | `giris` | - |
| Elçi NPC | NPC etkileşim | `menu` | - |

- Panelde `sehir`, `haydut`, `tuccar` fraksiyonlarını oluştur; NPC'lerin Genel sekmesinde Fraksiyon alanına yaz.

## Kod

```javascript
/*
 * itibar-sistemi.js
 * Öldürülen NPC'nin fraksiyonuna göre bütün fraksiyonlardaki puanı değiştiren itibar sistemi.
 *
 * Bağlama:
 *   Genel tetikleyiciler > Varlık: öldü                          -> fonksiyon "olum"
 *   Genel tetikleyiciler > Oyuncu: giriş yaptı                   -> fonksiyon "giris"
 *   Bir NPC'nin NPC etkileşim tetikleyicisi (isteğe bağlı)       -> fonksiyon "menu"
 *
 * Puan "factions.<kimlik>" state'inde durur. NPC'lerin oyuncuya tutumunu Mappet bu puandan
 * kendisi çıkarır: panelin varsayılan eşikleriyle 100 altı saldırgan, 200 altı pasif, 1000 altı dost.
 * Oyuncu dost olduğu fraksiyonun NPC'lerine vuramaz.
 */
```
