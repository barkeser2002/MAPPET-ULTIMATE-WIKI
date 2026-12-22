// KezarAda.js
// Mappet 1.12.2 / Nashorn ES5 uyumlu
// Owner: OyuncuAdi | RP: Kezar
// Komutlar: /ada, /ada <oyuncu>, /adaiptal, /adabitir
// Fallback: !ada, !ada <oyuncu>, !adaiptal, !adabitir

var OWNER = "OyuncuAdi";
var RP_NAME = "Kezar";
var DEATH_NAME = "Death";

var STATE_KEY = "kezar_ada_ritual_state_v1";

var ADA_RANGE = 10.0;
var STILL_TICKS = 200;       // 10 saniye
var RITUAL_TICKS = 300;      // 15 saniye
var DEATH_DELAY_TICKS = 80;  // 4 saniye
var CLOSE_TICKS = 120;       // 6 saniye
var LOOP_INTERVAL = 1;

var STILL_MOVE_LIMIT = 0.20;
var RITUAL_RADIUS = 4.0;
var PILLAR_HEIGHT = 5.2;
var TARGET_LOCK_Y_OFFSET = 0.0;

var TAG = "\u00a78[\u00a74" + RP_NAME + "\u00a78] \u00a7f";
var DEATH_TAG = "\u00a78[\u00a70" + DEATH_NAME + "\u00a78] \u00a77";

function main(c)
{
    var p = getPlayer(c);
    if (!p) return;

    var msg = getMessage(c);
    if (!msg) return;

    var state = loadState();

    if (state.active && state.phase === "wish" && isOwner(p) && !isCommandLike(msg))
    {
        cancelEvent(c);
        acceptWish(c, p, msg, state);
        return;
    }

    var parsed = parseAdaCommand(msg);
    if (!parsed) return;

    cancelEvent(c);

    if (!isOwner(p))
    {
        send(p, "\u00a7cBu rituel sadece " + OWNER + " tarafindan baslatilabilir.");
        return;
    }

    if (parsed.cmd === "ada")
    {
        commandAda(c, p, parsed.args);
        return;
    }

    if (parsed.cmd === "adaiptal")
    {
        commandCancel(c, p);
        return;
    }

    if (parsed.cmd === "adabitir")
    {
        commandFinish(c, p);
        return;
    }
}

function commandAda(c, owner, args)
{
    var state = loadState();
    if (state.active)
    {
        send(owner, "\u00a7eZaten devam eden bir adak var. \u00a77/adabitir veya /adaiptal kullan.");
        return;
    }

    var target = null;

    if (args && args.length > 0)
    {
        target = findPlayer(c, args[0]);
        if (!target)
        {
            send(owner, "\u00a7cOyuncu bulunamadi: \u00a7f" + args[0]);
            return;
        }
    }
    else
    {
        target = getLookTarget(owner, ADA_RANGE);
        if (!target)
        {
            send(owner, "\u00a7c10 blok icinde baktigin bir oyuncu yok. \u00a77/ada <oyuncu> de kullanabilirsin.");
            return;
        }
    }

    if (sameEntity(owner, target))
    {
        send(owner, "\u00a7cKendi ruhunu adak secemezsin.");
        return;
    }

    if (!sameDimension(owner, target) || distanceSqBetween(owner, target) > ADA_RANGE * ADA_RANGE)
    {
        send(owner, "\u00a7cHedef 10 blok icinde olmali.");
        return;
    }

    var pos = getPos(target);
    var runId = String(nowMs());

    state = {
        active: true,
        phase: "prepare",
        runId: runId,
        owner: getName(owner),
        target: getName(target),
        tick: 0,
        targetX: pos.x,
        targetY: pos.y + TARGET_LOCK_Y_OFFSET,
        targetZ: pos.z,
        startX: pos.x,
        startY: pos.y,
        startZ: pos.z,
        lastHp: 0,
        wish: ""
    };

    saveState(state);
    send(owner, "\u00a78Adak secildi: \u00a7f" + getName(target) + "\u00a78. \u00a77Ruh 10 saniye sessiz kalirsa cember acilacak.");
    playAtEntity(owner, "minecraft:block.enchantment_table.use", 0.55, 0.8);
    scheduleLoop(c, runId);
}

