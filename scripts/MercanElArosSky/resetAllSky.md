# MercanElArosSky.js — resetAllSky() (satır 82)

[← MercanElArosSky.js](index.md) · [← Master](../../wiki.md)

```javascript
function resetAllSky(c)
{
    forEachPlayer(c, function (target)
    {
        sendSkyPacket(target, "");
    });
}
```
