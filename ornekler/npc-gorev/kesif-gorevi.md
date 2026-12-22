# Örnek: Keşif defteri

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](kesif-gorevi-2.md)

**Düzey:** Başlangıç · **Dosya:** [kesif-gorevi.js](../../raw/ornekler/npc-gorev/kesif-gorevi.js)

Oyuncu bir yere ilk kez girdiğinde ekranda yer adı belirir ve deneyim kazanır. Hepsini bulan sunucuya duyurulur ve özel ödül alır. Haritacı NPC bulunanları listeler.

> Oyunda denenmedi. Sözdizimi ve API çağrıları denetlendi, akış Mappet'i taklit eden bir ortamda çalıştırıldı.

## Kurulum

Adım adım anlatım: [NPC örneklerini kurma](kurulum.md). Script adı: `kesif-gorevi`.

| Nerede | Tetikleyici | Fonksiyon | Sıklık |
| --- | --- | --- | --- |
| Genel tetikleyiciler | Sunucu: tik | `tik` | 20 |
| Haritacı NPC | NPC etkileşim | `liste` | - |

## Kod

```javascript
/*
 * kesif-gorevi.js
 * Haritadaki yerleri ilk kez bulan oyuncuya başlık, deneyim ve koleksiyon ödülü verir.
 *
 * Bağlama:
 *   Genel tetikleyiciler > Sunucu: tik                       -> fonksiyon "tik", Sıklık 20
 *   Haritacı NPC'nin NPC etkileşim tetikleyicisi (isteğe bağlı) -> fonksiyon "liste"
 */

var YERLER = [
    { id: "sis_vadisi",  ad: "Sis Vadisi",      not: "Gündüz bile güneş görmez",     x: 420,  y: 68, z: 150,  r: 25, xp: 20 },
    { id: "eski_deger",  ad: "Eski Değirmen",   not: "Çarkı yıllardır dönmüyor",     x: 80,   y: 66, z: -210, r: 15, xp: 15 },
    { id: "kayip_iskele", ad: "Kayıp İskele",   not: "Son gemi buradan kalktı",      x: -330, y: 63, z: 40,   r: 20, xp: 25 },
    { id: "ejder_agzi",  ad: "Ejder Ağzı",      not: "Mağaradan sıcak bir nefes geliyor", x: 15, y: 30, z: 600, r: 12, xp: 40 }
];
var HEPSI = { esya: "minecraft:elytra", adet: 1, yazi: "Haritadaki her yeri buldun!" };
```
