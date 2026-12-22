# Örnek: İkna zarı

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](ikna-zari-2.md)

**Düzey:** Orta · **Dosya:** [ikna-zari.js](../../raw/ornekler/npc-gorev/ikna-zari.js)

Masaüstü rol oyunlarındaki gibi: her yolun zorluğu ve kullandığı yetenek vardır, butonda gerçek başarı şansı yazar. Zar 20 her zaman kazanır, zar 1 gelirse zindancı saldırır.

> Oyunda denenmedi. Sözdizimi ve API çağrıları denetlendi, akış Mappet'i taklit eden bir ortamda çalıştırıldı.

## Kurulum

Adım adım anlatım: [NPC örneklerini kurma](kurulum.md). Script adı: `ikna-zari`.

| Nerede | Tetikleyici | Fonksiyon | Sıklık |
| --- | --- | --- | --- |
| NPC | NPC etkileşim | `main` | - |

## Kod

```javascript
/*
 * ikna-zari.js
 * Masaüstü rol oyunlarındaki gibi zarlı ikna: 20'lik zar + yetenek, zorluğu geçerse NPC razı olur.
 *
 * Bağlama: NPC etkileşim tetikleyicisi -> Script "ikna-zari", fonksiyon "main"
 */

var AD = "Zindancı";
var ANAHTAR = "zindan_izni";              // başarınca 1 olan state
var BEKLEME_DK = 10;                      // başarısız denemeden sonra

// yetenek: oyuncunun state'i, her puanı zara +1 ekler
var YOLLAR = {
    ikna:   { yazi: "İkna et",         zorluk: 14, yetenek: "karizma", olur: "Haklısın galiba... Geç hadi.", olmaz: "Bu masalı başkasına anlat." },
    tehdit: { yazi: "Gözünü korkut",   zorluk: 16, yetenek: "guc",     olur: "T-tamam! Anahtar burada!",     olmaz: "Güldürme beni." },
    rusvet: { yazi: "Rüşvet ver",      zorluk: 7,  yetenek: "karizma", olur: "Ben bir şey görmedim.",        olmaz: "Parayı aldım ama fikrim değişmedi.",
              bedel: { id: "minecraft:gold_ingot", ad: "altın", adet: 3 } }
};
```
