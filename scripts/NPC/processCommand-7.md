# NPC.js — processCommand() (satır 88)

[← NPC.js](index.md) · [← Master](../../wiki.md)

Parça 7/7 · [önceki](processCommand-6.md)

```javascript
            var s = soldiers.get(i);
            if (s && !isOmni(s)) {
                var mem = getMem(s.getUniqueId());
                if (mem.bekle) continue;
                
                s.follow("");
                s.clearEntityPatrols();
                s.setTarget(targetEnt); 
            }
        }

        player.send("§c§l[NANO] §r§cHedef alindi! Askerler saldiriyor!");
        return;
    }

    if (msg === "git")
    {
        disableKoruIfActive(c, player);
        mappet.set("nano_bring_active", false);

        var soldiers = getSoldiers(c);
        var count = 0;
        for (var i = 0; i < soldiers.size(); i++) {
            var s = soldiers.get(i);
            if (s && !isOmni(s)) { s.remove(); count++; } 
        }
        player.send("§a§l[NANO] §r§a" + count + " asker yok edildi!");
        return;
    }
}
```
