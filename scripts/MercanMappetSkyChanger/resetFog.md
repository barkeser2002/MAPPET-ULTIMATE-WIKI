# MercanMappetSkyChanger.js — resetFog() (satır 166)

[← MercanMappetSkyChanger.js](index.md) · [← Master](../../wiki.md)

```javascript
function resetFog(c)
{
    forEachPlayer(c, function (target)
    {
        sendFogPacket(target, 0, 0, 0, false);
    });
}
```
