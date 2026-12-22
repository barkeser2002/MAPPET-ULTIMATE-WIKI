# NPCPolat.js — yuruNokta() (satır 577)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Botu verilen noktaya YÜRÜTÜR (Minecraft'ın yol bulma sistemiyle, ışınlama yok)
function yuruNokta(bot, x, y, z, hiz)
{
    hiz = hiz * HIZ_ORAN; // "Botu Düzenle > Hız" ayarı

    // Çok uzak hedeflerde yol bulma çalışmaz: kısa adımlarla ilerle
    try
    {
        var bp = bot.getPosition();
        var ux = x - bp.x;
        var uz = z - bp.z;
        var ud = Math.sqrt(ux * ux + uz * uz);

        if (ud > UZAK_ADIM)
        {
            var k = UZAK_ADIM / ud;

            x = bp.x + ux * k;
            z = bp.z + uz * k;
            y = bp.y + (y - bp.y) * k;
        }
    }
    catch (err) {}

    try
    {
        var mc = bot.getMinecraftEntity();

        // getNavigator().tryMoveToXYZ(x, y, z, speed)
        mc.func_70661_as().func_75492_a(x, y, z, hiz);
    }
    catch (err)
    {
        // Yedek: doğrudan hız vererek ilerlet
        var p = bot.getPosition();
        var dx = x - p.x;
        var dz = z - p.z;
        var d = Math.sqrt(dx * dx + dz * dz);

        if (d > 0.5)
        {
            var m = bot.getMotion();

            bot.setMotion(dx / d * 0.25 * hiz, m.y, dz / d * 0.25 * hiz);
        }
    }
}
```
