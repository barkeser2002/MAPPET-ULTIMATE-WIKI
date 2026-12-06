# sekmeasasiwhiteezoic.js — main() (satır 9)

[← sekmeasasiwhiteezoic.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](main-2.md)

```javascript
function main(c) {
    var player = c.getPlayer();
    if (!player || player.getHp() <= 0) return;

    var id = String(player.getUniqueId());
    var key = SEKME_PREFIX + id;
    var now = Date.now();
    var remaining = Number(mappet.get(key + ".ready")) - now;

    if (remaining > 0) {
        player.sendActionBar("§7Sekme Asası hazır değil. §f" +
            Math.ceil(remaining / 1000) + " sn");
        return;
    }

    if (!player.isOnGround() || player.getMount()) {
        player.sendActionBar("§eAsayı kullanmak için yere basmalısın.");
        return;
    }

    var yaw = Number(player.getYaw()) * Math.PI / 180;
    var aim = Math.max(0, Math.min(1, Number(player.getLook().y)));
    var forwardX = -Math.sin(yaw);
    var forwardZ = Math.cos(yaw);
    var speed = SEKME_FORWARD + (SEKME_VERTICAL_FORWARD - SEKME_FORWARD) * aim;
    var lift = SEKME_LIFT + SEKME_EXTRA_LIFT * aim;
    var position = player.getPosition();
    var token = String(now);

    player.setMotion(forwardX * speed, lift, forwardZ * speed);
    player.getMinecraftPlayer().field_70133_I = true;
    player.setFallDistance(0);

    mappet.set(key + ".ready", now + SEKME_COOLDOWN_MS);
    mappet.set(key + ".active", token);

    c.setValue("sekmeKey", key);
    c.setValue("sekmeToken", token);
    c.setValue("sekmeId", id);
    c.setValue("sekmeName", String(player.getName()));
    c.setValue("sekmeDim", Number(player.getDimension()));
    c.setValue("sekmeFrame", 0);
    c.setValue("sekmeAirborne", 0);
    c.setValue("sekmeX", Number(position.x));
    c.setValue("sekmeY", Number(position.y));
    c.setValue("sekmeZ", Number(position.z));
    c.setValue("sekmeForwardX", forwardX);
    c.setValue("sekmeForwardZ", forwardZ);
    c.scheduleScript("sekmeTick", 1);
```
