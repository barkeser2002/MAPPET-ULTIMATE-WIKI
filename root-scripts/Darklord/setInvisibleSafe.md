# Darklord.js — setInvisibleSafe() (satır 2980)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function setInvisibleSafe(player, value)
{
    try { player.setInvisible(Boolean(value)); } catch (e) {}
}
```
