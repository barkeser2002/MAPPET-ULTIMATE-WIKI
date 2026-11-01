# Darklord.js — setServerVanish() (satır 2985)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function setServerVanish(c, player, value)
{
    if (!c || !player) return;

    var cmd = TOZ_VANISH_COMMAND
        .replace("{player}", player.getName())
        .replace("{state}", value ? "on" : "off");

    try { c.executeCommand(cmd); return; } catch (e1) {}
    try { c.getServer().executeCommand(cmd); } catch (e2) {}
}
```
