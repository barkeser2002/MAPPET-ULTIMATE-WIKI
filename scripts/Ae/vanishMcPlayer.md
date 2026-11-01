# Ae.js — vanishMcPlayer() (satır 478)

[← Ae.js](index.md) · [← Master](../../wiki.md)

```javascript
function vanishMcPlayer(player)
{
    try { return player.getMinecraftPlayer(); } catch (e1) {}
    try { return player.getMinecraftEntity(); } catch (e2) {}
    return null;
}
```
