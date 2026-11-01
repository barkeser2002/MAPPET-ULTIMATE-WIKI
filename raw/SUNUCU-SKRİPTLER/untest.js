var FOG_CHANNEL = "skychanger_net";

var NetworkRegistry = Java.type("net.minecraftforge.fml.common.network.NetworkRegistry");
var FMLOutboundHandler = Java.type("net.minecraftforge.fml.common.network.FMLOutboundHandler");
var OutboundTarget = Java.type("net.minecraftforge.fml.common.network.FMLOutboundHandler$OutboundTarget");
var FMLProxyPacket = Java.type("net.minecraftforge.fml.common.network.internal.FMLProxyPacket");
var Side = Java.type("net.minecraftforge.fml.relauncher.Side");
var PacketBuffer = Java.type("net.minecraft.network.PacketBuffer");
var Unpooled = Java.type("io.netty.buffer.Unpooled");
var StandardCharsets = Java.type("java.nio.charset.StandardCharsets");
var StringClass = Java.type("java.lang.String");

function getMinecraftPlayer(player)
{
    return player.getMinecraftPlayer();
}

function getChannel()
{
    return NetworkRegistry.INSTANCE.getChannel(FOG_CHANNEL, Side.SERVER);
}

function sendPacket(player, buffer)
{
    var channel = getChannel();

    channel.attr(FMLOutboundHandler.FML_MESSAGETARGET).set(OutboundTarget.PLAYER);
    channel.attr(FMLOutboundHandler.FML_MESSAGETARGETARGS).set(getMinecraftPlayer(player));

    channel.writeAndFlush(new FMLProxyPacket(buffer, FOG_CHANNEL));
}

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

function clearSky(player)
{
    var buffer = new PacketBuffer(Unpooled.buffer());

    var bytes = new StringClass("").getBytes(StandardCharsets.UTF_8);

    buffer.writeByte(2);
    buffer.writeInt(bytes.length);
    buffer.writeBytes(bytes);

    sendPacket(player, buffer);
}

function main(c)
{
    var player = c.getSubject();

    if (player == null || !player.isPlayer())
    {
        return;
    }

    var blindness = mappet.getPotion("blindness");

    if (blindness != null && player.hasPotion(blindness))
    {
        player.removePotion(blindness);
    }

    mappet.set("grey_world_" + player.getUniqueId(), false);

    sendFog(player, false);
    clearSky(player);
}