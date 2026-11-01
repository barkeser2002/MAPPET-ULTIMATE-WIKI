# test2.js — sendSky() (satır 53)

[← test2.js](index.md) · [← Master](../../wiki.md)

```javascript
function sendSky(player, url)
{
    var buffer = new PacketBuffer(Unpooled.buffer());

    var bytes = new StringClass(String(url)).getBytes(StandardCharsets.UTF_8);

    buffer.writeByte(2);
    buffer.writeInt(bytes.length);
    buffer.writeBytes(bytes);

    sendPacket(player, buffer);
}
```
