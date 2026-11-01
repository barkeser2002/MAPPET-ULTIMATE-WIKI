# MercanMappetSkyChanger.js — setSky() (satır 174)

[← MercanMappetSkyChanger.js](index.md) · [← Master](../../wiki.md)

```javascript
function setSky(c, setter, url, range)
{
    url = String(url == null ? "" : url).trim();

    if (url === "")
    {
        return false;
    }

    range = parseRange(range);

    forEachPlayer(c, function (target)
    {
        sendSkyPacket(target, isInRange(target, setter, range) ? url : "");
    });

    return true;
}
```
