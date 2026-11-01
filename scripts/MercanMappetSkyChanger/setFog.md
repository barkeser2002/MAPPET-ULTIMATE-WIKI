# MercanMappetSkyChanger.js — setFog() (satır 146)

[← MercanMappetSkyChanger.js](index.md) · [← Master](../../wiki.md)

```javascript
function setFog(c, setter, r, g, b, range)
{
    r = clamp(r, 0, 255);
    g = clamp(g, 0, 255);
    b = clamp(b, 0, 255);
    range = parseRange(range);

    forEachPlayer(c, function (target)
    {
        if (isInRange(target, setter, range))
        {
            sendFogPacket(target, r / 255.0, g / 255.0, b / 255.0, true);
        }
        else
        {
            sendFogPacket(target, 0, 0, 0, false);
        }
    });
}
```
