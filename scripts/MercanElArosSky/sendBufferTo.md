# MercanElArosSky.js — sendBufferTo() (satır 22)

[← MercanElArosSky.js](index.md) · [← Master](../../wiki.md)

```javascript
function sendBufferTo(mcPlayer, buffer)
{
    var channel = getServerChannel();

    if (channel == null)
    {
        throw "Forge kanali bulunamadi: " + CHANNEL_NAME + ". athv1-hotfix client ve server tarafinda yuklu olmali.";
    }

    channel.attr(FMLOutboundHandler.FML_MESSAGETARGET).set(OutboundTarget.PLAYER);
    channel.attr(FMLOutboundHandler.FML_MESSAGETARGETARGS).set(mcPlayer);
    channel.writeAndFlush(new FMLProxyPacket(buffer, CHANNEL_NAME));
}
```
