# NPC.js — processCommand() (satır 88)

[← NPC.js](index.md) · [← Master](../../wiki.md)

Parça 2/7 · [önceki](processCommand.md) · [sonraki](processCommand-3.md)

```javascript
            }
        }
    }

    if (msg === "iyileş")
    {
        var soldiers = getSoldiers(c);
        if (soldiers.size() === 0) { player.send("§c§l[NANO] §r§cAsker yok!"); return; }
        
        for (var i = 0; i < soldiers.size(); i++) {
            var s = soldiers.get(i);
            if (s && !isOmni(s)) {
                var maxHp = s.getMaxHp();
                s.setHp(maxHp);
            }
        }
        
        var pp = player.getPosition();
        c.getWorld().playSound("minecraft:entity.player.levelup", pp.x, pp.y, pp.z, 1.0, 1.0);
        player.send("§a§l[NANO] §r§aTum askerler tamamen iyilestirildi!");
        return;
    }

    if (msg === "ai")
    {
        spawnSoldiers(c, player);
        player.send("§a§l[NANO] §r§a" + SOLDIER_COUNT + " asker hazir!");
        return;
    }

    if (msg === "koru")
    {
        var soldiers = getSoldiers(c);
        if (soldiers.size() === 0) { player.send("§c§l[NANO] §r§cAsker yok!"); return; }

        var wasKoru = mappet.get("nano_koru_active");
        if (!wasKoru) {
            mappet.set("nano_koru_active", true);
            mappet.set("nano_koru_shield_active", false);
            mappet.set("nano_koru_commander", player.getName());
        }

        var wasBring = mappet.get("nano_bring_active");
        mappet.set("nano_bring_active", false);
        
        for (var i = 0; i < soldiers.size(); i++) {
            var s = soldiers.get(i);
            if (s && !isOmni(s)) {
                var mem = getMem(s.getUniqueId());
                if (mem.bekle) continue;
                
                s.follow("");
                s.setTarget(null);
```
