// =====================================================================
//  NANO ORDU SİSTEMİ  (npc.js)
//
//  "NANO" adlı Mappet NPC askerleri spawn eder ve yönetir.
//  Doğal Mappet Yapay Zekası (AI) kullanılarak yazılmıştır.
// =====================================================================

var COMMANDERS     = ["Ezoic", "Player2", "Player3"];           
var SOLDIER_NAME   = "NANO";            
var SOLDIER_COUNT  = 3;                 

var SPAWN_SPREAD   = 1.5;              
var LOOP_TICKS     = 10;                

var BRING_ARRIVE   = 2.5;              
var ITEM_RANGE     = 4;                

var LINE_GAP       = 2.0;              
var LINE_FRONT     = 3.0;              

var _nanoMem = typeof _nanoMem !== 'undefined' ? _nanoMem : {};
function getMem(uuid) {
    if (!_nanoMem[uuid]) _nanoMem[uuid] = { tx: 0, tz: 0, arrived: false, bekle: false };
    return _nanoMem[uuid];
}

function isOmni(e) {
    try { return e.getName() === "OMNI"; } catch(err) { return false; }
}

function isCommander(name) {
    for (var i = 0; i < COMMANDERS.length; i++) {
        if (COMMANDERS[i] === name) return true;
    }
    return false;
}

function main(c)
{
    var player = c.getSubject();
    if (!player) return;

    var fromChat = !!c.getValue("message");
    var msg = c.getValue("message");
    
    // Eger sohbetten degilse, Eclipse menüsünden gelmis olabilir.
    if (!msg) {
        msg = mappet.get("nano_cmd_" + player.getName());
        mappet.set("nano_cmd_" + player.getName(), "");
    }

    if (!msg) return;
    msg = String(msg).trim();
    if (msg === "") return;

    if (!isCommander(player.getName())) return;

    var isCommand = (msg === "bekle" || msg === "iyileş" || msg === "menu" || msg === "ai" || startsWith(msg, "getir") || msg === "takip" || msg === "dur" || msg === "gel" || startsWith(msg, "saldır") || msg === "git" || msg === "koru");
    
    if (isCommand)
    {
        if (fromChat && c.cancel) {
            try { c.cancel(); } catch(e) {}
        }
        c.scheduleScript(1, function(ctx) {
            var p = ctx.getServer().getPlayer(player.getName());
            if (p) processCommand(ctx, p, msg);
        });
    }
}

function disableKoruIfActive(c, player) {
    var wasKoru = mappet.get("nano_koru_active");
    if (wasKoru) {
        var shieldActive = mappet.get("nano_koru_shield_active");
        if (shieldActive) {
            mappet.set("nano_koru_shield_active", false);
            c.scheduleScript(1, function(c2) {
                // Kalkani kimin baslattigini bulup kapatiyoruz
                var cName = mappet.get("nano_koru_commander") || player.getName();
                c2.executeCommand("mp script exec " + cName + " kalkan.js");
            });
        }
        mappet.set("nano_koru_active", false);
    }
}

