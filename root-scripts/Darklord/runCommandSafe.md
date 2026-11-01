# Darklord.js — runCommandSafe() (satır 2997)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function runCommandSafe(c, cmd)
{
    try { c.executeCommand(cmd); return true; } catch (e1) {}
    try { c.getServer().executeCommand(cmd); return true; } catch (e2) {}
    return false;
}
```
