# MercanMappetSkyChanger.js — resetSky() (satır 193)

[← MercanMappetSkyChanger.js](index.md) · [← Master](../../wiki.md)

```javascript
function resetSky(c)
{
    forEachPlayer(c, function (target)
    {
        sendSkyPacket(target, "");
    });
}
```