function processCommand(c, player, msg)
{
    if (msg === "menu")
    {
        // Alternatif olarak Eclipse menusunu direk acar
        c.executeCommand("mp script exec " + player.getName() + " eclipse.js");
        return;
    }

    if (msg === "bekle")
    {
        var targetSoldierUUID = null;
        var menuTarget = mappet.get("nano_menu_target_" + player.getName());
        if (menuTarget) {
            var ent = c.getServer().getPlayer(menuTarget);
            if (!ent) ent = c.getWorld().getEntity(menuTarget);
            if (ent && ent.getName() === SOLDIER_NAME) targetSoldierUUID = ent.getUniqueId();
        }
        
        if (!targetSoldierUUID) {
            var ray = player.rayTrace(64);
            if (ray && ray.isEntity()) {
                var rent = ray.getEntity();
                if (rent.getName() === SOLDIER_NAME) targetSoldierUUID = rent.getUniqueId();
            }
        }
        
        if (!targetSoldierUUID) {
            player.send("§c§l[NANO] §r§cKimseye bakmiyorsunuz! Bir askere bakarak 'bekle' deyin.");
            return;
        }

        var soldiers = getSoldiers(c);
        for (var i = 0; i < soldiers.size(); i++) {
            var s = soldiers.get(i);
            if (s && s.getUniqueId() === targetSoldierUUID) {
                var mem = getMem(s.getUniqueId());
                mem.bekle = true;
                s.follow("");
                s.setTarget(null);
                s.clearEntityPatrols();
                s.setMotion(0,0,0);
                player.send("§a§l[NANO] §r§aBaktiginiz asker §ebekleme§a moduna gecti! Ona bakip 'takip' diyene kadar kımıldamayacak.");
                return;
            }
        }
    }

    if (msg === "iyileş")
    {
        var soldiers = getSoldiers(c);
        if (soldiers.size() === 0) { player.send("§c§l[NANO] §r§cAsker yok!"); return; }
        
        for (var i = 0; i < soldiers.size(); i++) {
            var s = soldiers.get(i);
            if (s && !isOmni(s)) {
                var maxHp = s.getMaxHp();
                s.setHp(maxHp);
            }
        }
        
        var pp = player.getPosition();
        c.getWorld().playSound("minecraft:entity.player.levelup", pp.x, pp.y, pp.z, 1.0, 1.0);
        player.send("§a§l[NANO] §r§aTum askerler tamamen iyilestirildi!");
        return;
    }

    if (msg === "ai")
    {
        spawnSoldiers(c, player);
        player.send("§a§l[NANO] §r§a" + SOLDIER_COUNT + " asker hazir!");
        return;
    }

    if (msg === "koru")
    {
        var soldiers = getSoldiers(c);
        if (soldiers.size() === 0) { player.send("§c§l[NANO] §r§cAsker yok!"); return; }

        var wasKoru = mappet.get("nano_koru_active");
        if (!wasKoru) {
            mappet.set("nano_koru_active", true);
            mappet.set("nano_koru_shield_active", false);
            mappet.set("nano_koru_commander", player.getName());
        }

        var wasBring = mappet.get("nano_bring_active");
        mappet.set("nano_bring_active", false);
        
        for (var i = 0; i < soldiers.size(); i++) {
            var s = soldiers.get(i);
            if (s && !isOmni(s)) {
                var mem = getMem(s.getUniqueId());
                if (mem.bekle) continue;
                
                s.follow("");
                s.setTarget(null);
                s.clearEntityPatrols();
            }
        }
        
        startLoop(c);
        
        player.send("§a§l[NANO] §r§aAskerler savunma pozisyonuna geciyor! Çember tamamlaninca kalkan acilacak.");
        return;
    }

    if (startsWith(msg, "getir"))
    {
        disableKoruIfActive(c, player);

        var targetName = msg.substring(5).trim();
        if (targetName === "") {
            player.send("§c§l[NANO] §r§cKullanim: getir <oyuncuadi>");
            return;
        }

        var targetPlayer = c.getServer().getPlayer(targetName);
        if (!targetPlayer) {
            player.send("§c§l[NANO] §r§cOyuncu bulunamadi: " + targetName);
            return;
        }

        var soldiers = getSoldiers(c);
        if (soldiers.size() === 0) { player.send("§c§l[NANO] §r§cAsker yok! Once 'ai' kullanin."); return; }

        var soldier = null;
        for (var i = 0; i < soldiers.size(); i++) {
            var s = soldiers.get(i);
            if (s && !isOmni(s) && (!s.getTarget() || s.getTarget() == null)) { 
                var mem = getMem(s.getUniqueId());
                if (!mem.bekle) {
                    soldier = s;
                    break;
                }
            }
        }
        if (!soldier) {
            for (var i = 0; i < soldiers.size(); i++) {
                var s = soldiers.get(i);
                if (s && !isOmni(s)) { 
                    var mem = getMem(s.getUniqueId());
                    if (!mem.bekle) { soldier = s; break; }
                }
            }
            if (!soldier) {
                player.send("§c§l[NANO] §r§cTum askerler beklemede veya mesgul!");
                return;
            }
        }

        var tp = targetPlayer.getPosition();
        var angle = Math.random() * Math.PI * 2;
        var startX = tp.x + 20 * Math.cos(angle);
        var startZ = tp.z + 20 * Math.sin(angle);
        var startY = findGroundY(c.getWorld(), startX, tp.y, startZ);

        soldier.setPosition(startX, startY, startZ);

        mappet.set("nano_bring_active", true);
        mappet.set("nano_bring_target", targetName);
        mappet.set("nano_bring_soldier", soldier.getUniqueId());
        
        soldier.clearEntityPatrols();
        soldier.setTarget(null);
        soldier.follow("");

        var mem = getMem(soldier.getUniqueId());
        mem.tx = tp.x;
        mem.tz = tp.z;
        soldier.addEntityPatrol(tp.x, tp.y, tp.z, 1.2, false, "");

        startLoop(c);
        
        player.send("§e§l[NANO] §r§eBir asker §6" + targetName + " §eadli oyuncuya yonlendirildi!");
        return;
    }

    if (msg === "takip")
    {
        disableKoruIfActive(c, player);

        var targetSoldierUUID = null;
        var menuTarget = mappet.get("nano_menu_target_" + player.getName());
        if (menuTarget) {
            var ent = c.getServer().getPlayer(menuTarget);
            if (!ent) ent = c.getWorld().getEntity(menuTarget);
            if (ent && ent.getName() === SOLDIER_NAME) targetSoldierUUID = ent.getUniqueId();
        }
        
        if (!targetSoldierUUID) {
            var ray = player.rayTrace(64);
            if (ray && ray.isEntity()) {
                var rent = ray.getEntity();
                if (rent.getName() === SOLDIER_NAME) targetSoldierUUID = rent.getUniqueId();
            }
        }
        
        var soldiers = getSoldiers(c);
        if (soldiers.size() === 0) { player.send("§c§l[NANO] §r§cAktif asker yok!"); return; }

        for (var i = 0; i < soldiers.size(); i++) {
            var s = soldiers.get(i);
            if (!s || isOmni(s)) continue;
            
            var mem = getMem(s.getUniqueId());
            
            if (targetSoldierUUID) {
                if (s.getUniqueId() === targetSoldierUUID) {
                    mem.bekle = false; 
                    s.setTarget(null);
                    s.clearEntityPatrols();
                    s.follow(player.getName()); 
                }
            } else {
                if (!mem.bekle) { 
                    s.setTarget(null);
                    s.clearEntityPatrols();
                    s.follow(player.getName()); 
                }
            }
        }
        
        if (targetSoldierUUID) player.send("§a§l[NANO] §r§aSadece sectiginiz asker sizi takip ediyor!");
        else player.send("§a§l[NANO] §r§aBeklemede olmayan tum askerler sizi takip ediyor!");
        return;
    }

    if (msg === "dur" || msg === "gel")
    {
        disableKoruIfActive(c, player);
        
        mappet.set("nano_bring_active", false);
        mappet.set("nano_bring_soldier", null);

        var soldiers = getSoldiers(c);
        if (soldiers.size() === 0) { player.send("§c§l[NANO] §r§cAsker yok!"); return; }

        for (var i = 0; i < soldiers.size(); i++) {
            var s = soldiers.get(i);
            if (s && !isOmni(s)) {
                var mem = getMem(s.getUniqueId());
                if (mem.bekle) continue; 
                
                s.follow("");
                s.setTarget(null);
                s.clearEntityPatrols();
                s.setMotion(0,0,0);
            }
        }

        lineUpSoldiers(c, player);
        
        if (msg === "gel") {
            player.send("§a§l[NANO] §r§aAskerler yaniniza isinlandi ve sira oldu!");
        } else {
            player.send("§a§l[NANO] §r§aAskerler durdu ve sira oldu!");
        }
        
        var world = c.getWorld();
        var pp = player.getPosition();
        world.playSound("minecraft:entity.endermen.teleport", pp.x, pp.y, pp.z, 1.0, 1.0);
        return;
    }

    if (startsWith(msg, "saldır"))
    {
        disableKoruIfActive(c, player);

        var targetId = msg.substring(6).trim(); 
        if (!targetId) {
            targetId = mappet.get("nano_menu_target_" + player.getName());
            if (!targetId) {
                var ray = player.rayTrace(64);
                if (ray && ray.isEntity()) {
                    var ent = ray.getEntity();
                    targetId = ent.isPlayer() ? ent.getName() : ent.getUniqueId();
                }
            }
        }

        if (!targetId) { player.send("§c§l[NANO] §r§cHedef bulunamadi!"); return; }

        var soldiers = getSoldiers(c);
        if (soldiers.size() === 0) { player.send("§c§l[NANO] §r§cAsker yok!"); return; }

        var targetEnt = c.getServer().getPlayer(targetId);
        if (!targetEnt) targetEnt = c.getWorld().getEntity(targetId);

        if (!targetEnt) { player.send("§c§l[NANO] §r§cHedef entity dunyada bulunamadi!"); return; }

        for (var i = 0; i < soldiers.size(); i++) {
            var s = soldiers.get(i);
            if (s && !isOmni(s)) {
                var mem = getMem(s.getUniqueId());
                if (mem.bekle) continue;
                
                s.follow("");
                s.clearEntityPatrols();
                s.setTarget(targetEnt); 
            }
        }

        player.send("§c§l[NANO] §r§cHedef alindi! Askerler saldiriyor!");
        return;
    }

    if (msg === "git")
    {
        disableKoruIfActive(c, player);
        mappet.set("nano_bring_active", false);

        var soldiers = getSoldiers(c);
        var count = 0;
        for (var i = 0; i < soldiers.size(); i++) {
            var s = soldiers.get(i);
            if (s && !isOmni(s)) { s.remove(); count++; } 
        }
        player.send("§a§l[NANO] §r§a" + count + " asker yok edildi!");
        return;
    }
}

