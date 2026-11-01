# MercanMappetSkyChanger.js — sendSkyPacket() (satır 103)

[← MercanMappetSkyChanger.js](index.md) · [← Master](../../wiki.md)

```javascript
function sendSkyPacket(player, url)
{
    var buffer = new PacketBuffer(Unpooled.buffer());
    var bytes = new StringClass(String(url == null ? "" : url)).getBytes(StandardCharsets.UTF_8);

    buffer.writeByte(2);
    buffer.writeInt(bytes.length);
    buffer.writeBytes(bytes);

    sendBufferTo(player.getMinecraftPlayer(), buffer);
}
```
