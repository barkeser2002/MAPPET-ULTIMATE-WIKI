# MercanRey4.js — requirePlayer() (satır 8)

[← MercanRey4.js](index.md) · [← Master](../../wiki.md)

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
