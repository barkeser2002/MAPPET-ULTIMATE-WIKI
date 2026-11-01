# MercanRey5.js — stop() (satır 263)

[← MercanRey5.js](index.md) · [← Master](../../wiki.md)

```javascript
function stop(c)
{
    var player = requirePlayer(c);

    releaseState(c);

    if (player != null)
    {
        player.send("Jaque Mate durduruldu.");
    }
}
```