function commandCancel(c, owner)
{
    var state = loadState();
    if (!state.active)
    {
        send(owner, "\u00a7eAktif bir adak yok.");
        return;
    }

    var target = findPlayer(c, state.target);
    if (target)
    {
        releaseTarget(target);
        send(target, "\u00a78[\u00a74" + RP_NAME + "\u00a78] \u00a77Ruhun bagislandi; olum bu gece adini unuttu.");
        titleTarget(c, target, "\u00a74Ruhun Bagislandi", "\u00a78Olum bu gece adini unuttu...");
    }

    collapseAt(c, state, true);
    clearState();
    send(owner, "\u00a77Adak iptal edildi.");
}

function commandFinish(c, owner)
{
    var state = loadState();
    if (!state.active)
    {
        send(owner, "\u00a7eAktif bir adak yok.");
        return;
    }

    if (state.phase !== "decision" && state.phase !== "ritual")
    {
        send(owner, "\u00a7eRituel henuz muhurlenmedi. Once 10 saniyelik sessizlik ve cember tamamlanmali.");
        return;
    }

    var targetName = state.target;
    var target = findPlayer(c, targetName);
    if (target) releaseTarget(target);

    runCommand(c, "/tempban " + targetName + " 60m Ruhun \u00d6l\u00fcm'e Kurban Edildi!");

    state.phase = "death_delay";
    state.tick = 0;
    state.runId = String(nowMs());
    saveState(state);

    send(owner, "\u00a78Adak sessizce muhurlendi. \u00a77Karanlik cevap verecek...");
    playAtState(c, state, "minecraft:entity.wither.spawn", 0.75, 0.55);
    scheduleLoop(c, state.runId);
}

function acceptWish(c, owner, msg, state)
{
    var wish = trimText(msg);
    if (!wish) return;

    state.phase = "closing";
    state.tick = 0;
    state.wish = wish;
    state.runId = String(nowMs());
    saveState(state);

    send(owner, DEATH_TAG + "Sozlerin karanligin defterine kazindi. Bedel susar, dilek yurur.");
    playAtEntity(owner, "minecraft:block.portal.trigger", 0.75, 0.55);
    scheduleLoop(c, state.runId);
}

function scheduleLoop(c, runId)
{
    try
    {
        c.scheduleScript(LOOP_INTERVAL, function(ctx)
        {
            ritualLoop(ctx, runId);
        });
    }
    catch (e) {}
}

function ritualLoop(c, runId)
{
    var state = loadState();
    if (!state.active || String(state.runId) !== String(runId)) return;

    var owner = findPlayer(c, state.owner || OWNER);
    var target = findPlayer(c, state.target);

    if (state.phase === "prepare")
    {
        if (!owner || !target)
        {
            clearState();
            return;
        }

        if (!sameDimension(owner, target) || distanceSqBetween(owner, target) > (ADA_RANGE + 2.0) * (ADA_RANGE + 2.0))
        {
            send(owner, "\u00a7cHedef adak menzilinden koptu.");
            clearState();
            return;
        }

        var pos = getPos(target);
        var dx = pos.x - state.startX;
        var dy = pos.y - state.startY;
        var dz = pos.z - state.startZ;
        var movedSq = dx * dx + dy * dy + dz * dz;

        if (movedSq > STILL_MOVE_LIMIT * STILL_MOVE_LIMIT)
        {
            send(owner, "\u00a77Ruh kipirdadi; adak cemberi acilmadan sondü.");
            softFizzle(c, state);
            clearState();
            return;
        }

        if (state.tick % 20 === 0)
        {
            renderPrepare(c, state, state.tick);
        }

        state.tick++;

        if (state.tick >= STILL_TICKS)
        {
            beginRitual(c, owner, target, state);
            return;
        }

        saveState(state);
        scheduleLoop(c, runId);
        return;
    }

    if (state.phase === "ritual")
    {
        if (!owner || !target)
        {
            clearState();
            return;
        }

        forceLockTarget(target, state);
        renderRitual(c, state, state.tick);

        state.tick++;

        if (state.tick >= RITUAL_TICKS)
        {
            state.phase = "decision";
            state.tick = 0;
            saveState(state);
            send(owner, "\u00a78Cember tamamlandi. \u00a77/adabitir \u00a78veya \u00a77/adaiptal");
            playAtState(c, state, "minecraft:block.beacon.activate", 0.8, 0.7);
            scheduleLoop(c, runId);
            return;
        }

        saveState(state);
        scheduleLoop(c, runId);
        return;
    }

    if (state.phase === "decision")
    {
        if (target) forceLockTarget(target, state);
        if (state.tick % 2 === 0) renderDecisionIdle(c, state, state.tick);
        state.tick++;
        saveState(state);
        scheduleLoop(c, runId);
        return;
    }

    if (state.phase === "death_delay")
    {
        if (state.tick % 2 === 0) renderDeathWait(c, state, state.tick);
        state.tick++;

        if (state.tick >= DEATH_DELAY_TICKS)
        {
            state.phase = "wish";
            state.tick = 0;
            saveState(state);

            if (owner)
            {
                send(owner, DEATH_TAG + "Kezar... adak sustu. Simdi karanligin duyacagi dilegi soyle.");
                titleRaw(c, getName(owner), "\u00a70Death", "\u00a78Dilegini fisilda...");
                playAtEntity(owner, "minecraft:entity.endermen.stare", 0.55, 0.55);
            }

            scheduleLoop(c, runId);
            return;
        }

        saveState(state);
        scheduleLoop(c, runId);
        return;
    }

    if (state.phase === "wish")
    {
        if (state.tick % 10 === 0) renderWishIdle(c, state, state.tick);
        state.tick++;
        saveState(state);
        scheduleLoop(c, runId);
        return;
    }

    if (state.phase === "closing")
    {
        renderClosing(c, state, state.tick);
        state.tick++;

        if (state.tick >= CLOSE_TICKS)
        {
            collapseAt(c, state, false);
            clearState();
            return;
        }

        saveState(state);
        scheduleLoop(c, runId);
        return;
    }
}

function beginRitual(c, owner, target, state)
{
    var pos = getPos(target);
    state.phase = "ritual";
    state.tick = 0;
    state.targetX = pos.x;
    state.targetY = pos.y + TARGET_LOCK_Y_OFFSET;
    state.targetZ = pos.z;
    state.startX = pos.x;
    state.startY = pos.y;
    state.startZ = pos.z;

    forceLockTarget(target, state);

    send(target, "\u00a78[\u00a74" + RP_NAME + "\u00a78] \u00a77Ruhun, olumun sessiz avucuna teslim ediliyor...");
    titleTarget(c, target, "\u00a74Kezar", "\u00a78Ruhun olumun sessiz avucuna teslim ediliyor...");
    send(owner, "\u00a77Adak cemberi acildi. Hedef artik cemberden kopamaz.");

    playAtState(c, state, "minecraft:entity.evocation_illager.prepare_summon", 0.95, 0.55);
    playAtState(c, state, "minecraft:block.portal.ambient", 0.65, 0.45);

    saveState(state);
    scheduleLoop(c, state.runId);
}

function renderPrepare(c, state, tick)
{
    var pulse = 0.8 + (tick / STILL_TICKS) * 1.8;
    ring(c, state.targetX, state.targetY + 0.05, state.targetZ, pulse, 24, "smoke", false);
    playAtState(c, state, "minecraft:block.enchantment_table.use", 0.15, 0.45 + tick / 260.0);
}

function renderRitual(c, state, tick)
{
    var x = state.targetX;
    var y = state.targetY;
    var z = state.targetZ;
    var p = tick / RITUAL_TICKS;
    if (p < 0) p = 0;
    if (p > 1) p = 1;

    if (tick % 2 === 0)
    {
        ring(c, x, y + 0.08, z, RITUAL_RADIUS, 72, "reddust", true);
        ring(c, x, y + 0.11, z, RITUAL_RADIUS * 0.92, 52, "smoke", false);
    }

    var h = Math.max(0.35, PILLAR_HEIGHT * Math.min(1.0, p * 1.55));
    var pillars = pillarPoints(x, y, z);

    for (var i = 0; i < pillars.length; i++)
    {
        drawPillar(c, pillars[i].x, y, pillars[i].z, h, tick);
    }

    if (p > 0.56)
    {
        var beamP = (p - 0.56) / 0.44;
        for (var j = 0; j < pillars.length; j++)
        {
            drawBeamToTarget(c, pillars[j].x, y + h, pillars[j].z, x, y + 1.25, z, beamP);
        }
    }

    if (tick % 20 === 0)
    {
        playAtState(c, state, "minecraft:block.portal.ambient", 0.25, 0.55 + p * 0.45);
    }

    if (tick === 1 || tick === 100 || tick === 200 || tick === 285)
    {
        playAtState(c, state, "minecraft:block.anvil.land", 0.38, 1.8 - p);
    }
}

function renderDecisionIdle(c, state, tick)
{
    ring(c, state.targetX, state.targetY + 0.1, state.targetZ, RITUAL_RADIUS, 40, "reddust", true);
    var pts = pillarPoints(state.targetX, state.targetY, state.targetZ);
    for (var i = 0; i < pts.length; i++) drawPillar(c, pts[i].x, state.targetY, pts[i].z, PILLAR_HEIGHT, tick);
}

function renderDeathWait(c, state, tick)
{
    var r = RITUAL_RADIUS * (1.0 - Math.min(0.85, tick / DEATH_DELAY_TICKS));
    ring(c, state.targetX, state.targetY + 0.16, state.targetZ, Math.max(0.6, r), 48, "smoke", false);
    if (tick % 10 === 0) particle(c, "portal", state.targetX, state.targetY + 1.0, state.targetZ, 0.7, 0.9, 0.7, 0.02, 12);
}

function renderWishIdle(c, state, tick)
{
    if (tick % 20 === 0)
    {
        playAtState(c, state, "minecraft:block.portal.ambient", 0.18, 0.35);
    }

    ring(c, state.targetX, state.targetY + 0.1, state.targetZ, 1.5, 22, "smoke", false);
}

function renderClosing(c, state, tick)
{
    var p = tick / CLOSE_TICKS;
    var r = 4.0 * (1.0 - p) + 0.2;
    ring(c, state.targetX, state.targetY + 0.1 + p * 2.5, state.targetZ, r, 60, tick % 2 === 0 ? "reddust" : "smoke", tick % 2 === 0);
    particle(c, "portal", state.targetX, state.targetY + 1.2 + p * 2.0, state.targetZ, 0.8, 1.2, 0.8, 0.03, 18);

    if (tick === 1 || tick === 55 || tick === 100)
    {
        playAtState(c, state, "minecraft:entity.endermen.teleport", 0.65, 0.55 + p);
    }
}

function collapseAt(c, state, soft)
{
    for (var i = 0; i < 8; i++)
    {
        ring(c, state.targetX, state.targetY + 0.1 + i * 0.12, state.targetZ, Math.max(0.4, RITUAL_RADIUS - i * 0.45), 40, i % 2 === 0 ? "smoke" : "reddust", i % 2 !== 0);
    }

    particle(c, "portal", state.targetX, state.targetY + 1.0, state.targetZ, 1.0, 1.0, 1.0, 0.06, soft ? 25 : 60);
    playAtState(c, state, soft ? "minecraft:block.glass.break" : "minecraft:entity.endermen.teleport", 0.75, soft ? 0.55 : 0.35);
}

function softFizzle(c, state)
{
    ring(c, state.targetX, state.targetY + 0.05, state.targetZ, 1.2, 24, "smoke", false);
    playAtState(c, state, "minecraft:block.fire.extinguish", 0.45, 0.6);
}

function ring(c, x, y, z, radius, points, type, red)
{
    for (var i = 0; i < points; i++)
    {
        var a = Math.PI * 2.0 * i / points;
        var px = x + Math.cos(a) * radius;
        var pz = z + Math.sin(a) * radius;

        if (red)
        {
            particle(c, "reddust", px, y, pz, 0.18, 0.0, 0.02, 0.05, 1);
        }
        else
        {
            particle(c, type, px, y, pz, 0.02, 0.01, 0.02, 0.01, 1);
        }
    }
}

function pillarPoints(x, y, z)
{
    return [
        { x: x + RITUAL_RADIUS, z: z },
        { x: x - RITUAL_RADIUS, z: z },
        { x: x, z: z + RITUAL_RADIUS },
        { x: x, z: z - RITUAL_RADIUS }
    ];
}

function drawPillar(c, x, y, z, height, tick)
{
    var steps = Math.max(3, Math.floor(height * 3));
    for (var i = 0; i <= steps; i++)
    {
        var py = y + 0.05 + (height * i / steps);
        particle(c, i % 2 === 0 ? "smoke" : "reddust", x, py, z, 0.05, 0.03, 0.05, 0.01, 2);
    }

    if (tick % 4 === 0)
    {
        particle(c, "portal", x, y + height, z, 0.12, 0.12, 0.12, 0.01, 3);
    }
}

function drawBeamToTarget(c, x1, y1, z1, x2, y2, z2, progress)
{
    if (progress < 0) progress = 0;
    if (progress > 1) progress = 1;

    var steps = Math.floor(22 * progress);
    for (var i = 0; i <= steps; i++)
    {
        var t = i / 22.0;
        var x = x1 + (x2 - x1) * t;
        var y = y1 + (y2 - y1) * t;
        var z = z1 + (z2 - z1) * t;
        particle(c, i % 2 === 0 ? "reddust" : "smoke", x, y, z, 0.02, 0.02, 0.02, 0.01, 1);
    }
}

function forceLockTarget(target, state)
{
    try { target.lockPosition(state.targetX, state.targetY, state.targetZ); } catch (e1) {}
    try { target.lockPosition({ x: state.targetX, y: state.targetY, z: state.targetZ }); } catch (e2) {}
    try { target.lockRotation(); } catch (e3) {}
    try { target.setPosition(state.targetX, state.targetY, state.targetZ); } catch (e4) {}
    try { target.setPosition({ x: state.targetX, y: state.targetY, z: state.targetZ }); } catch (e5) {}
    try { target.setMotion(0, 0, 0); } catch (e6) {}
    try { target.setVelocity(0, 0, 0); } catch (e7) {}
    try { target.extinguish(); } catch (e8) {}
}

function releaseTarget(target)
{
    try { target.unlockPosition(); } catch (e1) {}
    try { target.unlockRotation(); } catch (e2) {}
}

function getLookTarget(player, range)
{
    try
    {
        var r = player.rayTrace(range);
        if (!r) return null;

        try
        {
            if (r.getEntity)
            {
                var e = r.getEntity();
                if (isPlayer(e)) return e;
            }
        }
        catch (e1) {}

        if (isPlayer(r)) return r;
    }
    catch (e2) {}

    return null;
}

function particle(c, name, x, y, z, dx, dy, dz, speed, count)
{
    var world = null;
    try { world = c.getWorld(); } catch (e0) {}

    if (world)
    {
        try { world.spawnParticles(name, x, y, z, dx, dy, dz, speed, count); return true; } catch (e1) {}
        try { world.spawnParticles(name, x, y, z, dx, dy, dz, count, speed); return true; } catch (e2) {}
    }

    var cmd = "/particle " + name + " " + fmt(x) + " " + fmt(y) + " " + fmt(z) + " " + fmt(dx) + " " + fmt(dy) + " " + fmt(dz) + " " + fmt(speed) + " " + Math.max(1, Math.floor(count)) + " force";
    return runCommand(c, cmd);
}

function titleTarget(c, target, title, subtitle)
{
    var name = getName(target);
    titleRaw(c, name, title, subtitle);
}

function titleRaw(c, playerName, title, subtitle)
{
    runCommand(c, "/title " + playerName + " title {\"text\":\"" + escapeJson(stripColor(title)) + "\",\"color\":\"dark_red\"}");
    runCommand(c, "/title " + playerName + " subtitle {\"text\":\"" + escapeJson(stripColor(subtitle)) + "\",\"color\":\"gray\"}");
}

function playAtState(c, state, sound, volume, pitch)
{
    var dummy = { getPosition: function(){ return { x: state.targetX, y: state.targetY, z: state.targetZ }; } };
    try
    {
        var world = c.getWorld();
        if (world && typeof world.playSound === "function")
        {
            world.playSound(sound, state.targetX, state.targetY, state.targetZ, volume, pitch);
            return true;
        }
    }
    catch (e1) {}

    return runCommand(c, "/playsound " + sound + " master @a " + fmt(state.targetX) + " " + fmt(state.targetY) + " " + fmt(state.targetZ) + " " + fmt(volume) + " " + fmt(pitch));
}

function playAtEntity(entity, sound, volume, pitch)
{
    try
    {
        var world = entity.getWorld();
        var pos = getPos(entity);
        if (world && typeof world.playSound === "function")
        {
            world.playSound(sound, pos.x, pos.y, pos.z, volume, pitch);
            return true;
        }
    }
    catch (e1) {}

    try
    {
        if (typeof entity.playSound === "function")
        {
            entity.playSound(sound, volume, pitch);
            return true;
        }
    }
    catch (e2) {}

    return false;
}

function parseAdaCommand(msg)
{
    var text = trimText(String(msg || ""));
    if (!text) return null;

    var first = text.split(/\s+/)[0];
    if (first.charAt(0) !== "/" && first.charAt(0) !== "!") return null;

    var key = normalizeCmd(first.substring(1));
    if (key !== "ada" && key !== "adaiptal" && key !== "adabitir") return null;

    var rest = trimText(text.substring(first.length));
    var args = rest ? rest.split(/\s+/) : [];
    return { cmd: key, args: args, raw: text };
}

function normalizeCmd(s)
{
    return String(s || "")
        .replace(/\u0130/g, "i")
        .replace(/I/g, "i")
        .replace(/\u0131/g, "i")
        .toLowerCase();
}

function isCommandLike(msg)
{
    var t = trimText(msg);
    return t.charAt(0) === "/" || t.charAt(0) === "!";
}

function getMessage(c)
{
    var keys = ["message", "msg", "text", "command"];
    for (var i = 0; i < keys.length; i++)
    {
        try
        {
            var v = c.getValue(keys[i]);
            if (v !== null && v !== undefined && String(v).length > 0) return String(v);
        }
        catch (e) {}
    }

    try { if (c.getMessage) return String(c.getMessage()); } catch (e2) {}
    return "";
}

function getPlayer(c)
{
    try
    {
        var p = c.getPlayer();
        if (p) return p;
    }
    catch (e1) {}

    try
    {
        var s = c.getSubject();
        if (s && isPlayer(s)) return s;
    }
    catch (e2) {}

    return null;
}

function findPlayer(c, name)
{
    if (!name) return null;

    try
    {
        var server = c.getServer();
        if (server && server.getPlayer)
        {
            var direct = server.getPlayer(name);
            if (direct) return direct;
        }
    }
    catch (e1) {}

    try
    {
        var list = c.getServer().getAllPlayers();
        for (var i = 0; i < listSize(list); i++)
        {
            var p = listGet(list, i);
            if (p && normalizeCmd(getName(p)) === normalizeCmd(name)) return p;
        }
    }
    catch (e2) {}

    return null;
}

function runCommand(c, command)
{
    try { if (c.executeCommand) { c.executeCommand(command); return true; } } catch (e1) {}
    try { if (c.getServer && c.getServer().executeCommand) { c.getServer().executeCommand(command); return true; } } catch (e2) {}
    try { if (c.getWorld && c.getWorld().executeCommand) { c.getWorld().executeCommand(command); return true; } } catch (e3) {}
    return false;
}

function cancelEvent(c)
{
    try { if (c.cancel) { c.cancel(); return; } } catch (e1) {}
    try { if (c.setCanceled) { c.setCanceled(true); return; } } catch (e2) {}
    try { if (c.setCancelled) { c.setCancelled(true); return; } } catch (e3) {}
    try
    {
        var ev = c.getEvent ? c.getEvent() : null;
        if (ev && ev.setCanceled) ev.setCanceled(true);
        if (ev && ev.setCancelled) ev.setCancelled(true);
    }
    catch (e4) {}
}

function loadState()
{
    var raw = null;
    try { raw = mappet.get(STATE_KEY); } catch (e1) {}
    if (!raw) return { active: false, phase: "idle" };

    try
    {
        var s = JSON.parse(String(raw));
        if (!s.phase) s.phase = "idle";
        return s;
    }
    catch (e2) {}

    return { active: false, phase: "idle" };
}

function saveState(s)
{
    try { mappet.set(STATE_KEY, JSON.stringify(s)); } catch (e) {}
}

function clearState()
{
    try { mappet.set(STATE_KEY, JSON.stringify({ active: false, phase: "idle" })); } catch (e) {}
}

function getPos(entity)
{
    try
    {
        var p = entity.getPosition();
        return { x: Number(p.x), y: Number(p.y), z: Number(p.z) };
    }
    catch (e1) {}

    return { x: 0, y: 0, z: 0 };
}

function distanceSqBetween(a, b)
{
    var ap = getPos(a);
    var bp = getPos(b);
    var dx = ap.x - bp.x;
    var dy = ap.y - bp.y;
    var dz = ap.z - bp.z;
    return dx * dx + dy * dy + dz * dz;
}

function sameDimension(a, b)
{
    try { if (a.getDimension && b.getDimension) return a.getDimension() === b.getDimension(); } catch (e) {}
    return true;
}

function sameEntity(a, b)
{
    if (!a || !b) return false;
    if (a === b) return true;
    return normalizeCmd(getName(a)) === normalizeCmd(getName(b));
}

function isOwner(p)
{
    return p && normalizeCmd(getName(p)) === normalizeCmd(OWNER);
}

function isPlayer(v)
{
    if (!v) return false;
    try { if (v.isPlayer && v.isPlayer()) return true; } catch (e1) {}
    try { return !!(v.send && v.getName); } catch (e2) {}
    return false;
}

function getName(v)
{
    try { if (v && v.getName) return String(v.getName()); } catch (e1) {}
    try { if (v && v.name) return String(v.name); } catch (e2) {}
    return "";
}

function listSize(list)
{
    if (!list) return 0;
    try { if (list.size) return Number(list.size()); } catch (e1) {}
    try { if (list.length !== undefined) return Number(list.length); } catch (e2) {}
    return 0;
}

function listGet(list, i)
{
    try { if (list.get) return list.get(i); } catch (e1) {}
    try { return list[i]; } catch (e2) {}
    return null;
}

function send(p, text)
{
    try { if (p && p.send) p.send(TAG + text); } catch (e) {}
}

function nowMs()
{
    try { return java.lang.System.currentTimeMillis(); } catch (e1) {}
    return new Date().getTime();
}

function trimText(s)
{
    return String(s || "").replace(/^\s+|\s+$/g, "");
}

function fmt(n)
{
    n = Number(n);
    if (isNaN(n)) n = 0;
    return String(Math.round(n * 1000) / 1000);
}

function stripColor(s)
{
    return String(s || "").replace(/\u00a7./g, "");
}

function escapeJson(s)
{
    return String(s || "").replace(/\\/g, "\\\\").replace(/\"/g, "\\\"");
}

// Mappet event/function aliases
function chat(c) { main(c); }
function command(c) { main(c); }
function message(c) { main(c); }
function ada(c) { main(c); }
function adaiptal(c) { main(c); }
function adabitir(c) { main(c); }
