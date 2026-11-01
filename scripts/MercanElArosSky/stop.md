# MercanElArosSky.js — stop() (satır 163)

[← MercanElArosSky.js](index.md) · [← Master](../../wiki.md)

```javascript
function stop(c)
{
    var player = c.getSubject();

    try
    {
        resetAllSky(c);
        mappet.set(STATE_KEY, null);

        if (player != null && player.isPlayer())
        {
            player.send("SkyChanger auto durduruldu ve sky sifirlandi.");
        }
    }
    catch (e)
    {
        if (player != null && player.isPlayer())
        {
            player.send("SkyChanger hata: " + e);
        }
    }
}
```
