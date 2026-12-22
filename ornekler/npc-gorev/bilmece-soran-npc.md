# Örnek: Bilmece soran NPC

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](bilmece-soran-npc-2.md)

**Düzey:** Orta · **Dosya:** [bilmece-soran-npc.js](../../raw/ornekler/npc-gorev/bilmece-soran-npc.js)

Sfenks bilmecesini sorar, oyuncu cevabı sohbete yazar. Cevap başkalarına görünmez. Büyük harf, Türkçe harf ve noktalama farkı önemli değildir: "GÖLGE!" ile "golge" aynı sayılır.

> Oyunda denenmedi. Sözdizimi ve API çağrıları denetlendi, akış Mappet'i taklit eden bir ortamda çalıştırıldı.

## Kurulum

Adım adım anlatım: [NPC örneklerini kurma](kurulum.md). Script adı: `bilmece-soran-npc`.

| Nerede | Tetikleyici | Fonksiyon | Sıklık |
| --- | --- | --- | --- |
| NPC | NPC etkileşim | `tikla` | - |
| Genel tetikleyiciler | Oyuncu: sohbet mesajı | `sohbet` | - |

## Kod

```javascript
/*
 * bilmece-soran-npc.js
 * Bilmece sorar, cevabı sohbetten okur. Üç yanlışta ya da süre bitince bilmece kapanır.
 *
 * Bağlama:
 *   NPC etkileşim tetikleyicisi                              -> fonksiyon "tikla"
 *   Genel tetikleyiciler > Oyuncu: sohbet mesajı             -> fonksiyon "sohbet"
 */

var AD = "Taş Sfenks";
var HAK = 3;
var SURE_SN = 60;
var UZAKLIK = 12;                       // cevap verirken NPC'ye en çok bu kadar uzak olabilir

// cevap: kabul edilen bütün yazımlar, küçük harfle
var BILMECELER = [
    { soru: "Ayağı yok yürür, ağzı yok konuşur, yatağı var uyumaz.", cevap: ["nehir", "ırmak", "dere", "akarsu"], ipucu: "Denize varınca durur." },
    { soru: "Çarşıdan aldım bir tane, eve geldim bin tane.", cevap: ["nar"], ipucu: "Kırmızıdır, ağaçta yetişir." },
    { soru: "Ben giderim o gider, güneş batar o gider.", cevap: ["gölge", "gölgem"], ipucu: "Ayağının dibine bak." }
];
```
