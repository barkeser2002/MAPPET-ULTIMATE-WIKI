# MercanRey6.js — requirePlayer() (satır 6)

[← MercanRey6.js](index.md) · [← Master](../../wiki.md)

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
