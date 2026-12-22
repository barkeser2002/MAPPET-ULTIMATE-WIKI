# Örnek: Renk zemini

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/7 · [önceki](renk-zemini.md) · [sonraki](renk-zemini-3.md)

## Kod

```javascript
// RENK ZEMİNİ - Söylenen renge koş, öteki renkler yok olur. Her turda süre kısalır.
// Kurulum: main -> yetkilinin tuşu, iptal -> ikinci tuş (oyunu bitirir ve eski zemini geri koyar).
// Arena: altı boş, düz bir zemin. Oyun bu katı boyar, bitince eski bloklar aynen geri gelir.

var YETKILILER = ["yetkili1"];               // küçük harfle
var BOYUT = 0;                               // arenanın boyutu (0: ana dünya)
var X = -12, Y = 80, Z = -12;                // zeminin en küçük köşesi
var KARO = 8, KARO_BOY = 3;                  // 8x8 karo, her biri 3x3 blok: 24x24 zemin
var DUSUS_Y = 74;                            // bunun altına inen elenir (zemin 4 blok yukarıda olsun)
var CIKIS = [0, 64, 24];                     // elenenlerin gönderildiği yer
var ILK_SURE = 100, EN_KISA = 30, KISALMA = 7;       // renge koşma süresi (tick) ve her turdaki azalma
var BOSLUK = 50;                             // öteki renkler kaç tick yok kalsın
var EN_AZ = 2;                               // başlamak için gereken oyuncu
var BLOK = "minecraft:wool";                 // concrete ve stained_hardened_clay de aynı renk numaralarını kullanır
var RENK = [[14, "KIRMIZI", "§c"], [1, "TURUNCU", "§6"], [4, "SARI", "§e"], [5, "YEŞİL", "§a"], [3, "AÇIK MAVİ", "§b"], [11, "MAVİ", "§9"], [6, "PEMBE", "§d"], [15, "SİYAH", "§8"]];

function yetkiliMi(p) { return p && p.isPlayer() && YETKILILER.indexOf(String(p.getName()).toLowerCase()) >= 0; }

function oku()
{
    var ham = mappet.get("renkzemin.oyun");

    return ham ? JSON.parse(String(ham)) : null;
}

function yaz(s) { mappet.set("renkzemin.oyun", s ? JSON.stringify(s) : null); }

function dunya(c) { return c.getServer().getWorld(BOYUT); }
```