function startsWith(s, p) { return s.lastIndexOf(p, 0) === 0; }
function getSoldiers(ctx) { return ctx.getServer().getEntities("@e[type=mappet:npc,name=" + SOLDIER_NAME + "]"); }

function spawnSoldiers(c, player)
{
    var p = player.getPosition();
    for (var i = 0; i < SOLDIER_COUNT; i++)
    {
        var ox = (Math.random() - 0.5) * 2 * SPAWN_SPREAD;
        var oz = (Math.random() - 0.5) * 2 * SPAWN_SPREAD;
        var x = (p.x + ox).toFixed(2);
        var y = p.y.toFixed(2);
        var z = (p.z + oz).toFixed(2);
        
        c.executeCommand("mp npc summon NANO");
        c.executeCommand("mp npc summon NANOS");
    }
}

function lineUpSoldiers(c, player)
{
    var soldiers = getSoldiers(c);
    if (soldiers.size() === 0) return;
    
    var activeSoldiers = [];
    for (var i = 0; i < soldiers.size(); i++) {
        var s = soldiers.get(i);
        if (s && !isOmni(s)) {
            var mem = getMem(s.getUniqueId());
            if (!mem.bekle) activeSoldiers.push(s);
        }
    }
    var count = activeSoldiers.length;
    if (count === 0) return;

    var pp = player.getPosition();
    var yawRad = player.getYaw() * Math.PI / 180;
    var fwdX = -Math.sin(yawRad); var fwdZ =  Math.cos(yawRad);
    var rightX = -fwdZ; var rightZ =  fwdX;

    var centerX = pp.x + fwdX * LINE_FRONT;
    var centerZ = pp.z + fwdZ * LINE_FRONT;

    for (var i = 0; i < count; i++)
    {
        var soldier = activeSoldiers[i];

        var MAX_ROWS = 10;
        var SOLDIERS_PER_ROW = 5;
        var SOLDIERS_PER_BLOCK = MAX_ROWS * SOLDIERS_PER_ROW;

        var blockIndex = Math.floor(i / SOLDIERS_PER_BLOCK);
        var indexInBlock = i % SOLDIERS_PER_BLOCK;

        var row = Math.floor(indexInBlock / SOLDIERS_PER_ROW);
        var col = indexInBlock % SOLDIERS_PER_ROW;

        var blockH = 0;
        if (blockIndex > 0) blockH = Math.ceil(blockIndex / 2) * (blockIndex % 2 === 1 ? 1 : -1);

        var blockOffset = blockH * (SOLDIERS_PER_ROW + 1) * LINE_GAP;
        var soldiersInThisBlock = Math.min(SOLDIERS_PER_BLOCK, count - blockIndex * SOLDIERS_PER_BLOCK);
        var rowSize = Math.min(SOLDIERS_PER_ROW, soldiersInThisBlock - row * SOLDIERS_PER_ROW);
        var startOffset = -(rowSize - 1) / 2.0;

        var offset = blockOffset + (startOffset + col) * LINE_GAP;
        var depthOffset = row * LINE_GAP;

        var tx = centerX + rightX * offset + fwdX * depthOffset;
        var tz = centerZ + rightZ * offset + fwdZ * depthOffset;

        var fy = findValidPosition(c.getWorld(), tx, pp.y, tz);
        
        soldier.setPosition(tx, fy, tz);
        
        var faceYaw = player.getYaw() + 180;
        if (faceYaw > 360) faceYaw -= 360;
        soldier.setRotations(0, faceYaw, faceYaw);
    }
}

