var CHANNEL_NAME = "skychanger_net";

var NetworkRegistry = Java.type("net.minecraftforge.fml.common.network.NetworkRegistry");
var FMLOutboundHandler = Java.type("net.minecraftforge.fml.common.network.FMLOutboundHandler");
var OutboundTarget = Java.type("net.minecraftforge.fml.common.network.FMLOutboundHandler$OutboundTarget");
var FMLProxyPacket = Java.type("net.minecraftforge.fml.common.network.internal.FMLProxyPacket");
var Side = Java.type("net.minecraftforge.fml.relauncher.Side");
var PacketBuffer = Java.type("net.minecraft.network.PacketBuffer");
var Unpooled = Java.type("io.netty.buffer.Unpooled");
var StandardCharsets = Java.type("java.nio.charset.StandardCharsets");
var StringClass = Java.type("java.lang.String");

function clamp(value, min, max)
{
    value = Math.floor(Number(value));

    if (isNaN(value))
    {
        value = min;
    }

    return Math.max(min, Math.min(max, value));
}

function parseRange(value)
{
    value = String(value == null ? "" : value).trim();

    if (value === "" || value === "-1" || value.toLowerCase() === "all" || value.toLowerCase() === "herkes")
    {
        return -1;
    }

    var parsed = Math.floor(Number(value));

    if (isNaN(parsed))
    {
        return -1;
    }

    return Math.max(1, parsed);
}

function getDataInt(data, key, fallback)
{
    return data.has(key) ? data.getInt(key) : fallback;
}

function getDataString(data, key, fallback)
{
    return data.has(key) ? data.getString(key) : fallback;
}

function requirePlayer(c)
{
    var player = c.getSubject();

    if (!player || !player.isPlayer())
    {
        return null;
    }

    return player;
}

function place(component, x, y)
{
    return component.rx(0.5, x).ry(0.5, y);
}

function getServerChannel()
{
    return NetworkRegistry.INSTANCE.getChannel(CHANNEL_NAME, Side.SERVER);
}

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

function sendFogPacket(player, r, g, b, active)
{
    var buffer = new PacketBuffer(Unpooled.buffer());

    buffer.writeByte(0);
    buffer.writeFloat(Number(r));
    buffer.writeFloat(Number(g));
    buffer.writeFloat(Number(b));
    buffer.writeBoolean(Boolean(active));

    sendBufferTo(player.getMinecraftPlayer(), buffer);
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

function isInRange(target, setter, range)
{
    if (range <= 0)
    {
        return true;
    }

    if (target.getDimension() !== setter.getDimension())
    {
        return false;
    }

    var a = target.getPosition();
    var b = setter.getPosition();
    var dx = a.x - b.x;
    var dy = a.y - b.y;
    var dz = a.z - b.z;

    return dx * dx + dy * dy + dz * dz <= range * range;
}

function forEachPlayer(c, consumer)
{
    var players = c.getServer().getAllPlayers();

    for (var i = 0; i < players.size(); i++)
    {
        consumer(players.get(i));
    }
}

function setFog(c, setter, r, g, b, range)
{
    r = clamp(r, 0, 255);
    g = clamp(g, 0, 255);
    b = clamp(b, 0, 255);
    range = parseRange(range);

    forEachPlayer(c, function (target)
    {
        if (isInRange(target, setter, range))
        {
            sendFogPacket(target, r / 255.0, g / 255.0, b / 255.0, true);
        }
        else
        {
            sendFogPacket(target, 0, 0, 0, false);
        }
    });
}

function resetFog(c)
{
    forEachPlayer(c, function (target)
    {
        sendFogPacket(target, 0, 0, 0, false);
    });
}

function setSky(c, setter, url, range)
{
    url = String(url == null ? "" : url).trim();

    if (url === "")
    {
        return false;
    }

    range = parseRange(range);

    forEachPlayer(c, function (target)
    {
        sendSkyPacket(target, isInRange(target, setter, range) ? url : "");
    });

    return true;
}

function resetSky(c)
{
    forEachPlayer(c, function (target)
    {
        sendSkyPacket(target, "");
    });
}

function main(c)
{
    var player = requirePlayer(c);

    if (player == null)
    {
        return;
    }

    if (getServerChannel() == null)
    {
        player.send("SkyChanger kanali bulunamadi. athv1-hotfix.jar client ve server tarafinda yuklu olmali.");
        return;
    }

    var ui = mappet.createUI(c, "handler").background();

    place(ui.label("Sky Changer"), -112, -116).wh(224, 16).background(0xAA111111).labelAnchor(0.5, 0.5);

    place(ui.label("Fog RGB"), -112, -88).wh(80, 12);
    place(ui.trackpad(100).id("fog_r"), -112, -68).wh(66, 18).limit(0, 255, true).increment(1);
    place(ui.trackpad(140).id("fog_g"), -38, -68).wh(66, 18).limit(0, 255, true).increment(1);
    place(ui.trackpad(220).id("fog_b"), 36, -68).wh(66, 18).limit(0, 255, true).increment(1);
    place(ui.label("Fog range (-1/herkes)"), -112, -42).wh(112, 12);
    place(ui.textbox("-1", 16).id("fog_range"), 12, -46).wh(90, 18);

    place(ui.button("Fog uygula").id("apply_fog"), -112, -18).wh(102, 20);
    place(ui.button("Fog sifirla").id("reset_fog"), 0, -18).wh(102, 20);

    place(ui.label("Sky texture URL"), -112, 16).wh(120, 12);
    place(ui.textbox("", 512).id("sky_url"), -112, 32).wh(214, 18);
    place(ui.label("Sky range (-1/herkes)"), -112, 58).wh(112, 12);
    place(ui.textbox("-1", 16).id("sky_range"), 12, 54).wh(90, 18);

    place(ui.button("Sky uygula").id("apply_sky"), -112, 82).wh(66, 20);
    place(ui.button("Sky sifirla").id("reset_sky"), -38, 82).wh(66, 20);
    place(ui.button("Kapat").id("close"), 36, 82).wh(66, 20);

    player.openUI(ui, true);
}

function handler(c)
{
    var player = requirePlayer(c);
    var context = player == null ? null : player.getUIContext();

    if (context == null)
    {
        return;
    }

    var last = context.getLast();

    if (last === "close")
    {
        player.closeUI();
        return;
    }

    try
    {
        var data = context.getData();

        if (last === "apply_fog")
        {
            setFog(
                c,
                player,
                getDataInt(data, "fog_r", 100),
                getDataInt(data, "fog_g", 140),
                getDataInt(data, "fog_b", 220),
                getDataString(data, "fog_range", "-1")
            );
            player.send("Fog uygulandi.");
        }
        else if (last === "reset_fog")
        {
            resetFog(c);
            player.send("Fog sifirlandi.");
        }
        else if (last === "apply_sky")
        {
            if (setSky(c, player, getDataString(data, "sky_url", ""), getDataString(data, "sky_range", "-1")))
            {
                player.send("Sky uygulandi.");
            }
            else
            {
                player.send("Sky URL bos.");
            }
        }
        else if (last === "reset_sky")
        {
            resetSky(c);
            player.send("Sky sifirlandi.");
        }
    }
    catch (e)
    {
        player.send("SkyChanger hata: " + e);
    }
}