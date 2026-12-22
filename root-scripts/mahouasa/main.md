# mahouasa.js — main() (satır 5)

[← mahouasa.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c)
{
    var oyuncu = c.getSubject();

    if (!oyuncu || !oyuncu.isPlayer())
    {
        return;
    }

    var hedefNokta = hedefBlokBul(c, oyuncu);

    if (!hedefNokta)
    {
        oyuncu.send("§eBakışınızda uygun bir nokta bulunamadı (" + MENZIL + " blok içinde).");
        return;
    }

    oyuncu.send("§7Hedef nokta: " + hedefNokta.x + ", " + hedefNokta.y + ", " + hedefNokta.z);

    var world = c.getWorld();
    var yakinlar = world.getEntities(hedefNokta.x, hedefNokta.y, hedefNokta.z, ALAN_YARICAP + 10);
    var etkilenenSayisi = 0;

    for (var i = 0; i < yakinlar.length; i++)
    {
        var e = yakinlar[i];

        if (!e || !(e.isPlayer() || e.isNpc()))
        {
            continue;
        }

        var ePos = e.getPosition();
        var dx = ePos.x - hedefNokta.x;
        var dy = ePos.y - hedefNokta.y;
        var dz = ePos.z - hedefNokta.z;
        var mesafe = Math.sqrt(dx * dx + dy * dy + dz * dz);

        if (mesafe <= ALAN_YARICAP)
        {
            oyuncu.executeCommand("mp event trigger " + e.getName() + " VoidlarSpine");
            etkilenenSayisi++;
        }
    }

    if (etkilenenSayisi === 0)
    {
        oyuncu.send("§eO alanda kimse bulunamadı.");
    }
    else
    {
        oyuncu.send("§c" + etkilenenSayisi + " kişi etkilendi!");
    }
}
```
