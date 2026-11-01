# Ae.js — vanishWorldServer() (satır 504)

[← Ae.js](index.md) · [← Master](../../wiki.md)

```javascript
function vanishWorldServer(player)
{
    var mcPlayer = vanishMcPlayer(player);
    try { return vanishFieldAny(mcPlayer, ["world", "field_70170_p"]); } catch (e1) {}
    try { return vanishCallAny(mcPlayer, ["getEntityWorld", "func_130014_f_"], []); } catch (e2) {}
    return null;
}
```
