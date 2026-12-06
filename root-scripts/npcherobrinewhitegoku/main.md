# npcherobrinewhitegoku.js — main() (satır 41)

[← npcherobrinewhitegoku.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c) {
    var player = c.getPlayer();
    if (!player || player.getHp() <= 0) return;

    var data = readSquad(player);
    var now = player.getDimension() + ":" + player.getWorld().getTotalTime();
    var clickKey = sessionKey(player) + ".click";
    if (String(mappet.get(clickKey)) === now) return;
    mappet.set(clickKey, now);

    if (player.isSneaking() && data.pick) {
        data.pick = "";
        saveSquad(player, data);
        openSquad(c, player, data);
    } else if (data.pick || player.isSneaking()) {
        aimOrder(c, player, data, data.pick || "quick");
    } else {
        startSquad(c, player, data);
        openSquad(c, player, data);
    }
}
```
