# MercanElArosWorldFade.js — getWorldServer() (satır 200)

[← MercanElArosWorldFade.js](index.md) · [← Master](../../wiki.md)

```javascript
function getWorldServer(player)
{
    var mcPlayer = getMinecraftPlayer(player);

    try
    {
        return fieldAny(mcPlayer, ["world", "field_70170_p"]);
    }
    catch (e)
    {}

    return callAny(mcPlayer, ["getEntityWorld", "func_130014_f_"], []);
}
```