function findValidPosition(world, x, y, z)
{
    var yi = Math.floor(y);
    for (var dy = 2; dy >= -3; dy--)
    {
        var cy = yi + dy;
        try {
            var b1 = world.getBlock(x, cy, z);
            var b2 = world.getBlock(x, cy + 1, z);
            var b3 = world.getBlock(x, cy + 2, z);
            if (!b1.isAir() && b2.isAir() && b3.isAir()) {
                return cy + 1;
            }
        } catch(e) {}
    }
    return y; // fallback
}

function findGroundY(world, x, y, z) {
    var yi = Math.floor(y);
    for (var dy = 10; dy >= -10; dy--) {
        var cy = yi + dy;
        try {
            var b1 = world.getBlock(x, cy, z);
            var b2 = world.getBlock(x, cy + 1, z);
            var b3 = world.getBlock(x, cy + 2, z);
            if (!b1.isAir() && b2.isAir() && b3.isAir()) {
                return cy + 1;
            }
        } catch(e) {}
    }
    return y;
}

// ==================== ANA DÖNGÜ (DOUBLE LOOP KORUMALI) ====================
function startLoop(c)
{
    if (mappet.get("nano_loop_running")) return;
    mappet.set("nano_loop_running", true);
    c.scheduleScript(LOOP_TICKS, function(ctx) { loop(ctx); });
}

