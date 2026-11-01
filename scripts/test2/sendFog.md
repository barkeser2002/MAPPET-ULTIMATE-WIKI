# test2.js — sendFog() (satır 40)

[← test2.js](index.md) · [← Master](../../wiki.md)

```javascript
function sendFog(player, active)
{
    var buffer = new PacketBuffer(Unpooled.buffer());

    buffer.writeByte(0);
    buffer.writeFloat(FOG_R);
    buffer.writeFloat(FOG_G);
    buffer.writeFloat(FOG_B);
    buffer.writeBoolean(Boolean(active));

    sendPacket(player, buffer);
}
```
