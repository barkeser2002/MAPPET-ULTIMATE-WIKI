# Örnek: Ganimet paylaşımı

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](ganimet-paylasimi-2.md)

**Düzey:** Orta · **Dosya:** [ganimet-paylasimi.js](../../raw/ornekler/npc-gorev/ganimet-paylasimi.js)

Son vuruşu yapan her şeyi kapmasın. Script verilen hasarı toplar, boss ölünce ilk üçü duyurur, %5'ten fazla katkısı olan herkese ayrı zar atar ve birinciye ek ödül verir.

> Oyunda denenmedi. Sözdizimi ve API çağrıları denetlendi, akış Mappet'i taklit eden bir ortamda çalıştırıldı.

## Kurulum

Adım adım anlatım: [NPC örneklerini kurma](kurulum.md). Script adı: `ganimet-paylasimi`.

| Nerede | Tetikleyici | Fonksiyon | Sıklık |
| --- | --- | --- | --- |
| Genel tetikleyiciler | Varlık: hasar aldı | `hasar` | - |
| Boss NPC'si | NPC ölüm | `oldu` | - |

## Kod

```javascript
/*
 * ganimet-paylasimi.js
 * Boss'a verilen hasarı oyuncu oyuncu sayar, ölünce ganimeti katkıya göre dağıtır.
 *
 * Bağlama:
 *   Genel tetikleyiciler > Varlık: hasar aldı -> fonksiyon "hasar"
 *   Boss NPC'sinin NPC ölüm tetikleyicisi     -> fonksiyon "oldu"
 */

var BOSSLAR = {
    kul_lordu:    { ad: "Kül Lordu", xp: 400 },
    bataklik_devi: { ad: "Bataklık Devi", xp: 200 }
};

var EN_AZ_ORAN = 0.05;                  // toplam hasarın en az %5'ini veren pay alır

// sans: 0-1. katki: true ise şans, oyuncunun hasar payı kadar artar
var GANIMET = [
    { esya: "minecraft:diamond",      az: 2, cok: 4, sans: 1 },
    { esya: "minecraft:golden_apple", az: 1, cok: 2, sans: 0.6 },
    { esya: "minecraft:nether_star",  az: 1, cok: 1, sans: 0.1, katki: true, nadir: true }
];
var BIRINCIYE = { esya: "minecraft:totem_of_undying", adet: 1 };
```
