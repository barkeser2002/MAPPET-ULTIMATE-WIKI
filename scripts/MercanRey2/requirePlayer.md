# MercanRey2.js — requirePlayer() (satır 221)

[← MercanRey2.js](index.md) · [← Master](../../wiki.md)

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
