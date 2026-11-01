var DIAMETER = 100;
var RADIUS = DIAMETER / 2;
var LOOP_INTERVAL = 5;
var STATE_KEY = "grey_silence_zone_state";

var FOG_CHANNEL = "skychanger_net";
var FOG_R = 0.43;
var FOG_G = 0.43;
var FOG_B = 0.43;

var NetworkRegistry = Java.type("net.minecraftforge.fml.common.network.NetworkRegistry");
var FMLOutboundHandler = Java.type("net.minecraftforge.fml.common.network.FMLOutboundHandler");
var OutboundTarget = Java.type("net.minecraftforge.fml.common.network.FMLOutboundHandler$OutboundTarget");
var FMLProxyPacket = Java.type("net.minecraftforge.fml.common.network.internal.FMLProxyPacket");
var Side = Java.type("net.minecraftforge.fml.relauncher.Side");
var PacketBuffer = Java.type("net.minecraft.network.PacketBuffer");
var Unpooled = Java.type("io.netty.buffer.Unpooled");
var SPacketDestroyEntities = Java.type("net.minecraft.network.play.server.SPacketDestroyEntities");
var SPacketSpawnPlayer = Java.type("net.minecraft.network.play.server.SPacketSpawnPlayer");
var SPacketEntityMetadata = Java.type("net.minecraft.network.play.server.SPacketEntityMetadata");
var SPacketEntityEquipment = Java.type("net.minecraft.network.play.server.SPacketEntityEquipment");
var SPacketEntityVelocity = Java.type("net.minecraft.network.play.server.SPacketEntityVelocity");
var EntityEquipmentSlot = Java.type("net.minecraft.inventory.EntityEquipmentSlot");

function callAny(object, names, args)
{
    args = args || [];

    for (var i = 0; i < names.length; i++)
    {
        try
        {
            var direct = object[names[i]];

            if (typeof direct === "function")
            {
                return direct.apply(object, args);
            }
        }
        catch (e)
        {}
    }

    var cls = object.getClass();

    while (cls != null)
    {
        var methods = cls.getDeclaredMethods();

        for (var m = 0; m < methods.length; m++)
        {
            var method = methods[m];
            var name = String(method.getName());

            if (names.indexOf(name) !== -1 && method.getParameterTypes().length === args.length)
            {
                method.setAccessible(true);
                return method.invoke(object, Java.to(args, "java.lang.Object[]"));
            }
        }

        cls = cls.getSuperclass();
    }

    throw "Method bulunamadi: " + names.join("/");
}

function fieldAny(object, names)
{
    for (var i = 0; i < names.length; i++)
    {
        try
        {
            var value = object[names[i]];

            if (value != null)
            {
                return value;
            }
        }
        catch (e)
        {}
    }

    var cls = object.getClass();

    while (cls != null)
    {
        for (var n = 0; n < names.length; n++)
        {
            try
            {
                var field = cls.getDeclaredField(names[n]);

                field.setAccessible(true);
                return field.get(object);
            }
            catch (e)
            {}
        }

        cls = cls.getSuperclass();
    }

    throw "Field bulunamadi: " + names.join("/");
}

function getMinecraftPlayer(player)
{
    return player.getMinecraftPlayer();
}

function getNumericEntityId(player)
{
    return Number(callAny(getMinecraftPlayer(player), ["getEntityId", "func_145782_y"], []));
}

function sendPacket(player, packet)
{
    var mcPlayer = getMinecraftPlayer(player);
    var connection = fieldAny(mcPlayer, ["connection", "field_71135_a"]);

    try
    {
        connection.sendPacket(packet);
        return;
    }
    catch (e)
    {}

    callAny(connection, ["sendPacket", "func_147359_a"], [packet]);
}

function getFogChannel()
{
    return NetworkRegistry.INSTANCE.getChannel(FOG_CHANNEL, Side.SERVER);
}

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

function applyGreyFallback(player)
{
    if (player.isLivingBase())
    {
        var blindness = mappet.getPotion("blindness");

        if (blindness != null)
        {
            player.applyPotion(blindness, 45, 0, false);
        }
    }
}

function clearGreyFallback(player)
{
    if (player.isLivingBase())
    {
        var blindness = mappet.getPotion("blindness");

        if (blindness != null && player.hasPotion(blindness))
        {
            player.removePotion(blindness);
        }
    }
}

function hideTargetForViewer(viewer, target)
{
    if (viewer.getUniqueId() === target.getUniqueId())
    {
        return;
    }

    var ids = Java.to([getNumericEntityId(target)], "int[]");
    sendPacket(viewer, new SPacketDestroyEntities(ids));
}

