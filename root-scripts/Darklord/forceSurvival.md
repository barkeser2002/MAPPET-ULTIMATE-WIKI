# Darklord.js — forceSurvival() (satır 2592)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function forceSurvival(c, player)
{
    if (!player || !player.getName) return;
    if (!isSpectatorSafe(player)) return;
    runCommandSafe(c, "/gamemode 0 " + player.getName());
}
```
