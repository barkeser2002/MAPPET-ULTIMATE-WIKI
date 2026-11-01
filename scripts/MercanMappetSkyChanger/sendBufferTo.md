# MercanMappetSkyChanger.js — sendBufferTo() (satır 76)

[← MercanMappetSkyChanger.js](index.md) · [← Master](../../wiki.md)

```javascript
function sendBufferTo(mcPlayer, buffer)
{
    var channel = getServerChannel();

    if (channel == null)
    {
        throw "hata" + CHANNEL_NAME + "hata";
    }

    channel.attr(FMLOutboundHandler.FML_MESSAGETARGET).set(OutboundTarget.PLAYER);
    channel.attr(FMLOutboundHandler.FML_MESSAGETARGETARGS).set(mcPlayer);
    channel.writeAndFlush(new FMLProxyPacket(buffer, CHANNEL_NAME));
}
```
