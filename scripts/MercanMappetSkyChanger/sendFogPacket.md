# MercanMappetSkyChanger.js — sendFogPacket() (satır 90)

[← MercanMappetSkyChanger.js](index.md) · [← Master](../../wiki.md)

```javascript
function sendFogPacket(player, r, g, b, active)
{
    var buffer = new PacketBuffer(Unpooled.buffer());

    buffer.writeByte(0);
    buffer.writeFloat(Number(r));
    buffer.writeFloat(Number(g));
    buffer.writeFloat(Number(b));
    buffer.writeBoolean(Boolean(active));

    sendBufferTo(player.getMinecraftPlayer(), buffer);
}
```
