# mask.js — onlinePlayerName() (satır 1131)

[← mask.js](index.md) · [← Master](../../wiki.md)

```javascript
function onlinePlayerName(c, name)
{
    return !!c.getServer().getPlayer(String(name));
}
```
