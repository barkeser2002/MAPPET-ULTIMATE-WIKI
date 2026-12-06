# Rehber: Düşen sandık ve içi dolu blok

[← Bloklar ve dünya](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](dusen-sandik.md) · [sonraki](dusen-sandik-3.md)

İniş anını yakalama: düşen blok bir varlıktır ve yere konduğu anda yok olur. Script birkaç tick'te bir etiketli varlığı arar; bulursa konumunu kaydedip iz parçacığı çıkarır, bulamazsa sandık inmiştir.

```javascript
var SECIM = "@e[type=falling_block,tag=airdrop]";

function takip(c)
{
    var liste = c.getServer().getEntities(SECIM);

    if (liste.size() > 0)
    {
        var p = liste.get(0).getPosition();

        c.setValue("sx", p.x);
        c.setValue("sy", p.y);
        c.setValue("sz", p.z);
        c.executeCommand("/particle endRod " + p.x + " " + (p.y + 0.5) + " " + p.z + " 0.25 0.25 0.25 0.01 6");
        c.scheduleScript(4, function (ctx) { takip(ctx); });

        return;
    }

    var x = c.getValue("sx"), y = c.getValue("sy"), z = c.getValue("sz");

    if (x === null || x === undefined) return;

    c.send("§6[AirDrop] §fSandık indi! §7Koordinat: §e" + Math.round(x) + ", " + Math.round(y) + ", " + Math.round(z));
}
```

Son bilinen konum her turda `setValue` ile yazılır ve zamanlama o değeri bir sonraki tura taşır. `sandikbypolat.js` inişte ayrıca örs sesi çalar, havai fişek atar ve bir ışık sütunu çizer.

Düşen blok olmadan, doğrudan içi dolu blok koymak için API:

```javascript
var durum = mappet.createBlockState("minecraft:chest", 0);
var veri = mappet.createCompound("{Items:" + icerikNbt() + "}");

world.setTileEntity(x, y, z, durum, veri);
```

Var olan bir bloğun verisini okuma:

```javascript
if (world.hasTileEntity(x, y, z))
{
    var te = world.getTileEntity(x, y, z);
    var nbt = te.getData();              // tüm veri (Items, CustomName, ...)

    p.send(nbt.stringify());
}
```

Dikkat edilecekler:
