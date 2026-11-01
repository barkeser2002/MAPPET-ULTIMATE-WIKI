// EzoicMask.js
var STATE_KEY = "ezoicmask_state";
var LOOP_INTERVAL = 10;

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
        try { var direct = object[names[i]]; if (typeof direct === "function") return direct.apply(object, args); } catch(e) {}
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
        try { var value = object[names[i]]; if (value != null) return value; } catch(e) {}
    }
    var cls = object.getClass();
    while (cls != null)
    {
        for (var n = 0; n < names.length; n++)
        {
            try { var field = cls.getDeclaredField(names[n]); field.setAccessible(true); return field.get(object); } catch(e) {}
        }
        cls = cls.getSuperclass();
    }
    throw "Field bulunamadi: " + names.join("/");
}

function getMcPlayer(player) { return player.getMinecraftPlayer(); }

function getEntityId(player)
{
    return Number(callAny(getMcPlayer(player), ["getEntityId", "func_145782_y"], []));
}

function sendPacket(player, packet)
{
    var mcPlayer = getMcPlayer(player);
    var connection = fieldAny(mcPlayer, ["connection", "field_71135_a"]);
    try { connection.sendPacket(packet); return; } catch(e) {}
    callAny(connection, ["sendPacket", "func_147359_a"], [packet]);
}

function getWorldServer(player)
{
    var mcPlayer = getMcPlayer(player);
    try { return fieldAny(mcPlayer, ["world", "field_70170_p"]); } catch(e) {}
    return callAny(mcPlayer, ["getEntityWorld", "func_130014_f_"], []);
}

function hideTarget(viewer, target)
{
    if (viewer.getUniqueId() === target.getUniqueId()) return;
    var ids = Java.to([getEntityId(target)], "int[]");
    sendPacket(viewer, new SPacketDestroyEntities(ids));
}

function restoreTarget(viewer, target)
{
    if (viewer.getUniqueId() === target.getUniqueId()) return;
    if (viewer.getDimension() !== target.getDimension()) return;

    try
    {
        var world = getWorldServer(target);
        var tracker = callAny(world, ["getEntityTracker", "func_73039_n"], []);
        var map = fieldAny(tracker, ["trackedEntityHashTable", "field_72794_c"]);
        var entry = callAny(map, ["lookup", "func_76041_a"], [getEntityId(target)]);
        if (entry != null)
        {
            var mcViewer = getMcPlayer(viewer);
            callAny(entry, ["removeFromTrackedPlayers", "func_73118_a"], [mcViewer]);
            callAny(entry, ["updatePlayerEntity", "func_73117_b"], [mcViewer]);
        }
    }
    catch(e) {}

    var mcTarget = getMcPlayer(target);
    var entityId = getEntityId(target);
    sendPacket(viewer, new SPacketSpawnPlayer(mcTarget));
    try { sendPacket(viewer, new SPacketEntityMetadata(entityId, callAny(mcTarget, ["getDataManager", "func_184212_Q"], []), true)); } catch(e) {}
    try { sendPacket(viewer, new SPacketEntityVelocity(mcTarget)); } catch(e) {}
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
    catch(e) {}
}

function maskliMi(player)
{
    var helmet = player.getHelmet();
    if (!helmet || helmet.isEmpty()) return false;
    var isim = helmet.getDisplayName();
    return isim === "ezoicmask";
}

function loop(c, runId)
{
    c.scheduleScript(LOOP_INTERVAL, function(c)
    {
        var state = mappet.get(STATE_KEY);
        if (state == null || !state.aktif || Number(state.runId) !== Number(runId)) return;

        var astro = c.getServer().getPlayer("TheOneKEMO");
        if (!astro) { loop(c, runId); return; }

        var players = c.getServer().getAllPlayers();
        var maskliler = {};

        for (var i = 0; i < players.size(); i++)
        {
            var p = players.get(i);
            if (p.getName() === "TheOneKEMO") continue;
            if (maskliMi(p))
            {
                maskliler[p.getUniqueId()] = true;
                hideTarget(astro, p);
            }
        }

        // onceden gizlenen ama artik maski olmayanlari geri getir
        var onceki = state.maskliler || {};
        for (var uuid in onceki)
        {
            if (!maskliler[uuid])
            {
                var eski = c.getServer().getEntity(String(uuid));
                if (eski && eski.isPlayer()) restoreTarget(astro, eski);
            }
        }

        mappet.set(STATE_KEY, { aktif: true, runId: Number(runId), maskliler: maskliler });
        loop(c, runId);
    });
}

function main(c)
{
    var state = mappet.get(STATE_KEY);
    if (state != null && state.aktif)
    {
        c.getSubject().send("Zaten AKTIF");
        return;
    }

    var runId = new Date().getTime();
    mappet.set(STATE_KEY, { aktif: true, runId: runId, maskliler: {} });
    loop(c, runId);
    c.getSubject().send("AKTIF");
}