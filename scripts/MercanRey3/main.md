# MercanRey3.js — main() (satır 224)

[← MercanRey3.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c)
{
    var player = requirePlayer(c);

    if (player == null)
    {
        return;
    }

    var pos = getMarkPosition(player);
    var key = keyFor(player.getUniqueId());
    var runId = new Date().getTime();
    var state = {
        caster: String(player.getUniqueId()),
        dimension: player.getDimension(),
        x: pos.x,
        y: pos.y,
        z: pos.z,
        runId: runId,
        age: 0,
        affected: {}
    };

    mappet.set(key, state);
    player.send("Insignia de Caballero birakildi: " + Math.round(pos.x) + ", " + Math.round(pos.y) + ", " + Math.round(pos.z));
    loop(c, key, runId);
}
```
