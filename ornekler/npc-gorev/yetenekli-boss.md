# Örnek: Yetenekli arena boss'u

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/8 · [sonraki](yetenekli-boss-2.md)

**Düzey:** İleri · **Dosya:** [yetenekli-boss.js](../../raw/ornekler/npc-gorev/yetenekli-boss.js)

Üç yetenek sırayla gelir ve hepsinden kaçılabilir: yer sarsıntısında zıpla, hücumda yana kaç, ateş yağmurunda yerini değiştir. Yarı canda muhafız çağırır ve onlar yaşarken hasar almaz. Altı dakikada öfkelenir.

> Oyunda denenmedi. Sözdizimi ve API çağrıları denetlendi, akış Mappet'i taklit eden bir ortamda çalıştırıldı.

## Kurulum

Adım adım anlatım: [NPC örneklerini kurma](kurulum.md). Script adı: `yetenekli-boss`.

| Nerede | Tetikleyici | Fonksiyon | Sıklık |
| --- | --- | --- | --- |
| Boss | NPC tik | `tik` | 5 |
| Boss | NPC ölüm | `oldu` | - |

## Kod

```javascript
/*
 * yetenekli-boss.js
 * Arena boss'u: önceden belli olan saldırılar, yandaş kalkanı, öfke süresi, can çubuğu ve sıfırlanma.
 *
 * Bağlama (boss NPC'sinin tetikleyicileri):
 *   NPC tik tetikleyicisi   -> fonksiyon "tik", Sıklık 5
 *   NPC ölüm tetikleyicisi  -> fonksiyon "oldu"
 * Barışçıl (Peaceful) zorlukta yetenekler hasar vermez.
 */

var AD = "Kül Lordu";
var ARENA = { x: 500.5, y: 40, z: 500.5, r: 28 };
var ARA_SN = 6;                         // iki yetenek arası
var OFKE_DK = 6;                        // bu süreden sonra hasarı ikiye katlanır, araları kısalır
var BOS_SN = 10;                        // arenada kimse kalmazsa bu kadar sonra sıfırlanır
var YANDAS = "kul_muhafizi";            // çağrılan NPC'nin panel kimliği
var KALKAN_ORANI = 0.5;                 // canı buraya inince bir kez yandaş çağırıp kalkan açar

var ZAFER = "boss.kul_lordu";           // arenadakilerin yenme sayısı bu state'e yazılır

var YETENEKLER = [sarsinti, hucum, atesYagmuru];
```
