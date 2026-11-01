# MercanRey1.js — stop() (satır 739)

[← MercanRey1.js](index.md) · [← Master](../../wiki.md)

```javascript
function stop(c)
{
    var player = requirePlayer(c);

    mappet.set(STATE_KEY, null);

    if (player != null)
    {
        player.send("Perspectiva de Probabilidad durduruldu.");
    }
}
```
