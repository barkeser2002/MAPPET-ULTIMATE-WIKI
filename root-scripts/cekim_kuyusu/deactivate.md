# cekim_kuyusu.js — deactivate() (satır 350)

[← cekim_kuyusu.js](index.md) · [← Master](../../wiki.md)

```javascript
function deactivate(c, player)
{
    var states = player.getStates();
    var world = player.getWorld();
    var now = nowMs();

    if (states)
    {
        var cx = states.getNumber(STATE_X);
        var cy = states.getNumber(STATE_Y);
        var cz = states.getNumber(STATE_Z);

        states.setNumber(STATE_ACTIVE, 0);
        states.setNumber(STATE_ACTIVE_UNTIL, 0);
        states.setNumber(STATE_COOLDOWN_UNTIL, now + COOLDOWN_SECONDS * 1000);

        if (world)
        {
            try { world.playSound("minecraft:block.portal.travel", cx, cy, cz, 0.8, 0.5); } catch (e) {}
            spawnParticle(world, "SMOKE_NORMAL", cx, cy, cz, 30, 1.2, 1.2, 1.2, 0.02);

            sendToAffected(world, cx, cy, cz, player,
                "\u00a78Çekim Kuyusu kapandı.",
                "\u00a78Çekim Kuyusu kapandı.");
        }
    }

    sendActionBar(player, "\u00a78Çekim Kuyusu \u00a77| \u00a7fKapalı");
}
```
