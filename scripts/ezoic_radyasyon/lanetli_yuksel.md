# ezoic_radyasyon.js — lanetli_yuksel() (satır 144)

[← ezoic_radyasyon.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](lanetli_yuksel-2.md)

```javascript
function lanetli_yuksel(c) {
    var player = c.getSubject();
    if (!checkPermission(player)) return;
    
    var ray = player.rayTrace(15);
    if (ray.isEntity()) {
        var ent = ray.getEntity();
        if (!ent.isPlayer()) {
            ent.getStates().setNumber("LanetliObje", 1);
            var data = ent.getFullData();
            data.setByte("NoGravity", 1);
            ent.setFullData(data);
            ent.setMotion(0, 0.15, 0);
            c.getWorld().spawnParticles("witchMagic", false, ent.getPosition().x, ent.getPosition().y, ent.getPosition().z, 20, 0.5, 0.5, 0.5, 0.1);
            player.send("§aVarlık lanetlendi ve yükseliyor!");
        } else {
            player.send("§cOyuncuları lanetleyemezsin!");
        }
    } else if (ray.isBlock()) {
        var bPos = ray.getBlock();
        var state = c.getWorld().getBlockState(bPos.x, bPos.y, bPos.z);
        if (state.getBlockId() !== "minecraft:air") {
            c.getWorld().setBlock(mappet.createBlockState("minecraft:air", 0), bPos.x, bPos.y, bPos.z);
            var npc = c.getWorld().spawnNpc("default", bPos.x + 0.5, bPos.y, bPos.z + 0.5);
            if (npc) {
                var morph = mappet.createMorph('{Name:"blockbuster.block",Block:"' + state.getBlockId() + '"}');
                npc.setMorph(morph);
                npc.getStates().setNumber("LanetliObje", 1);
                var data = npc.getFullData();
                data.setByte("NoGravity", 1);
                npc.setFullData(data);
                npc.setMotion(0, 0.15, 0);
```