function loop(ctx)
{
    mappet.set("nano_loop_running", false);

    var bringActive = mappet.get("nano_bring_active");
    var koruActive = mappet.get("nano_koru_active");
    if (!bringActive && !koruActive) return; 

    var soldiers = getSoldiers(ctx);
    if (soldiers.size() === 0) return;

    if (bringActive) {
        handleBring(ctx, soldiers);
    }
    
    if (koruActive) {
        var cName = mappet.get("nano_koru_commander");
        var koruCommander = ctx.getServer().getPlayer(cName);
        if (koruCommander) {
            handleKoru(ctx, soldiers, koruCommander);
        } else {
            // Komutan oyunda degilse korumayi kapat
            mappet.set("nano_koru_active", false);
        }
    }
    
    startLoop(ctx);
}

// ═══════════════ KORU MANTIĞI ═══════════════
function handleKoru(ctx, soldiers, commander)
{
    var pp = commander.getPosition();
    
    var activeSoldiers = [];
    for (var i = 0; i < soldiers.size(); i++) {
        var s = soldiers.get(i);
        if (s && !isOmni(s)) {
            var mem = getMem(s.getUniqueId());
            if (!mem.bekle) activeSoldiers.push(s);
        }
    }
    
    var count = activeSoldiers.length;
    if (count === 0) return;

    var radius = 3.0; 
    var angleStep = (Math.PI * 2) / count;
    var arrivedCount = 0;

    for (var i = 0; i < count; i++) {
        var s = activeSoldiers[i];
        
        var angle = i * angleStep;
        var tx = pp.x + radius * Math.cos(angle);
        var tz = pp.z + radius * Math.sin(angle);
        
        var sp = s.getPosition();
        var dx = tx - sp.x; var dz = tz - sp.z;
        var mem = getMem(s.getUniqueId());
        
        if (Math.sqrt(dx*dx + dz*dz) > 1.5) {
            if (Math.sqrt(Math.pow(tx - mem.tx, 2) + Math.pow(tz - mem.tz, 2)) > 2.0) {
                s.clearEntityPatrols();
                s.addEntityPatrol(tx, pp.y, tz, 1.2, false, "");
                mem.tx = tx;
                mem.tz = tz;
                mem.arrived = false;
            }
        } else {
            arrivedCount++;
            if (!mem.arrived) {
                s.clearEntityPatrols();
                s.setMotion(0,0,0);
                mem.arrived = true;
            }
            var lookYaw = Math.atan2(-(tx - pp.x), (tz - pp.z)) * 180 / Math.PI;
            s.setRotations(0, lookYaw, lookYaw);
        }
    }

    if (arrivedCount === count) {
        var shieldActive = mappet.get("nano_koru_shield_active");
        if (!shieldActive) {
            mappet.set("nano_koru_shield_active", true);
            ctx.scheduleScript(1, function(c2) {
                c2.executeCommand("mp script exec " + commander.getName() + " kalkan.js");
            });
        }
    }
}

