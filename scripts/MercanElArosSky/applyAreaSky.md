# MercanElArosSky.js — applyAreaSky() (satır 74)

[← MercanElArosSky.js](index.md) · [← Master](../../wiki.md)

```javascript
function applyAreaSky(c, center)
{
    forEachPlayer(c, function (target)
    {
        sendSkyPacket(target, isInRange(target, center, RANGE) ? SKY_URL : "");
    });
}
```
