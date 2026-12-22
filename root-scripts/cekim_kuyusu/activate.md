# cekim_kuyusu.js — activate() (satır 310)

[← cekim_kuyusu.js](index.md) · [← Master](../../wiki.md)

```javascript
function activate(c, player, states)
{
    var world = player.getWorld();
    var target = getTarget(world, player);
    var now = nowMs();

    states.setNumber(STATE_ACTIVE, 1);
    states.setNumber(STATE_ACTIVE_UNTIL, now + DURATION_SECONDS * 1000);
    states.setNumber(STATE_X, target.x);
    states.setNumber(STATE_Y, target.y);
    states.setNumber(STATE_Z, target.z);
    states.setNumber(STATE_LAST_SOUND, 0);

    if (world)
    {
        sendToAffected(world, target.x, target.y, target.z, player,
            "\u00a74\u00a7lÇEKİM KUYUSU \u00a78| \u00a7fBir karadelik seni çekiyor!",
            "\u00a74\u00a7lÇEKİM KUYUSU \u00a78| \u00a7fKaradelik açıldı.");
    }
    else
    {
        sendToEntity(player, "\u00a74\u00a7lÇEKİM KUYUSU \u00a78| \u00a7fKaradelik açıldı.");
    }

    sendActionBar(player, "\u00a74Çekim Kuyusu \u00a78| \u00a7fAçık");

    if (world)
    {
        try { world.playSound("minecraft:block.portal.trigger", target.x, target.y, target.z, 1.0, 0.7); } catch (e) {}
        try { world.playSound("minecraft:entity.enderman.teleport", target.x, target.y, target.z, 0.8, 0.5); } catch (e) {}

        blackHoleEffect(world, target.x, target.y, target.z);
    }

    c.scheduleScript(PULL_INTERVAL, function (ctx)
    {
        tick(ctx);
    });
}
```
