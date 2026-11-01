# MercanMappetSkyChanger.js — handler() (satır 242)

[← MercanMappetSkyChanger.js](index.md) · [← Master](../../wiki.md)

```javascript
function handler(c)
{
    var player = requirePlayer(c);
    var context = player == null ? null : player.getUIContext();

    if (context == null)
    {
        return;
    }

    var last = context.getLast();

    if (last === "close")
    {
        player.closeUI();
        return;
    }

    try
    {
        var data = context.getData();

        if (last === "apply_fog")
        {
            setFog(
                c,
                player,
                getDataInt(data, "fog_r", 100),
                getDataInt(data, "fog_g", 140),
                getDataInt(data, "fog_b", 220),
                getDataString(data, "fog_range", "-1")
            );
            player.send("Fog uygulandi.");
        }
        else if (last === "reset_fog")
        {
            resetFog(c);
            player.send("Fog sifirlandi.");
        }
        else if (last === "apply_sky")
        {
            if (setSky(c, player, getDataString(data, "sky_url", ""), getDataString(data, "sky_range", "-1")))
            {
                player.send("Sky uygulandi.");
            }
            else
            {
                player.send("Sky URL bos.");
            }
        }
        else if (last === "reset_sky")
        {
            resetSky(c);
            player.send("Sky sifirlandi.");
        }
    }
    catch (e)
    {
        player.send("SkyChanger hata: " + e);
    }
}
```
