# deneme.js — handler() (satır 38)

[← deneme.js](index.md) · [← Master](../../wiki.md)

```javascript
function handler(c)
{
    var player = c.getSubject();
    var ctx = player.getUIContext();
    var last = String(ctx.getLast());

    if (last === "can")
    {
        player.setHp(player.getMaxHp());
        player.send("§aCanın dolduruldu!");
    }
    else if (last === "gunduz")
    {
        c.getServer().executeCommand("time set day");
        player.send("§eGündüz yapıldı!");
    }
    else if (last === "elmas")
    {
        player.giveItem(mappet.createItem("minecraft:diamond", 1), true, true);
        player.send("§b1 elmas verildi!");
    }
    else if (last === "gonder")
    {
        var m = String(ctx.getData().getString("mesaj")).trim();

        if (m.length > 0) player.send("§7[Menü] §f" + m);
        else player.send("§cMesaj boş!");
    }
    else if (last === "kapat")
    {
        player.closeUI();
    }
}
```
