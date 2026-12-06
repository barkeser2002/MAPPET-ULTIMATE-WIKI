# portalgunwhiteezoic.js — transferPortal() (satır 302)

[← portalgunwhiteezoic.js](index.md) · [← Master](../../wiki.md)

```javascript
function transferPortal(world, from, to, ownerId, everyone, locked, inside) {
    var nearby = world.getEntities(
        from.x - PORTAL_RADIUS, from.y - 0.45, from.z - PORTAL_RADIUS,
        from.x + PORTAL_RADIUS, from.y + 2.2, from.z + PORTAL_RADIUS
    );

    for (var i = 0; i < nearby.size(); i++) {
        var target = nearby.get(i);
        if (!target.isPlayer() || target.getHp() <= 0 || target.getMount()) continue;

        var id = String(target.getUniqueId());
        if (!everyone && id !== ownerId) continue;

        var pos = target.getPosition();
        var dx = pos.x - from.x;
        var dz = pos.z - from.z;

        if (dx * dx + dz * dz > PORTAL_RADIUS * PORTAL_RADIUS ||
            pos.y < from.y - 0.45 || pos.y > from.y + 1.1) continue;

        inside[id] = true;
        if (locked[id]) continue;

        locked[id] = true;
        target.setPosition(to.x, to.y, to.z);
        target.setMotion(0, 0, 0);
        target.setFallDistance(0);
        portalFlash(world, from);
        portalFlash(world, to);
    }
}
```
