# Darklord.js — allPlayers() (satır 3312)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function allPlayers(c)
{
    try { return c.getServer().getAllPlayers(); } catch (e1) {}
    try { return c.getServer().getPlayers(); } catch (e2) {}
    try { return c.getWorld().getPlayers(); } catch (e3) {}
    return [];
}
```
