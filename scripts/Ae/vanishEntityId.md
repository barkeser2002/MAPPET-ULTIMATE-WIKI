# Ae.js — vanishEntityId() (satır 485)

[← Ae.js](index.md) · [← Master](../../wiki.md)

```javascript
function vanishEntityId(player)
{
    try { return Number(vanishCallAny(vanishMcPlayer(player), ["getEntityId", "func_145782_y"], [])); } catch (e1) {}
    try { return Number(player.getEntityId()); } catch (e2) {}
    return -1;
}
```
