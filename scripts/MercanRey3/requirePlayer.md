# MercanRey3.js — requirePlayer() (satır 6)

[← MercanRey3.js](index.md) · [← Master](../../wiki.md)

```javascript
function requirePlayer(c)
{
    var player = c.getSubject();

    if (player == null || !player.isPlayer())
    {
        return null;
    }

    return player;
}
```
