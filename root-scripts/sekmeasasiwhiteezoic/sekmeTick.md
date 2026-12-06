# sekmeasasiwhiteezoic.js — sekmeTick() (satır 74)

[← sekmeasasiwhiteezoic.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](sekmeTick-2.md)

```javascript
function sekmeTick(c) {
    var key = String(c.getValue("sekmeKey"));
    var token = String(c.getValue("sekmeToken"));
    if (String(mappet.get(key + ".active")) !== token) return;

    var player = c.getServer().getPlayer(String(c.getValue("sekmeName")));

    if (!player ||
        String(player.getUniqueId()) !== String(c.getValue("sekmeId")) ||
        Number(player.getDimension()) !== Number(c.getValue("sekmeDim")) ||
        player.getHp() <= 0 || player.getMount()) {
        mappet.set(key + ".active", "");
        return;
    }

    var frame = Number(c.getValue("sekmeFrame")) + 1;
    var ground = player.isOnGround();
    var airborne = Number(c.getValue("sekmeAirborne")) === 1;
    var world = player.getWorld();
    var pos = player.getPosition();

    if (!ground && !airborne) {
        airborne = true;
        c.setValue("sekmeAirborne", 1);
    }

    player.setFallDistance(0);

    if (airborne && ground) {
        mappet.set(key + ".active", "");
        sekmeLanding(c, world, pos);
        return;
    }

    if (frame >= SEKME_MAX_TICKS || (!airborne && frame >= 10)) {
        mappet.set(key + ".active", "");
        return;
    }

    c.setValue("sekmeFrame", frame);
    c.scheduleScript("sekmeTick", 1);

    if (frame === 2 || frame === 4) {
        var x = Number(c.getValue("sekmeX"));
        var y = Number(c.getValue("sekmeY")) + 0.12;
        var z = Number(c.getValue("sekmeZ"));

        if (frame === 2) {
            sekmeRing(world, "fireworksSpark", "witchMagic",
                x, y, z, 0.95, 20, 0.15);
        } else {
            sekmeRing(world, "cloud", "endRod",
                x, y, z, 1.55, 24, 0.30);
        }
    }

    if (airborne && frame % 2 === 0 && frame <= 40) {
        sekmeTrail(world, pos, frame,
```
