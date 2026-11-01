# FarawayDusmanUI.js — handler() (satır 36)

[← FarawayDusmanUI.js](index.md) · [← Master](../../wiki.md)

```javascript
function handler(c)
{
    var player = c.getSubject();

    if (player == null || !player.isPlayer())
    {
        return;
    }

    var ui = player.getUIContext();

    if (ui == null || ui.getLast() !== "add")
    {
        return;
    }

    var name = ui.getData().getString("target").trim();

    if (name === "")
    {
        player.send("Bir oyuncu adi yaz.");
        return;
    }

    var target = c.getServer().getPlayer(name);

    if (target == null)
    {
        player.send("Oyuncu online degil: " + name);
        return;
    }

    target.getStates().setString("FarawayDusman", "true");

    player.send(target.getName() + " artik FarawayDusman.");

    player.closeUI();
}
```
