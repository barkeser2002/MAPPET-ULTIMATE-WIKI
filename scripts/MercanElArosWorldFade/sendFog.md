# MercanElArosWorldFade.js — sendFog() (satır 139)

[← MercanElArosWorldFade.js](index.md) · [← Master](../../wiki.md)

```javascript
function sendFog(player, active)
{
    var channel = getFogChannel();

    if (channel == null)
    {
        return false;
    }

    var buffer = new PacketBuffer(Unpooled.buffer());

    buffer.writeByte(0);
    buffer.writeFloat(FOG_R);
    buffer.writeFloat(FOG_G);
    buffer.writeFloat(FOG_B);
    buffer.writeBoolean(Boolean(active));

    channel.attr(FMLOutboundHandler.FML_MESSAGETARGET).set(OutboundTarget.PLAYER);
    channel.attr(FMLOutboundHandler.FML_MESSAGETARGETARGS).set(getMinecraftPlayer(player));
    channel.writeAndFlush(new FMLProxyPacket(buffer, FOG_CHANNEL));

    return true;
}
```
