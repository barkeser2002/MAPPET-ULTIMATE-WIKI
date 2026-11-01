# MercanMappetSkyChanger.js — requirePlayer() (satır 54)

[← MercanMappetSkyChanger.js](index.md) · [← Master](../../wiki.md)

```javascript
function requirePlayer(c)
{
    var player = c.getSubject();

    if (!player || !player.isPlayer())
    {
        return null;
    }

    return player;
}
```
