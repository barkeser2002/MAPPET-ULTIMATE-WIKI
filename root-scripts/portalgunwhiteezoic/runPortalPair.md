# portalgunwhiteezoic.js — runPortalPair() (satır 243)

[← portalgunwhiteezoic.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](runPortalPair-2.md)

```javascript
function runPortalPair(c, player, token) {
    var key = portalKey(player);
    var ownerId = String(player.getUniqueId());
    var ownerName = String(player.getName());
    var phase = 0;
    var visualFrame = 0;
    var locked = {};

    function tick(event) {
        var saved = mappet.get(key);
        if (!saved) return;

        var data = JSON.parse(String(saved));
        if (data.token !== token) return;

        var owner = event.getServer().getPlayer(ownerName);
        if (!owner || String(owner.getUniqueId()) !== ownerId) {
            mappet.set(key, "");
            return;
        }

        try {
            if (Number(owner.getDimension()) === data.a.dim) {
                var world = owner.getWorld();

                if (portalReady(world, data.a) && portalReady(world, data.b)) {
                    drawPortalRing(world, data.a, "portal", phase);
                    drawPortalRing(world, data.b, "flame", -phase);
                    if (visualFrame++ % 4 === 0) {
    drawPortalSurface(world, data.a, 0xffbd84ff | 0);
    drawPortalSurface(world, data.b, 0xffffa45c | 0);
}

                    var inside = {};
                    var everyone = portalEveryone(owner);
                    transferPortal(world, data.a, data.b, ownerId, everyone, locked, inside);
                    transferPortal(world, data.b, data.a, ownerId, everyone, locked, inside);

                    for (var id in locked) {
                        if (!inside[id]) delete locked[id];
                    }

                    phase = (phase + 0.22) % (Math.PI * 2);
                }
            }

            event.scheduleScript(PORTAL_TICK, tick);
        } catch (error) {
            data.a = null;
            data.b = null;
            data.token = "";
```
