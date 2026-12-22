# KezarAda.js — runCommand() (satır 770)

[← KezarAda.js](index.md) · [← Master](../../wiki.md)

```javascript
function runCommand(c, command)
{
    try { if (c.executeCommand) { c.executeCommand(command); return true; } } catch (e1) {}
    try { if (c.getServer && c.getServer().executeCommand) { c.getServer().executeCommand(command); return true; } } catch (e2) {}
    try { if (c.getWorld && c.getWorld().executeCommand) { c.getWorld().executeCommand(command); return true; } } catch (e3) {}
    return false;
}
```
