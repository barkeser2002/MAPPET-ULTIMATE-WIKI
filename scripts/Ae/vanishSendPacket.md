# Ae.js — vanishSendPacket() (satır 492)

[← Ae.js](index.md) · [← Master](../../wiki.md)

```javascript
function vanishSendPacket(player, packet)
{
    try
    {
        var mcPlayer = vanishMcPlayer(player);
        var connection = vanishFieldAny(mcPlayer, ["connection", "field_71135_a"]);
        try { connection.sendPacket(packet); return; } catch (e1) {}
        vanishCallAny(connection, ["sendPacket", "func_147359_a"], [packet]);
    }
    catch (e2) {}
}
```
