var CHANNEL_NAME = "skychanger_net";
var SKY_URL = "https://mutluresim.com/images/2026/05/23/XcF7GS.png";
var RANGE = 50;
var REFRESH_INTERVAL = 40;
var STATE_KEY = "skychanger_auto_50_state";

var NetworkRegistry = Java.type("net.minecraftforge.fml.common.network.NetworkRegistry");
var FMLOutboundHandler = Java.type("net.minecraftforge.fml.common.network.FMLOutboundHandler");
var OutboundTarget = Java.type("net.minecraftforge.fml.common.network.FMLOutboundHandler$OutboundTarget");
var FMLProxyPacket = Java.type("net.minecraftforge.fml.common.network.internal.FMLProxyPacket");
var Side = Java.type("net.minecraftforge.fml.relauncher.Side");
var PacketBuffer = Java.type("net.minecraft.network.PacketBuffer");
var Unpooled = Java.type("io.netty.buffer.Unpooled");
var StandardCharsets = Java.type("java.nio.charset.StandardCharsets");
var StringClass = Java.type("java.lang.String");

function getServerChannel()
{
    return NetworkRegistry.INSTANCE.getChannel(CHANNEL_NAME, Side.SERVER);
}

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

function sendSkyPacket(player, url)
{
    var buffer = new PacketBuffer(Unpooled.buffer());
    var bytes = new StringClass(String(url == null ? "" : url)).getBytes(StandardCharsets.UTF_8);

    buffer.writeByte(2);
    buffer.writeInt(bytes.length);
    buffer.writeBytes(bytes);

    sendBufferTo(player.getMinecraftPlayer(), buffer);
}

function forEachPlayer(c, consumer)
{
    var players = c.getServer().getAllPlayers();

    for (var i = 0; i < players.size(); i++)
    {
        consumer(players.get(i));
    }
}

function isInRange(target, center, range)
{
    if (target.getDimension() !== center.getDimension())
    {
        return false;
    }

    var a = target.getPosition();
    var b = center.getPosition();
    var dx = a.x - b.x;
    var dy = a.y - b.y;
    var dz = a.z - b.z;

    return dx * dx + dy * dy + dz * dz <= range * range;
}

function applyAreaSky(c, center)
{
    forEachPlayer(c, function (target)
    {
        sendSkyPacket(target, isInRange(target, center, RANGE) ? SKY_URL : "");
    });
}

function resetAllSky(c)
{
    forEachPlayer(c, function (target)
    {
        sendSkyPacket(target, "");
    });
}

function saveState(uuid, ticks)
{
    mappet.set(STATE_KEY, {
        uuid: String(uuid),
        ticks: ticks
    });
}

function main(c)
{
    var player = c.getSubject();

    if (player == null || !player.isPlayer())
    {
        return;
    }

    try
    {
        if (getServerChannel() == null)
        {
            player.send("hata athhotfix.");
            return;
        }

        saveState(player.getUniqueId(), 0);
        applyAreaSky(c, player);
        player.send("SkyChanger auto baslatildi: 50 blok yakinlikta El!aros Gri Gökyüzü uygulanacak.");
    }
    catch (e)
    {
        player.send("SkyChanger hata: " + e);
    }
}

function tick(c)
{
    var player = c.getSubject();
    var state = mappet.get(STATE_KEY);

    if (state == null || state.uuid == null)
    {
        return;
    }

    var ticks = Number(state.ticks || 0) + 1;

    if (ticks < REFRESH_INTERVAL)
    {
        saveState(state.uuid, ticks);
        return;
    }

    var center = c.getServer().getEntity(String(state.uuid));

    try
    {
        if (center == null || !center.isPlayer())
        {
            resetAllSky(c);
            mappet.set(STATE_KEY, null);
            return;
        }

        saveState(state.uuid, 0);
        applyAreaSky(c, center);
    }
    catch (e)
    {
        mappet.set(STATE_KEY, null);
    }
}

function stop(c)
{
    var player = c.getSubject();

    try
    {
        resetAllSky(c);
        mappet.set(STATE_KEY, null);

        if (player != null && player.isPlayer())
        {
            player.send("SkyChanger auto durduruldu ve sky sifirlandi.");
        }
    }
    catch (e)
    {
        if (player != null && player.isPlayer())
        {
            player.send("SkyChanger hata: " + e);
        }
    }
}