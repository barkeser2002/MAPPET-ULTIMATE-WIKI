# NPC.js — processCommand() (satır 88)

[← NPC.js](index.md) · [← Master](../../wiki.md)

Parça 5/7 · [önceki](processCommand-4.md) · [sonraki](processCommand-6.md)

```javascript
            }
        }
        
        var soldiers = getSoldiers(c);
        if (soldiers.size() === 0) { player.send("§c§l[NANO] §r§cAktif asker yok!"); return; }

        for (var i = 0; i < soldiers.size(); i++) {
            var s = soldiers.get(i);
            if (!s || isOmni(s)) continue;
            
            var mem = getMem(s.getUniqueId());
            
            if (targetSoldierUUID) {
                if (s.getUniqueId() === targetSoldierUUID) {
                    mem.bekle = false; 
                    s.setTarget(null);
                    s.clearEntityPatrols();
                    s.follow(player.getName()); 
                }
            } else {
                if (!mem.bekle) { 
                    s.setTarget(null);
                    s.clearEntityPatrols();
                    s.follow(player.getName()); 
                }
            }
        }
        
        if (targetSoldierUUID) player.send("§a§l[NANO] §r§aSadece sectiginiz asker sizi takip ediyor!");
        else player.send("§a§l[NANO] §r§aBeklemede olmayan tum askerler sizi takip ediyor!");
        return;
    }

    if (msg === "dur" || msg === "gel")
    {
        disableKoruIfActive(c, player);
        
        mappet.set("nano_bring_active", false);
        mappet.set("nano_bring_soldier", null);

        var soldiers = getSoldiers(c);
        if (soldiers.size() === 0) { player.send("§c§l[NANO] §r§cAsker yok!"); return; }

        for (var i = 0; i < soldiers.size(); i++) {
            var s = soldiers.get(i);
            if (s && !isOmni(s)) {
                var mem = getMem(s.getUniqueId());
                if (mem.bekle) continue;
```
