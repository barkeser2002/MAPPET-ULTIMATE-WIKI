var LOOP_DELAY = 20;

var SKY_URL = "https://mutluresim.com/images/2026/05/26/Xc5AJr.png";
var FOG_CHANNEL = "skychanger_net";

var FOG_R = 15;
var FOG_G = 11;
var FOG_B = 1;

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
    buffer.writeFloat(FOG_R);
    buffer.writeFloat(FOG_G);
    buffer.writeFloat(FOG_B);
    buffer.writeBoolean(Boolean(active));

    sendPacket(player, buffer);
}

function sendSky(player, url)
{
    var buffer = new PacketBuffer(Unpooled.buffer());

    var bytes = new StringClass(String(url)).getBytes(StandardCharsets.UTF_8);

    buffer.writeByte(2);
    buffer.writeInt(bytes.length);
    buffer.writeBytes(bytes);

    sendPacket(player, buffer);
}

function applyBlindness(player)
{
    var blindness = mappet.getPotion("blindness");

    if (blindness != null)
    {
        player.applyPotion(blindness, 999999, 0, false);
    }
}

function loop(c, uuid)
{
    c.scheduleScript(LOOP_DELAY, function(context)
    {
        if (mappet.get("grey_world_" + uuid) !== true)
        {
            return;
        }

        var player = context.getServer().getEntity(uuid);

        if (player == null || !player.isPlayer())
        {
            return;
        }

        var blindness = mappet.getPotion("blindness");

        if (blindness != null && !player.hasPotion(blindness))
        {
            player.applyPotion(blindness, 999999, 0, false);
        }

        sendFog(player, true);

        loop(context, uuid);
    });
}

function main(c)
{
    var player = c.getSubject();

    if (player == null || !player.isPlayer())
    {
        return;
    }

    var uuid = player.getUniqueId();

    mappet.set("grey_world_" + uuid, true);

    sendFog(player, true);
    sendSky(player, SKY_URL);

    applyBlindness(player);

    loop(c, uuid);
}