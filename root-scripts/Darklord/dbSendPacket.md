# Darklord.js — dbSendPacket() (satır 3179)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function dbSendPacket(player, packet)
{
    try
    {
        var mcPlayer = mcPlayerOf(player);
        var connection = dbFieldAny(mcPlayer, ["connection", "field_71135_a"]);
        try { connection.sendPacket(packet); return; } catch (e1) {}
        dbCallAny(connection, ["sendPacket", "func_147359_a"], [packet]);
    }
    catch (e2) {}
}
```
