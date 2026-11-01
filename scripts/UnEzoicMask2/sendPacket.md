# UnEzoicMask2.js — sendPacket() (satır 54)

[← UnEzoicMask2.js](index.md) · [← Master](../../wiki.md)

```javascript
function sendPacket(player, packet)
{
    var mcPlayer = getMcPlayer(player);
    var connection = fieldAny(mcPlayer, ["connection", "field_71135_a"]);
    try { connection.sendPacket(packet); return; } catch(e) {}
    callAny(connection, ["sendPacket", "func_147359_a"], [packet]);
}
```
