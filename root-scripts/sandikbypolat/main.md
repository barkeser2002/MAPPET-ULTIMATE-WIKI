# sandikbypolat.js — main() (satır 99)

[← sandikbypolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c)
{
    var player = c.getPlayer();

    if (!player)
    {
        c.send("[AirDrop] Bu script bir oyuncu üzerinde çalıştırılmalı.");
        return;
    }

    var hedef = hedefBul(player);
    var x = hedef.x;
    var y = hedef.y;
    var z = hedef.z;

    var gx = c.getValue("x");
    var gy = c.getValue("y");
    var gz = c.getValue("z");

    if (gx !== null && gx !== undefined) x = Number(gx);
    if (gy !== null && gy !== undefined) y = Number(gy);
    if (gz !== null && gz !== undefined) z = Number(gz);

    var te = SANDIK_NBT ? SANDIK_NBT : "{Items:" + icerikNbt() + "}";

    c.executeCommand('/summon minecraft:falling_block ' +
        x + ' ' + (y + AYAR.yukseklik) + ' ' + z +
        ' {Block:"minecraft:chest",Time:1,DropItem:0b,HurtEntities:0b,' +
        'Tags:["' + AYAR.etiket + '"],' +
        'TileEntityData:' + te + '}');

    c.setValue("sx", x);
    c.setValue("sy", y);
    c.setValue("sz", z);

    player.send("§6[AirDrop] §fSandık baktığın yere düşüyor! §7(" +
        Math.round(x) + ", " + Math.round(z) + ")");

    yakinlara(c, x, y, z, null, "minecraft:entity.ender_dragon.growl", 2.0);

    c.scheduleScript(4, function (ctx) { takip(ctx); });
}
```
