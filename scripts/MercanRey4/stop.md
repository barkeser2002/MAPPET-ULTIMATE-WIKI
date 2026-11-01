# MercanRey4.js — stop() (satır 373)

[← MercanRey4.js](index.md) · [← Master](../../wiki.md)

```javascript
function stop(c)
{
    var player = requirePlayer(c);

    mappet.set(STATE_KEY, null);

    if (player != null)
    {
        player.send("Cha. durduruldu.");
    }
}
```