function getWorldServer(player)
{
    var mcPlayer = getMinecraftPlayer(player);

    try
    {
        return fieldAny(mcPlayer, ["world", "field_70170_p"]);
    }
    catch (e)
    {}

    return callAny(mcPlayer, ["getEntityWorld", "func_130014_f_"], []);
}

function getTrackerEntry(target)
{
    var mcTarget = getMinecraftPlayer(target);
    var world = getWorldServer(target);
    var tracker = callAny(world, ["getEntityTracker", "func_73039_n"], []);
    var map = fieldAny(tracker, ["trackedEntityHashTable", "field_72794_c"]);

    return callAny(map, ["lookup", "func_76041_a"], [getNumericEntityId(target)]);
}

function restoreTargetForViewer(viewer, target)
{
    if (viewer.getUniqueId() === target.getUniqueId())
    {
        return;
    }

    if (viewer.getDimension() !== target.getDimension())
    {
        return;
    }

    try
    {
        var entry = getTrackerEntry(target);

        if (entry != null)
        {
            var mcViewer = getMinecraftPlayer(viewer);

            callAny(entry, ["removeFromTrackedPlayers", "func_73118_a"], [mcViewer]);
            callAny(entry, ["updatePlayerEntity", "func_73117_b"], [mcViewer]);
        }
    }
    catch (e)
    {}

    sendSpawnFallback(viewer, target);
}

function sendSpawnFallback(viewer, target)
{
    var mcTarget = getMinecraftPlayer(target);
    var entityId = getNumericEntityId(target);

    sendPacket(viewer, new SPacketSpawnPlayer(mcTarget));

    try
    {
        sendPacket(viewer, new SPacketEntityMetadata(entityId, callAny(mcTarget, ["getDataManager", "func_184212_Q"], []), true));
    }
    catch (e)
    {}

    try
    {
        sendPacket(viewer, new SPacketEntityVelocity(mcTarget));
    }
    catch (e)
    {}

    try
    {
        var slots = EntityEquipmentSlot.values();

        for (var i = 0; i < slots.length; i++)
        {
            var slot = slots[i];
            var stack = callAny(mcTarget, ["getItemStackFromSlot", "func_184582_a"], [slot]);

            sendPacket(viewer, new SPacketEntityEquipment(entityId, slot, stack));
        }
    }
    catch (e)
    {}
}

function forEachPlayer(c, consumer)
{
    var players = c.getServer().getAllPlayers();

    for (var i = 0; i < players.size(); i++)
    {
        consumer(players.get(i));
    }
}

function isInZone(target, center)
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

    return dx * dx + dy * dy + dz * dz <= RADIUS * RADIUS;
}

function getAffectedPlayers(c, center)
{
    var affected = [];

    forEachPlayer(c, function (player)
    {
        if (isInZone(player, center))
        {
            affected.push(player);
        }
    });

    return affected;
}

function mutePlayerSounds(player)
{
    player.stopSound("", "player");
    player.stopSound("", "players");
    player.stopSound("", "voice");
}

function setChatBlocked(c, player, blocked)
{
    /* Chat blocking is handled directly by GreyZone.sk + athenarp.sk. */
}

function makePairKey(viewer, target)
{
    return viewer.getUniqueId() + ">" + target.getUniqueId();
}

function parsePairKey(key)
{
    var split = String(key).split(">");

    return {
        viewer: split[0],
        target: split[1]
    };
}

function hasOwn(object, key)
{
    return Object.prototype.hasOwnProperty.call(object, key);
}

