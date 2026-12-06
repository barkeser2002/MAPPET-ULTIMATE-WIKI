# npcherobrinewhitegoku.js — aimOrder() (satır 231)

[← npcherobrinewhitegoku.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](aimOrder-2.md)

```javascript
function aimOrder(c, p, data, order) {
    if (!readyCommander(p, data)) {
        p.sendActionBar("§eÖnce aynı boyutta bir birlik çağır.");
        return;
    }

    if (order !== "move" && order !== "patrol") {
        var trace = p.rayTrace(CFG.hedefMesafesi);
        var target = trace && trace.isEntity() ? trace.getEntity() : null;

        if (!target) target = aimedPlayer(p, CFG.hedefMesafesi);
        if (target && target.isPlayer() && eligible(p, target)) {
            playerAttack(c, p, target);
            return;
        }

        if (hostile(target, data, true) && visible(p.getWorld(), p, target)) {
            setOrder(p, data, "attack", position(p), String(target.getUniqueId()));
            startSquad(c, p, data);
            p.sendActionBar("§cHedef: §f" + target.getName());
            return;
        }

        if (order === "attack") {
            p.sendActionBar("§eGörüşündeki bir düşmana veya oyuncuya nişan al.");
            return;
        }
    }

    var block = p.rayTraceBlock(CFG.hedefMesafesi);
    if (!block || !block.isBlock()) {
        p.sendActionBar("§eYürüme emri için zemine bak.");
        return;
    }

    var hit = block.getBlock();
    var goal = ground(p.getWorld(), {x: hit.x + 0.5, y: hit.y + 1, z: hit.z + 0.5}, 1);
    if (!goal) {
        p.sendActionBar("§eO noktada yürünebilir zemin yok.");
        return;
    }

    if (order === "patrol") {
        var start = ground(p.getWorld(), position(p), 2);
        if (!start || gap(start, goal) < 16) {
            p.sendActionBar("§eDevriye için iki yürünebilir nokta arasında en az 4 blok bırak.");
            return;
        }
        data.route = [start, goal];
        data.routeIndex = 1;
        setOrder(p, data, "patrol", goal, "");
```
