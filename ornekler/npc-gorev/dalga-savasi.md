# Örnek: Dalga savaşı

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](dalga-savasi-2.md)

**Düzey:** İleri · **Dosya:** [dalga-savasi.js](../../raw/ornekler/npc-gorev/dalga-savasi.js)

Komutanla konuşan oyuncu savaşı başlatır. Üç dalga gelir, aralarda dinlenme vardır, oyuncu sayısı arttıkça düşman da artar. Alanda ayakta kimse kalmazsa savaş kaybedilir.

> Oyunda denenmedi. Sözdizimi ve API çağrıları denetlendi, akış Mappet'i taklit eden bir ortamda çalıştırıldı.

## Kurulum

Adım adım anlatım: [NPC örneklerini kurma](kurulum.md). Script adı: `dalga-savasi`.

| Nerede | Tetikleyici | Fonksiyon | Sıklık |
| --- | --- | --- | --- |
| Komutan NPC | NPC etkileşim | `basla` | - |
| Düşman NPC'ler | NPC tik (isteğe bağlı) | `artik` | 100 |

- `haydut`, `haydut_okcu`, `haydut_reisi` NPC'lerini saldırgan bir fraksiyonla oluştur.

## Kod

```javascript
/*
 * dalga-savasi.js
 * Köyü dalga dalga gelen düşmanlardan koruma savaşı: dinlenme araları, son dalga ödülü, temizlik.
 *
 * Bağlama: Komutan NPC'sinin NPC etkileşim tetikleyicisi -> Script "dalga-savasi", fonksiyon "basla"
 * İsteğe bağlı: düşman NPC'lerin NPC tik tetikleyicisi -> fonksiyon "artik", Sıklık 100
 * Elle bitirmek için: /mp script exec @s dalga-savasi durdur
 */

var MERKEZ = { x: 0.5, y: 65, z: 0.5, r: 40 };          // savunulan alan
var DOGUSLAR = [{ x: 30, y: 65, z: 0 }, { x: -30, y: 65, z: 0 }, { x: 0, y: 65, z: 30 }];
var ARA_SN = 10;

// Her dalga: [NPC panel kimliği, adet] çiftleri
var DALGALAR = [
    { ad: "Öncüler",        dusman: [["haydut", 4]] },
    { ad: "Okçular geliyor", dusman: [["haydut", 4], ["haydut_okcu", 3]] },
    { ad: "Reis",           dusman: [["haydut", 6], ["haydut_reisi", 1]] }
];
var ODUL = { esya: "minecraft:diamond", adet: 5, xp: 200 };
```
