# EzoicMask2.js — getWorldServer() (satır 71)

[← EzoicMask2.js](index.md) · [← Master](../../wiki.md)

```javascript
function getWorldServer(player)
{
    var mcPlayer = getMcPlayer(player);
    try { return fieldAny(mcPlayer, ["world", "field_70170_p"]); } catch(e) {}
    return callAny(mcPlayer, ["getEntityWorld", "func_130014_f_"], []);
}
```
