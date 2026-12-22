# Örnek: Topluluk görevi

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](topluluk-gorevi-2.md)

**Düzey:** Orta · **Dosya:** [topluluk-gorevi.js](../../raw/ornekler/npc-gorev/topluluk-gorevi.js)

Mimar köprü için 2000 taş tuğla ister. Elinde tuğlayla tıklayan bağışlar, başka durumda pano açılır. Hedef dolunca duyuru yapılır, komutlar çalışır, katkısı yeten herkes ödülünü alır.

> Oyunda denenmedi. Sözdizimi ve API çağrıları denetlendi, akış Mappet'i taklit eden bir ortamda çalıştırıldı.

## Kurulum

Adım adım anlatım: [NPC örneklerini kurma](kurulum.md). Script adı: `topluluk-gorevi`.

| Nerede | Tetikleyici | Fonksiyon | Sıklık |
| --- | --- | --- | --- |
| NPC | NPC etkileşim | `main` | - |

## Kod

```javascript
/*
 * topluluk-gorevi.js
 * Bütün sunucunun birlikte tamamladığı bağış görevi: ortak sayaç, katkı sırası ve kişisel ödül.
 *
 * Bağlama: NPC etkileşim tetikleyicisi -> Script "topluluk-gorevi", fonksiyon "main"
 * Elde bağış eşyasıyla sağ tık bağışlar, başka her durumda pano açılır.
 */

var AD = "Usta Mimar";
var PROJE = "kopru";                                    // yeni proje başlatmak için değiştir
var BASLIK = "Köprünün onarımı";
var ESYA = "minecraft:stonebrick";
var ESYA_ADI = "taş tuğla";
var HEDEF = 2000;
var EN_AZ_KATKI = 64;                                   // ödül için gereken katkı
var ODUL = { esya: "minecraft:diamond", adet: 4 };

// Hedef dolunca bir kez, sırayla çalışır. clone için iki alan da o anda yüklü olmalı (yakınında oyuncu bulunmalı).
var BITIS_KOMUTLARI = [
    "clone 10 10 10 40 20 20 500 60 500",
    "playsound minecraft:ui.toast.challenge_complete master @a ~ ~ ~ 100000 1"
];
```
