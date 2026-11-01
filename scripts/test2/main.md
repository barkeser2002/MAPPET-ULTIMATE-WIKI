# test2.js — main() (satır 105)

[← test2.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c)
{
    var player = c.getSubject();

    if (player == null || !player.isPlayer())
    {
        return;
    }

    var uuid = player.getUniqueId();

    mappet.set("grey_world_" + uuid, true);

    sendFog(player, true);
    sendSky(player, SKY_URL);

    applyBlindness(player);

    loop(c, uuid);
}
```
