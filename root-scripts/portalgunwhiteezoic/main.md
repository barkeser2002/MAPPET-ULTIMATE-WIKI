# portalgunwhiteezoic.js — main() (satır 8)

[← portalgunwhiteezoic.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](main-2.md)

```javascript
function main(c) {
    var player = c.getPlayer();
    if (!player) return;

    var data = portalData(player);

    if (data.step === 0) {
        openPortalMenu(c, player, data);
        return;
    }

    if (player.isSneaking()) {
        data.step = 0;
        data.pending = null;
        savePortalData(player, data);
        openPortalMenu(c, player, data);
        return;
    }

    var world = player.getWorld();
    var click = player.getDimension() + ":" + world.getTotalTime();
    if (data.click === click) return;

    data.click = click;
    savePortalData(player, data);

    var hit = player.rayTraceBlock(PORTAL_REACH);
    if (!hit || !hit.isBlock()) {
        player.sendActionBar("§eDüz bir zemin bloğuna bakıp sağ tıkla.");
        return;
    }

    var block = hit.getBlock();
    var point = {
        x: Math.floor(block.x) + 0.5,
        y: Math.floor(block.y) + 1,
        z: Math.floor(block.z) + 0.5,
        dim: Number(player.getDimension()),
        yaw: Number(player.getYaw()) * Math.PI / 180
    };

    if (!portalReady(world, point)) {
        player.sendActionBar("§ePortal için sağlam zemin ve üstünde iki boş blok gerekli.");
        return;
    }

    if (data.step === 1) {
        data.pending = point;
        data.step = 2;
        savePortalData(player, data);
        portalFlash(world, point);
        player.sendActionBar("§dA seçildi. §fB noktasında sağ tıkla.");
        return;
    }

    var first = data.pending;
    if (!first || first.dim !== point.dim) {
        player.sendActionBar("§eİki portalı aynı boyutta kurmalısın.");
        return;
    }

    if (portalDistance(first, point) < PORTAL_MIN_DISTANCE) {
        player.sendActionBar("§eA ve B arasında en az 4 blok bırak.");
        return;
    }
```
