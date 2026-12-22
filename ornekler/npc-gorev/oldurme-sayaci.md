# Örnek: Takımla paylaşılan öldürme sayacı

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](oldurme-sayaci-2.md)

**Düzey:** Başlangıç · **Dosya:** [oldurme-sayaci.js](../../raw/ornekler/npc-gorev/oldurme-sayaci.js)

Mappet'in öldürme hedefi yalnızca son vuranı sayar. Bu script öldürmeyi 20 blok içindeki, aynı görevi almış herkese yazar; birden çok mob türü aynı sayaca girebilir.

> Oyunda denenmedi. Sözdizimi ve API çağrıları denetlendi, akış Mappet'i taklit eden bir ortamda çalıştırıldı.

## Kurulum

Adım adım anlatım: [NPC örneklerini kurma](kurulum.md). Script adı: `oldurme-sayaci`.

| Nerede | Tetikleyici | Fonksiyon | Sıklık |
| --- | --- | --- | --- |
| Genel tetikleyiciler | Varlık: öldü | `olum` | - |
| Görev | Görev tamamlama ve Görev reddetme | `sifirla` | - |

- Görevde Durum hedefi ekle, İfade alanına `state("av.zombi", subject) >= 10` yaz.

## Kod

```javascript
/*
 * oldurme-sayaci.js
 * Öldürmeleri state'e sayan ve yakındaki takım arkadaşlarına da yazan sayaç.
 *
 * Bağlama:
 *   Genel tetikleyiciler > Varlık: öldü                      -> fonksiyon "olum"
 *   Görevin tamamlama ve reddetme tetikleyicileri            -> fonksiyon "sifirla"
 */

var PAYLASIM = 20;                      // öldürene bu kadar yakın olan görevli oyunculara da sayılır

// varlik: oyun kimliği, npc: Mappet NPC kimliği. Görevdeki Durum hedefi: state("av.zombi", subject) >= 10
var SAYACLAR = [
    { gorev: "zombi_avi",  varlik: ["minecraft:zombie", "minecraft:husk"], state: "av.zombi",  hedef: 10, ad: "Zombi" },
    { gorev: "haydut_avi", npc: ["haydut", "haydut_okcu"],                 state: "av.haydut", hedef: 5,  ad: "Haydut" }
];
```
