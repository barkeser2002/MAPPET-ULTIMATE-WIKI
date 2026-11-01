# MercanRey1.js — main() (satır 723)

[← MercanRey1.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c)
{
    var player = requirePlayer(c);

    if (player == null)
    {
        return;
    }

    var runId = new Date().getTime();

    saveState(player, runId, 0);
    player.send("Perspectiva de Probabilidad aktif: ortam Rey denklemiyle okunuyor.");
    loop(c, runId);
}
```
