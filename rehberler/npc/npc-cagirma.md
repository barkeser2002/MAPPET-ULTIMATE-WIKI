# Rehber: NPC çağırma ve kaldırma

[← NPC yönetimi](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](npc-cagirma-2.md)

NPC, Mappet panosunda hazırlanmış bir şablondan üretilir. Script şablonun adını ve konumu verir:

```javascript
var npc = world.spawnNpc("asker", x, y, z);               // "default" durumuyla
var npc2 = world.spawnNpc("asker", "ofkeli", x, y, z);    // belirli durumla

if (!npc) { p.send("§cNPC şablonu bulunamadı: asker"); return; }
```

Şablon yoksa sonuç `null` olur. Her çağrıdan sonra sına; yoksa sonraki satır anlaşılmaz bir hatayla durur.

Üretilen NPC'nin özellikleri hemen değiştirilebilir:

```javascript
npc.setName("Muhafız");
npc.setMaxHp(60);
npc.setHp(60);
npc.setRotations(0, p.getYaw(), p.getYaw());
npc.setMainItem(mappet.createItem("minecraft:iron_sword"));
npc.setMorph(mappet.createMorph('{Skin:"muhafiz",Name:"blockbuster.player"}'));
```

Güvenli doğma noktası ([`npcherobrinewhitegoku.js`](../../root-scripts/npcherobrinewhitegoku/index.md)): hesaplanan nokta duvarın içi ya da boşluk olabilir. Script çevredeki birkaç yüksekliği dener ve altı katı, kendisi ve üstü boş olan ilk noktayı seçer:

```javascript
function zemin(world, nokta, yukseklik)
{
    var x = Math.floor(nokta.x), z = Math.floor(nokta.z), taban = Math.floor(nokta.y);
    var kaymalar = [0, 1, -1, 2, -2];

    for (var i = 0; i < kaymalar.length; i++)
    {
        if (Math.abs(kaymalar[i]) > yukseklik) continue;

        var y = taban + kaymalar[i];

        if (y < 1 || y > 254) continue;

        var alt = world.getBlock(x, y - 1, z);
        var a = world.getBlock(x, y, z), b = world.getBlock(x, y + 1, z);

        if (alt && alt.isOpaque() && a && a.isAir() && b && b.isAir()) return { x: x + 0.5, y: y, z: z + 0.5 };
    }

    return null;
}
```

Birden çok NPC üretirken ya hep ya hiç davran: biri üretilemezse o ana kadar üretilenleri kaldır.
