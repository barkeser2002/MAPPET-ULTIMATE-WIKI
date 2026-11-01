# NPC.js — processCommand() (satır 88)

[← NPC.js](index.md) · [← Master](../../wiki.md)

Parça 4/7 · [önceki](processCommand-3.md) · [sonraki](processCommand-5.md)

```javascript
                return;
            }
        }

        var tp = targetPlayer.getPosition();
        var angle = Math.random() * Math.PI * 2;
        var startX = tp.x + 20 * Math.cos(angle);
        var startZ = tp.z + 20 * Math.sin(angle);
        var startY = findGroundY(c.getWorld(), startX, tp.y, startZ);

        soldier.setPosition(startX, startY, startZ);

        mappet.set("nano_bring_active", true);
        mappet.set("nano_bring_target", targetName);
        mappet.set("nano_bring_soldier", soldier.getUniqueId());
        
        soldier.clearEntityPatrols();
        soldier.setTarget(null);
        soldier.follow("");

        var mem = getMem(soldier.getUniqueId());
        mem.tx = tp.x;
        mem.tz = tp.z;
        soldier.addEntityPatrol(tp.x, tp.y, tp.z, 1.2, false, "");

        startLoop(c);
        
        player.send("§e§l[NANO] §r§eBir asker §6" + targetName + " §eadli oyuncuya yonlendirildi!");
        return;
    }

    if (msg === "takip")
    {
        disableKoruIfActive(c, player);

        var targetSoldierUUID = null;
        var menuTarget = mappet.get("nano_menu_target_" + player.getName());
        if (menuTarget) {
            var ent = c.getServer().getPlayer(menuTarget);
            if (!ent) ent = c.getWorld().getEntity(menuTarget);
            if (ent && ent.getName() === SOLDIER_NAME) targetSoldierUUID = ent.getUniqueId();
        }
        
        if (!targetSoldierUUID) {
            var ray = player.rayTrace(64);
            if (ray && ray.isEntity()) {
                var rent = ray.getEntity();
                if (rent.getName() === SOLDIER_NAME) targetSoldierUUID = rent.getUniqueId();
```
