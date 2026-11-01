# Darklord.js — dbWorldServer() (satır 3191)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function dbWorldServer(player)
{
    var mcPlayer = mcPlayerOf(player);
    try { return dbFieldAny(mcPlayer, ["world", "field_70170_p"]); } catch (e1) {}
    try { return dbCallAny(mcPlayer, ["getEntityWorld", "func_130014_f_"], []); } catch (e2) {}
    return null;
}
```
