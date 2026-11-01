# MercanRey5.js — main() (satır 228)

[← MercanRey5.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c)
{
    var player = requirePlayer(c);

    if (player == null)
    {
        return;
    }

    releaseState(c);

    var targets = collectTargets(player);
    var frozen = {};

    for (var i = 0; i < targets.length; i++)
    {
        var data = snapshot(targets[i]);

        frozen[data.uuid] = data;
        freezeEntity(targets[i], data);
    }

    if (targets.length === 0)
    {
        player.send("Jaque Mate: cevrede dondurulacak hedef yok.");
        return;
    }

    var runId = new Date().getTime();

    saveState(player, runId, 0, frozen);
    player.send("Jaque Mate aktif: " + targets.length + " hedef 5 saniyeligine hesaplandi.");
    loop(c, runId);
}
```
