# untest2.js — sendFog() (satır 33)

[← untest2.js](index.md) · [← Master](../../wiki.md)

```javascript
function sendFog(player, active)
{
    var buffer = new PacketBuffer(Unpooled.buffer());

    buffer.writeByte(0);
    buffer.writeFloat(0);
    buffer.writeFloat(0);
    buffer.writeFloat(0);
    buffer.writeBoolean(Boolean(active));

    sendPacket(player, buffer);
}
```
