# MercanRey2.js — main() (satır 818)

[← MercanRey2.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c)
{
    var player = requirePlayer(c);

    if (player == null)
    {
        return;
    }

    var target = getTarget(c, player);

    if (target == null)
    {
        player.send("Ladron de Informacion: kisa sure gozlemlenecek bir hedefe bak.");
        return;
    }

    var state = createEmptyState(player, target);

    mappet.set(STATE_KEY, state);
    player.send("Ladron de Informacion basladi: " + target.getName() + " okunuyor.");
    observe(c, state.runId);
}
```
