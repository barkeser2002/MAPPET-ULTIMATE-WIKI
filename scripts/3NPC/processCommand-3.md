# 3NPC.js — processCommand() (satır 76)

[← 3NPC.js](index.md) · [← Master](../../wiki.md)

Parça 3/7 · [önceki](processCommand-2.md) · [sonraki](processCommand-4.md)

```javascript
        player.send("§a§l[Entity] §r§aAskerler savunma pozisyonuna geciyor!");
        return;
    }

    if (startsWith(msg, "getir"))
    {
        disableKoruIfActive(c, player);

        var targetName = msg.substring(5).trim();
        if (targetName === "") { player.send("§c§l[Entity] §r§cKullanim: getir <oyuncuadi>"); return; }

        var targetPlayer = c.getServer().getPlayer(targetName);
        if (!targetPlayer) { player.send("§c§l[Entity] §r§cOyuncu bulunamadi: " + targetName); return; }

        var soldiers = getSoldiers(c);
        if (soldiers.size() === 0) { player.send("§c§l[Entity] §r§cAsker yok! Once 'ai' kullanin."); return; }

        var soldier = null;
        for (var i = 0; i < soldiers.size(); i++) {
            var s = soldiers.get(i);
            if (s && !isOmni(s) && (!s.getTarget() || s.getTarget() == null)) { 
                var mem = getMem(s.getUniqueId());
                if (!mem.bekle) { soldier = s; break; }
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
            if (!soldier) { player.send("§c§l[Entity] §r§cTum askerler beklemede veya mesgul!"); return; }
        }

        var tp = targetPlayer.getPosition();
        var angle = Math.random() * Math.PI * 2;
        var startX = tp.x + 20 * Math.cos(angle);
        var startZ = tp.z + 20 * Math.sin(angle);
```