function updateZone(c)
{
    var state = mappet.get(STATE_KEY);

    if (state == null || !state.enabled)
    {
        return;
    }

    var center = c.getServer().getEntity(String(state.center));

    if (center == null || !center.isPlayer())
    {
        stop(c);
        return;
    }

    var affected = getAffectedPlayers(c, center);
    var currentAffected = {};
    var currentPairs = {};
    var previousAffected = state.affected || {};

    for (var i = 0; i < affected.length; i++)
    {
        var player = affected[i];
        var uuid = player.getUniqueId();

        currentAffected[uuid] = true;
        sendFog(player, true);
        applyGreyFallback(player);
        mutePlayerSounds(player);

        if (!hasOwn(previousAffected, uuid))
        {
            setChatBlocked(c, player, true);
        }
    }

    for (var oldUuid in previousAffected)
    {
        if (!hasOwn(currentAffected, oldUuid))
        {
            var oldPlayer = c.getServer().getEntity(String(oldUuid));

            if (oldPlayer != null && oldPlayer.isPlayer())
            {
                sendFog(oldPlayer, false);
                clearGreyFallback(oldPlayer);
                setChatBlocked(c, oldPlayer, false);
            }
        }
    }

    for (var viewerIndex = 0; viewerIndex < affected.length; viewerIndex++)
    {
        var viewer = affected[viewerIndex];

        for (var targetIndex = 0; targetIndex < affected.length; targetIndex++)
        {
            var target = affected[targetIndex];

            if (viewer.getUniqueId() === target.getUniqueId())
            {
                continue;
            }

            var key = makePairKey(viewer, target);

            currentPairs[key] = true;
            hideTargetForViewer(viewer, target);
        }
    }

    var previousPairs = state.hiddenPairs || {};

    for (var oldPair in previousPairs)
    {
        if (!hasOwn(currentPairs, oldPair))
        {
            var pair = parsePairKey(oldPair);
            var oldViewer = c.getServer().getEntity(pair.viewer);
            var oldTarget = c.getServer().getEntity(pair.target);

            if (oldViewer != null && oldTarget != null && oldViewer.isPlayer() && oldTarget.isPlayer())
            {
                restoreTargetForViewer(oldViewer, oldTarget);
            }
        }
    }

    mappet.set(STATE_KEY, {
        enabled: true,
        center: String(state.center),
        runId: Number(state.runId),
        affected: currentAffected,
        hiddenPairs: currentPairs
    });
}

function scheduleLoop(c, runId)
{
    c.scheduleScript(LOOP_INTERVAL, function (context)
    {
        var state = mappet.get(STATE_KEY);

        if (state == null || !state.enabled || Number(state.runId) !== Number(runId))
        {
            return;
        }

        try
        {
            updateZone(context);
        }
        catch (e)
        {
            var subject = context.getSubject();

            if (subject != null && subject.isPlayer())
            {
                subject.send("Grey zone hata: " + e);
            }

            stop(context);
            return;
        }

        scheduleLoop(context, runId);
    });
}

function main(c)
{
    var player = c.getSubject();

    if (player == null || !player.isPlayer())
    {
        return;
    }

    var previous = mappet.get(STATE_KEY);

    if (previous != null && previous.enabled)
    {
        stop(c);
    }

    var runId = new Date().getTime();

    mappet.set(STATE_KEY, {
        enabled: true,
        center: player.getUniqueId(),
        runId: runId,
        affected: {},
        hiddenPairs: {}
    });

    try
    {
        if (getFogChannel() == null)
        {
            player.send("Grey zone uyari: skychanger_net kanali yok. Gri fog yerine blindness fallback calisacak.");
        }

        updateZone(c);
        scheduleLoop(c, runId);
        player.send("Grey zone aktif: 100 blok cap, merkezden 50 blok yaricap.");
    }
    catch (e)
    {
        mappet.set(STATE_KEY, null);
        player.send("Grey zone hata: " + e);
    }
}

function tick(c)
{
    updateZone(c);
}

function stop(c)
{
    var state = mappet.get(STATE_KEY);

    if (state != null)
    {
        var pairs = state.hiddenPairs || {};

        for (var key in pairs)
        {
            var pair = parsePairKey(key);
            var viewer = c.getServer().getEntity(pair.viewer);
            var target = c.getServer().getEntity(pair.target);

            if (viewer != null && target != null && viewer.isPlayer() && target.isPlayer())
            {
                try
                {
                    restoreTargetForViewer(viewer, target);
                }
                catch (e)
                {}
            }
        }

        var affected = state.affected || {};

        for (var uuid in affected)
        {
            var player = c.getServer().getEntity(String(uuid));

            if (player != null && player.isPlayer())
            {
                sendFog(player, false);
                clearGreyFallback(player);
                setChatBlocked(c, player, false);
            }
        }
    }

    mappet.set(STATE_KEY, null);

    var subject = c.getSubject();

    if (subject != null && subject.isPlayer())
    {
        subject.send("Grey zone kapatildi.");
    }
}

function restoreAll(c)
{
    var players = c.getServer().getAllPlayers();

    for (var i = 0; i < players.size(); i++)
    {
        var viewer = players.get(i);

        sendFog(viewer, false);
        clearGreyFallback(viewer);

        for (var j = 0; j < players.size(); j++)
        {
            var target = players.get(j);

            if (viewer.getUniqueId() !== target.getUniqueId())
            {
                try
                {
                    restoreTargetForViewer(viewer, target);
                }
                catch (e)
                {}
            }
        }
    }

    mappet.set(STATE_KEY, null);

    var subject = c.getSubject();

    if (subject != null && subject.isPlayer())
    {
        subject.send("Grey zone tam onarim calisti.");
    }
}