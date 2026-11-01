# 3NPC.js — processCommand() (satır 76)

[← 3NPC.js](index.md) · [← Master](../../wiki.md)

Parça 6/7 · [önceki](processCommand-5.md) · [sonraki](processCommand-7.md)

```javascript
        if (msg === "gel") player.send("§a§l[Entity] §r§aAskerler yaniniza isinlandi ve sira oldu!");
        else player.send("§a§l[Entity] §r§aAskerler durdu ve sira oldu!");
        
        var world = c.getWorld();
        var pp = player.getPosition();
        world.playSound("minecraft:entity.endermen.teleport", pp.x, pp.y, pp.z, 1.0, 1.0);
        return;
    }

    if (startsWith(msg, "saldır"))
    {
        disableKoruIfActive(c, player);

        var targetId = msg.substring(6).trim(); 
        if (!targetId) {
            targetId = mappet.get("nano_menu_target_" + player.getName());
            if (!targetId) {
                var ray = player.rayTrace(64);
                if (ray && ray.isEntity()) {
                    var ent = ray.getEntity();
                    targetId = ent.isPlayer() ? ent.getName() : ent.getUniqueId();
                }
            }
        }

        if (!targetId) { player.send("§c§l[Entity] §r§cHedef bulunamadi!"); return; }

        var soldiers = getSoldiers(c);
        if (soldiers.size() === 0) { player.send("§c§l[Entity] §r§cAsker yok!"); return; }

        var targetEnt = c.getServer().getPlayer(targetId);
        if (!targetEnt) targetEnt = c.getWorld().getEntity(targetId);
        if (!targetEnt) { player.send("§c§l[Entity] §r§cHedef entity dunyada bulunamadi!"); return; }

        for (var i = 0; i < soldiers.size(); i++) {
            var s = soldiers.get(i);
            if (s && !isOmni(s)) {
                var mem = getMem(s.getUniqueId());
                if (mem.bekle) continue;
                s.follow("");
                s.clearEntityPatrols();
```
