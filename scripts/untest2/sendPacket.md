# untest2.js — sendPacket() (satır 23)

[← untest2.js](index.md) · [← Master](../../wiki.md)

```javascript
function sendPacket(player, buffer)
{
    var channel = getChannel();

    channel.attr(FMLOutboundHandler.FML_MESSAGETARGET).set(OutboundTarget.PLAYER);
    channel.attr(FMLOutboundHandler.FML_MESSAGETARGETARGS).set(getMinecraftPlayer(player));

    channel.writeAndFlush(new FMLProxyPacket(buffer, FOG_CHANNEL));
}
```
