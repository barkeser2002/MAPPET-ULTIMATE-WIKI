# zumrutpazariv2amasyali.js — onlinePlayer() (satır 254)

[← zumrutpazariv2amasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function onlinePlayer(c, uuid, name)
{
    var pl = c.getServer().getPlayer(name);

    return (pl && String(pl.getUniqueId()) === String(uuid)) ? pl : null;
}
```
