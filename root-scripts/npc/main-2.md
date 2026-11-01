# npc.js — main() (satır 39)

[← npc.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](main.md)

```javascript
    // Sil! -> tüm muhafızları kaldır
    if (msg === "Sil!")
    {
        c.cancel();
        mappet.set("hector_follow_active", false);
        var removed = removeGuards(c);
        player.send(removed + " muhafız silindi.");
        return;
    }

    // saldır !oyuncuadi  (Türkçe karakterli isim desteklenir)
    if (startsWith(msg, "saldır") || startsWith(msg, "Saldır"))
    {
        c.cancel();
        var name = msg.substring(6).trim();              // "saldır" sonrası
        if (name.charAt(0) === "!") name = name.substring(1).trim();

        if (!name)
        {
            player.send("Kullanım: saldır !oyuncuadi");
            return;
        }

        mappet.set("hector_attack_target", name);
        mappet.set("hector_mode", "attack");
        mappet.set("hector_follow_active", true);
        startLoop(c);
        player.send(name + " hedef alındı! Muhafızlar saldırıyor.");
        return;
    }

    if (msg === "Patla!")
    {
        c.cancel();

        if (mappet.get("hector_exploding"))
        {
            player.send("Geri sayım zaten başladı!");
            return;
        }

        var count = startExplodeCountdown(c);

        if (count > 0)
        {
            mappet.set("hector_exploding", true);
            player.send(count + " muhafız 5 saniye içinde patlayacak!");
        }
        else
        {
            player.send("Patlatılacak muhafız yok.");
        }

        return;
    }

    if (msg === "Yardım!")
    {
        c.cancel();
        player.send("Komutlar: Asker! | Ordu! | Takip! | Dur! | Dağıl!(gez) | Patla! | Sil! | saldır !oyuncuadi");
        return;
    }
}
```
