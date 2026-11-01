# Darklord.js — dbEntityId() (satır 3172)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function dbEntityId(player)
{
    try { return Number(dbCallAny(mcPlayerOf(player), ["getEntityId", "func_145782_y"], [])); } catch (e1) {}
    try { return Number(player.getEntityId()); } catch (e2) {}
    return -1;
}
```
