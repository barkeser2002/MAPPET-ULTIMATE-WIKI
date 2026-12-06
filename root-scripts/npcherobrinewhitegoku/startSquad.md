# npcherobrinewhitegoku.js — startSquad() (satır 612)

[← npcherobrinewhitegoku.js](index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](startSquad-2.md)

```javascript
function startSquad(c, p, data) {
    var key = sessionKey(p);
    if (!data.units.length || mappet.get(key)) return;

    var name = String(p.getName());
    var id = String(p.getUniqueId());
    var lastUnits = [];
    var frame = 0;
    var recentHits = {};
    mappet.set(key, true);

    function tick(event) {
        var server = event.getServer();
        var owner = server.getPlayer(name);

        if (!owner || String(owner.getUniqueId()) !== id) {
            mappet.set(key, false);
            for (var l = 0; l < lastUnits.length; l++) {
                var last = server.getEntity(lastUnits[l]);
                if (last) stopPath(last);
            }
            return;
        }

        try {
            var squad = readSquad(owner);
            var original = JSON.stringify(squad);
            var world = server.getWorld(squad.dim);

            if (!squad.units.length) {
                mappet.set(key, false);
                return;
            }

            frame++;
            if (!world) {
                event.scheduleScript(CFG.tik, tick);
                return;
            }

            lastUnits = [];
            var at = position(owner);
            var yaw = Number(owner.getYaw()) * Math.PI / 180;
            var now = Number(world.getTotalTime());
            Object.keys(recentHits).forEach(function (id) {
                if (recentHits[id] <= now) delete recentHits[id];
            });
            var sameWorld = Number(owner.getDimension()) === squad.dim && owner.getHp() > 0;
            var target = squad.mode === "attack" ? server.getEntity(squad.target) : null;

            if (squad.mode === "attack" && (!(squad.playerTarget ? validCombatPlayer(owner, target) : hostile(target, squad, true)) ||
```
