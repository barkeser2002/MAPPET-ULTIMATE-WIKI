# NPC.js — processCommand() (satır 88)

[← NPC.js](index.md) · [← Master](../../wiki.md)

Parça 1/7 · [sonraki](processCommand-2.md)

```javascript
function processCommand(c, player, msg)
{
    if (msg === "menu")
    {
        // Alternatif olarak Eclipse menusunu direk acar
        c.executeCommand("mp script exec " + player.getName() + " eclipse.js");
        return;
    }

    if (msg === "bekle")
    {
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
            }
        }
        
        if (!targetSoldierUUID) {
            player.send("§c§l[NANO] §r§cKimseye bakmiyorsunuz! Bir askere bakarak 'bekle' deyin.");
            return;
        }

        var soldiers = getSoldiers(c);
        for (var i = 0; i < soldiers.size(); i++) {
            var s = soldiers.get(i);
            if (s && s.getUniqueId() === targetSoldierUUID) {
                var mem = getMem(s.getUniqueId());
                mem.bekle = true;
                s.follow("");
                s.setTarget(null);
                s.clearEntityPatrols();
                s.setMotion(0,0,0);
                player.send("§a§l[NANO] §r§aBaktiginiz asker §ebekleme§a moduna gecti! Ona bakip 'takip' diyene kadar kımıldamayacak.");
                return;
```
