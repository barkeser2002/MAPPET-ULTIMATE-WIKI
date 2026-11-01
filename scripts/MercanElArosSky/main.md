# MercanElArosSky.js — main() (satır 98)

[← MercanElArosSky.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c)
{
    var player = c.getSubject();

    if (player == null || !player.isPlayer())
    {
        return;
    }

    try
    {
        if (getServerChannel() == null)
        {
            player.send("hata athhotfix.");
            return;
        }

        saveState(player.getUniqueId(), 0);
        applyAreaSky(c, player);
        player.send("SkyChanger auto baslatildi: 50 blok yakinlikta El!aros Gri Gökyüzü uygulanacak.");
    }
    catch (e)
    {
        player.send("SkyChanger hata: " + e);
    }
}
```
