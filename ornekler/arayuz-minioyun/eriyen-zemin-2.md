# Örnek: Eriyen zemin

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/8 · [önceki](eriyen-zemin.md) · [sonraki](eriyen-zemin-3.md)

## Kod

```javascript
// ERİYEN ZEMİN - Bastığın blok kızarır ve düşer; en son düşen kazanır. Oyun bitince zemin aynen geri gelir.
// Kurulum: main -> yetkilinin tuşu, iptal -> ikinci tuş (oyunu bitirir ve zemini onarır).
// Arena: üst üste birkaç düz kat. Altında boşluk, dışında düşülemeyen bir kenar bırak.

var YETKILILER = ["yetkili1"];               // küçük harfle
var BOYUT = 0;                               // arenanın boyutu (0: ana dünya)
var X1 = -10, Z1 = -10, X2 = 10, Z2 = 10;    // zeminin köşeleri (küçükten büyüğe, en çok 31x31)
var KAT = [80, 74, 68];                      // erimesi gereken blokların y değerleri, yukarıdan aşağı
var DUSUS_Y = 62;                            // bunun altına inen elenir
var CIKIS = [0, 64, 24];                     // elenenlerin gönderildiği yer
var GECIKME = 8;                             // basınca kaç tick sonra düşsün
var HAZIRLIK = 5;                            // başlamadan önceki saniye
var EN_AZ = 2;                               // başlamak için gereken oyuncu
var UYARI = ["minecraft:stained_hardened_clay", 14];         // düşmeden önceki kırmızı blok; zeminde bu bloktan olmasın

function yetkiliMi(p) { return p && p.isPlayer() && YETKILILER.indexOf(String(p.getName()).toLowerCase()) >= 0; }

function oku()
{
    var ham = mappet.get("eriyen.oyun");

    return ham ? JSON.parse(String(ham)) : null;
}

function yaz(s) { mappet.set("eriyen.oyun", s ? JSON.stringify(s) : null); }

function dunya(c) { return c.getServer().getWorld(BOYUT); }
```
