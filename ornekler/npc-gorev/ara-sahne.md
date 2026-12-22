# Örnek: Ara sahne

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](ara-sahne-2.md)

**Düzey:** İleri · **Dosya:** [ara-sahne.js](../../raw/ornekler/npc-gorev/ara-sahne.js)

Oyuncu izleyici moduna alınır, kamera kurulan noktalara geçer, aktörler yürür ve konuşur. Sahne biter, geçilir, hata verir ya da oyuncu çıkarsa her şey eski hâline döner.

> Oyunda denenmedi. Sözdizimi ve API çağrıları denetlendi, akış Mappet'i taklit eden bir ortamda çalıştırıldı.

## Kurulum

Adım adım anlatım: [NPC örneklerini kurma](kurulum.md). Script adı: `ara-sahne`.

| Nerede | Tetikleyici | Fonksiyon | Sıklık |
| --- | --- | --- | --- |
| Sahneyi başlatan tetikleyici | NPC etkileşimi, diyalog, olay... | `basla` | - |
| Genel tetikleyiciler | Oyuncu: giriş yaptı | `giris` | - |
| Aktör NPC'ler | NPC tik | `omur` | 20 |

- `giris` zorunludur: sahnenin ortasında oyundan çıkan oyuncuyu kilitten ve izleyici modundan o kurtarır.
- `sahne_kral` ve `sahne_casus` NPC'lerini oluştur; saldırmayan bir fraksiyon ver.

## Kod

```javascript
/*
 * ara-sahne.js
 * Zaman çizelgesiyle yürüyen ara sahne: kamera, oyuncu olarak NPC'ler, konuşma, ses ve efekt.
 *
 * Bağlama:
 *   Sahneyi başlatan tetikleyici (NPC etkileşimi, diyalog, bölge...)  -> fonksiyon "basla"
 *   Genel tetikleyiciler > Oyuncu: giriş yaptı                        -> fonksiyon "giris" (zorunlu)
 *   Aktör NPC'lerin NPC tik tetikleyicisi                             -> fonksiyon "omur", Sıklık 20
 * Oyuncu eğilerek (Shift) sahneyi geçebilir.
 */

var AKTORLER = {
    kral:  { npc: "sahne_kral",  x: 210.5, y: 70, z: 305.5, yaw: 180 },
    casus: { npc: "sahne_casus", x: 210.5, y: 70, z: 290.5, yaw: 0 }
};
```
