# EzoicMask2.js — getEntityId() (satır 58)

[← EzoicMask2.js](index.md) · [← Master](../../wiki.md)

```javascript
function getEntityId(player)
{
    return Number(callAny(getMcPlayer(player), ["getEntityId", "func_145782_y"], []));
}
```