// ═══════════════ GETİR MANTIĞI ═══════════════
function handleBring(ctx, soldiers)
{
    var targetName = mappet.get("nano_bring_target");
    var bringUUID = mappet.get("nano_bring_soldier");

    var soldier = null;
    if (bringUUID) {
        for (var i = 0; i < soldiers.size(); i++) {
            if (soldiers.get(i) && soldiers.get(i).getUniqueId() === bringUUID) {
                soldier = soldiers.get(i); break;
            }
        }
    }
    
    if (!soldier) {
        mappet.set("nano_bring_active", false);
        return;
    }

    var targetPlayer = ctx.getServer().getPlayer(targetName);
    if (!targetPlayer) {
        soldier.clearEntityPatrols();
        mappet.set("nano_bring_active", false);
        return;
    }

    var sp = soldier.getPosition();
    var tp = targetPlayer.getPosition();
    var mem = getMem(soldier.getUniqueId());
    
    var dx = tp.x - sp.x; var dz = tp.z - sp.z;
    if (Math.sqrt(dx*dx + dz*dz) < BRING_ARRIVE)
    {
        soldier.clearEntityPatrols();
        soldier.setMotion(0,0,0);
        
        ctx.executeCommand("mp dialogue open " + targetName + " nano");
        
        mappet.set("nano_bring_active", false);
        mappet.set("nano_bring_soldier", null);
        mem.tx = 0; mem.tz = 0;
    } else {
        if (Math.sqrt(Math.pow(tp.x - mem.tx, 2) + Math.pow(tp.z - mem.tz, 2)) > 3.0) {
            soldier.clearEntityPatrols();
            soldier.addEntityPatrol(tp.x, tp.y, tp.z, 1.2, false, "");
            mem.tx = tp.x;
            mem.tz = tp.z;
        }
    }
}