# phaseherobrinewhitegoku.js — passThroughWall() (satır 177)

[← phaseherobrinewhitegoku.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](passThroughWall-2.md)

```javascript
function passThroughWall(player) {
    var entity = player.getMinecraftPlayer();
    var world = player.getWorld().getMinecraftWorld();
    var pos = player.getPosition();
    var yaw = Number(player.getYaw()) * Math.PI / 180;
    var dx = -Math.sin(yaw);
    var dz = Math.cos(yaw);

    var origin = entity.func_180425_c();
    var bounds = player.getBoundingBox();
    var gx = Math.max(0, (0.6 - (bounds.maxX - bounds.minX)) / 2);
    var gy = Math.max(0, (1.8 - (bounds.maxY - bounds.minY)) / 2);
    var gz = Math.max(0, (0.6 - (bounds.maxZ - bounds.minZ)) / 2);
    var box = entity.func_174813_aQ().func_72314_b(gx, gy, gz)
        .func_72317_d(0, gy, 0);
    var border = world.func_175723_af();
    var baseX = Math.floor(pos.x);
    var baseZ = Math.floor(pos.z);
    var wall = -1;

    function clearance(x, y, z) {
        var min = origin.func_177982_a(
            Math.floor(bounds.minX - gx + x + 0.0001) - baseX, 0,
            Math.floor(bounds.minZ - gz + z + 0.0001) - baseZ
        );
        var max = origin.func_177982_a(
            Math.floor(bounds.maxX + gx + x - 0.0001) - baseX, 0,
            Math.floor(bounds.maxZ + gz + z - 0.0001) - baseZ
        );

        if (bounds.minY + y < 0 || bounds.maxY + gy * 2 + y > 256 ||
            !world.func_175706_a(min, max, true) ||
            !border.func_177746_a(min) || !border.func_177746_a(max)) {
            return -1;
        }

        var next = box.func_72317_d(x, y, z);
        return world.func_184144_a(entity, next).isEmpty() ? 1 : 0;
    }

    function teleport(x, y, z) {
        player.setPosition(pos.x + x, pos.y + y, pos.z + z);
        player.setFallDistance(0);
    }

    var end = MAX_DISTANCE;

    for (var distance = STEP; distance <= MAX_DISTANCE; distance += STEP) {
```
