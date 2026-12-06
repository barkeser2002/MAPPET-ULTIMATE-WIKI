# Rehber: Düşen sandık ve içi dolu blok

[← Bloklar ve dünya](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](dusen-sandik-2.md)

Gökten düşen ganimet sandığı tek komuttur: içeriğiyle birlikte bir düşen blok varlığı üretilir, yere değince gerçek sandığa dönüşür.

```javascript
var YUKSEKLIK = 40, ETIKET = "airdrop";

function sandikDusur(c, x, y, z, icerik)
{
    c.executeCommand('/summon minecraft:falling_block ' + x + ' ' + (y + YUKSEKLIK) + ' ' + z
        + ' {Block:"minecraft:chest",Time:1,DropItem:0b,HurtEntities:0b,'
        + 'Tags:["' + ETIKET + '"],'
        + 'TileEntityData:{Items:' + icerik + '}}');
}
```

- `Time:1` olmazsa düşen blok üretildiği anda kaybolur.
- `DropItem:0b` yere konamazsa eşya olarak düşmesini engeller.
- `TileEntityData` yere konduğunda bloğun içine yazılacak veridir.
- `Tags` varlığı sonradan seçiciyle bulmayı sağlar: `@e[tag=airdrop]`.

İçerik listesi bir tablodan üretilir:

```javascript
var ICERIK = [
    { id: "minecraft:diamond", adet: 3 },
    { id: "minecraft:golden_apple", adet: 2 },
    { id: "minecraft:iron_sword", adet: 1 }
];

function icerikNbt()
{
    var p = [];

    for (var i = 0; i < ICERIK.length && i < 27; i++)
    {
        p.push('{Slot:' + i + 'b,id:"' + ICERIK[i].id + '",Count:' + ICERIK[i].adet + 'b,Damage:0s}');
    }

    return "[" + p.join(",") + "]";
}
```

Sandığın 27 yuvası vardır (0 ile 26). Sayıların sonundaki harfler NBT türüdür: `b` bayt, `s` kısa tam sayı. Yanlış türle yazılan eşya sandıkta görünmez.

Konum komuttan da gelebilir: `/mp script exec @p sandik main {x:120,y:64,z:-30}`, bkz. [scriptten script çağırma](../sohbet-ve-komut/scriptten-script-cagirma.md). `sandikbypolat.js` konum verilmezse oyuncunun baktığı yeri kullanır.
