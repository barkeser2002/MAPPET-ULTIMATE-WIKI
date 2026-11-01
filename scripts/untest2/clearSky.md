# untest2.js — clearSky() (satır 46)

[← untest2.js](index.md) · [← Master](../../wiki.md)

```javascript
function clearSky(player)
{
    var buffer = new PacketBuffer(Unpooled.buffer());

    var bytes = new StringClass("").getBytes(StandardCharsets.UTF_8);

    buffer.writeByte(2);
    buffer.writeInt(bytes.length);
    buffer.writeBytes(bytes);

    sendPacket(player, buffer);
}
```
