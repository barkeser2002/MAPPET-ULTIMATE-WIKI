# MercanRey2.js — stop() (satır 842)

[← MercanRey2.js](index.md) · [← Master](../../wiki.md)

```javascript
function stop(c)
{
    var player = requirePlayer(c);

    mappet.set(STATE_KEY, null);

    if (player != null)
    {
        player.send("Ladron de Informacion durduruldu.");
    }
}
```
