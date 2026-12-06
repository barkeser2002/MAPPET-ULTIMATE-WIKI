# npcherobrinewhitegoku.js — spawnSquad() (satır 399)

[← npcherobrinewhitegoku.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](spawnSquad-2.md)

```javascript
function spawnSquad(c, p, data) {
    var world = p.getWorld();
    var origin = position(p);
    var yaw = Number(p.getYaw()) * Math.PI / 180;
    var positions = [];
    var used = {};
    var count = 0;

    for (var i = 0; i < 4; i++) {
        var desired = formation(origin, yaw, i, true);
        var candidates = [desired,
            {x: desired.x + 1.2, y: desired.y, z: desired.z},
            {x: desired.x - 1.2, y: desired.y, z: desired.z},
            {x: desired.x, y: desired.y, z: desired.z + 1.2}];

        for (var j = 0; j < candidates.length; j++) {
            var spawn = ground(world, candidates[j], 2);
            if (!spawn) continue;
            var key = spawn.x + ":" + spawn.z;
            if (used[key] || gap(origin, spawn) < 1) continue;
            used[key] = true;
            positions.push(spawn);
            count++;
            break;
        }
    }

    if (count !== 4) {
        p.send("§eDört asker için arkanda düz ve boş yer bırak.");
        return;
    }

    var created = [];
    try {
        for (var n = 0; n < positions.length; n++) {
            var point = positions[n];
            var npc = world.spawnNpc(CFG.sablon, point.x, point.y, point.z);
            if (!npc) throw new Error("NPC şablonu bulunamadı: " + CFG.sablon);
            created.push(npc);
            npc.setName(NAMES[n]);
            npc.setAIEnabled(true);
            npc.setWander(false);
            npc.setLookAtPlayer(false);
            npc.setLookAround(false);
            npc.canPickUpLoot(false);
            npc.setPathDistance(CFG.takipMesafesi);
            npc.setKillable(true);
            npc.setInvincible(false);
            npc.setMaxHp(squadStat(data, "hp"));
            npc.setHp(squadStat(data, "hp"));
```
