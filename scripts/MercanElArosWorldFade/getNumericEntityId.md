# MercanElArosWorldFade.js — getNumericEntityId() (satır 113)

[← MercanElArosWorldFade.js](index.md) · [← Master](../../wiki.md)

```javascript
function getNumericEntityId(player)
{
    return Number(callAny(getMinecraftPlayer(player), ["getEntityId", "func_145782_y"], []));
}
```
