# NPC.js — processCommand() (satır 88)

[← NPC.js](index.md) · [← Master](../../wiki.md)

Parça 3/7 · [önceki](processCommand-2.md) · [sonraki](processCommand-4.md)

```javascript
                s.clearEntityPatrols();
            }
        }
        
        startLoop(c);
        
        player.send("§a§l[NANO] §r§aAskerler savunma pozisyonuna geciyor! Çember tamamlaninca kalkan acilacak.");
        return;
    }

    if (startsWith(msg, "getir"))
    {
        disableKoruIfActive(c, player);

        var targetName = msg.substring(5).trim();
        if (targetName === "") {
            player.send("§c§l[NANO] §r§cKullanim: getir <oyuncuadi>");
            return;
        }

        var targetPlayer = c.getServer().getPlayer(targetName);
        if (!targetPlayer) {
            player.send("§c§l[NANO] §r§cOyuncu bulunamadi: " + targetName);
            return;
        }

        var soldiers = getSoldiers(c);
        if (soldiers.size() === 0) { player.send("§c§l[NANO] §r§cAsker yok! Once 'ai' kullanin."); return; }

        var soldier = null;
        for (var i = 0; i < soldiers.size(); i++) {
            var s = soldiers.get(i);
            if (s && !isOmni(s) && (!s.getTarget() || s.getTarget() == null)) { 
                var mem = getMem(s.getUniqueId());
                if (!mem.bekle) {
                    soldier = s;
                    break;
                }
            }
        }
        if (!soldier) {
            for (var i = 0; i < soldiers.size(); i++) {
                var s = soldiers.get(i);
                if (s && !isOmni(s)) { 
                    var mem = getMem(s.getUniqueId());
                    if (!mem.bekle) { soldier = s; break; }
                }
            }
            if (!soldier) {
                player.send("§c§l[NANO] §r§cTum askerler beklemede veya mesgul!");
```
