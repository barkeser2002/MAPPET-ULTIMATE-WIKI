# MercanRey3.js — stop() (satır 252)

[← MercanRey3.js](index.md) · [← Master](../../wiki.md)

```javascript
function stop(c)
{
    var player = requirePlayer(c);

    if (player == null)
    {
        return;
    }

    mappet.set(keyFor(player.getUniqueId()), null);
    player.send("Insignia de Caballero kaldirildi.");
}
```
