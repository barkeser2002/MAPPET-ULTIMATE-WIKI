var Config = {
    // Sadece bu isme sahip olan oyuncu güçleri kullanabilir
    AllowedPlayer: "Ezoic",
    
    // Klon yetenekleri
    CloneDistance: 10,
    CloneVanishDistance: 4,
    
    // Boyun kırma (Kamera kilitleme)
    CameraLockRadius: 15,
    CameraLockDuration: 200, // 10 saniye (200 tick)
    
    // Lanetli objeler
    CursedObjectDamage: 5,
    
    // Lanetli moblar
    MobStareRadius: 15,
    MobStareDuration: 200, // 10 saniye (200 tick)
    
    // Mermi dondurma
    FreezeRadius: 5
};

function checkPermission(player) {
    if (!player) return false;
    if (player.getName() !== Config.AllowedPlayer) {
        player.send("§cBu karanlık güçleri kullanmaya yetkin yok! Sadece " + Config.AllowedPlayer + " kullanabilir.");
        return false;
    }
    return true;
}

function yardim(c) {
    var player = c.getSubject();
    if (!checkPermission(player)) return;
    
    player.send("§5=========== §dLanetli Güçler Scripti §5===========");
    player.send("§e1. Eşya (Item) Fonksiyon İsimleri:");
    player.send("§7- §fsahte_klon§7: Ormanda seni izleyen sahte klon bırakır.");
    player.send("§7- §fboyun_kir§7: Yakındaki (15 blok) oyuncunun kamerasını sana kilitler.");
    player.send("§7- §flanetli_yuksel§7: Baktığın objeyi veya bloğu havaya kaldırır.");
    player.send("§7- §flanetli_saldir§7: Havaya kalkan objeleri baktığın hedefe mermi gibi fırlatır.");
    player.send("§7- §flanetli_moblar§7: 15 blok etraftaki mobları hedefe sabitler.");
    player.send("§7- §fmermi_dondurma§7: Etrafındaki tüm mermileri/okları havada dondurur (Aç/Kapat).");
    player.send("§7- §fkacis_klonu§7: Tüm eventleri klona kopyalayıp rastgele ışınlanarak kaçarsın.");
    player.send("");
    player.send("§e2. Sohbet (Chat) Kısayolları:");
    player.send("§7- Sohbete §fklon§7 yazarsan: Direkt 'kacis_klonu' çalışır.");
    player.send("§7- Sohbete §fyüksel§7 yazarsan: Baktığın objeyi havaya kaldırır.");
    player.send("§7- Sohbete §fsaldır§7 yazarsan: Havadaki objeleri fırlatır.");
    player.send("§7- Sohbete §fyardım§7 yazarsan: Bu menüyü gösterir.");
    player.send("§5==============================================");
}

function sahte_klon(c) {
    var player = c.getSubject();
    if (!checkPermission(player)) return;
    
    var pos = player.getPosition();
    var world = c.getWorld();
    var look = player.getLook();
    var spawnX = pos.x + look.x * Config.CloneDistance;
    var spawnY = pos.y;
    var spawnZ = pos.z + look.z * Config.CloneDistance;
    
    var clone = world.spawnNpc("default", spawnX, spawnY, spawnZ);
    if (!clone) {
        player.send("§cKlon oluşturulamadı!");
        return;
    }
    
    var morph = mappet.createMorph('{Name:"blockbuster.alex",Skin:"' + player.getSkin() + '"}');
    clone.setMorph(morph);
    player.send("§7[Sistem] §aSahte klon ormanın derinliklerinde belirdi.");
    
    function cloneLoop(context) {
        try {
            if (clone.getHp() <= 0) return;
            var pPos = player.getPosition();
            var cPos = clone.getPosition();
            var dist = Math.sqrt(Math.pow(pPos.x-cPos.x,2) + Math.pow(pPos.y-cPos.y,2) + Math.pow(pPos.z-cPos.z,2));
            
            if (dist < Config.CloneVanishDistance) {
                world.spawnParticles("largesmoke", false, cPos.x, cPos.y+1, cPos.z, 50, 0.5, 1, 0.5, 0.05);
                clone.remove();
            } else {
                clone.observe(player);
                context.scheduleScript(2, cloneLoop);
            }
        } catch(e) {}
    }
    c.scheduleScript(2, cloneLoop);
}

function boyun_kir(c) {
    var player = c.getSubject();
    if (!checkPermission(player)) return;
    
    var pos = player.getPosition();
    var players = c.getServer().getEntities("@a");
    var target = null;
    var minDist = Config.CameraLockRadius;
    
    for each (var p in players) {
        if (p.getName() === player.getName()) continue;
        var pPos = p.getPosition();
        var dist = Math.sqrt(Math.pow(pos.x-pPos.x,2) + Math.pow(pos.y-pPos.y,2) + Math.pow(pos.z-pPos.z,2));
        if (dist < minDist) {
            minDist = dist;
            target = p;
        }
    }
    
    if (!target) {
        player.send("§cYakında kilitlenecek oyuncu yok!");
        return;
    }
    
    player.send("§a" + target.getName() + " adlı oyuncunun boynu kırıldı ve sana kilitlendi!");
    target.send("§cBirisi boynunu kilitledi! Ona bakmaktan kendini alamıyorsun.");

    var ticks = 0;
    function lockLoop(context) {
        if (ticks > Config.CameraLockDuration) return;
        ticks++;
        
        try {
            var myPos = player.getPosition();
            var tPos = target.getPosition();
            var dx = myPos.x - tPos.x;
            var dy = (myPos.y + player.getEyeHeight()) - (tPos.y + target.getEyeHeight());
            var dz = myPos.z - tPos.z;
            var yaw = Math.atan2(dz, dx) * 180 / Math.PI - 90;
            var distXZ = Math.sqrt(dx*dx + dz*dz);
            var pitch = -Math.atan2(dy, distXZ) * 180 / Math.PI;
            target.setRotations(pitch, yaw, yaw);
        } catch(e) {}
        
        context.scheduleScript(1, lockLoop);
    }
    c.scheduleScript(1, lockLoop);
}

function lanetli_yuksel(c) {
    var player = c.getSubject();
    if (!checkPermission(player)) return;
    
    var ray = player.rayTrace(15);
    if (ray.isEntity()) {
        var ent = ray.getEntity();
        if (!ent.isPlayer()) {
            ent.getStates().setNumber("LanetliObje", 1);
            var data = ent.getFullData();
            data.setByte("NoGravity", 1);
            ent.setFullData(data);
            ent.setMotion(0, 0.15, 0);
            c.getWorld().spawnParticles("witchMagic", false, ent.getPosition().x, ent.getPosition().y, ent.getPosition().z, 20, 0.5, 0.5, 0.5, 0.1);
            player.send("§aVarlık lanetlendi ve yükseliyor!");
        } else {
            player.send("§cOyuncuları lanetleyemezsin!");
        }
    } else if (ray.isBlock()) {
        var bPos = ray.getBlock();
        var state = c.getWorld().getBlockState(bPos.x, bPos.y, bPos.z);
        if (state.getBlockId() !== "minecraft:air") {
            c.getWorld().setBlock(mappet.createBlockState("minecraft:air", 0), bPos.x, bPos.y, bPos.z);
            var npc = c.getWorld().spawnNpc("default", bPos.x + 0.5, bPos.y, bPos.z + 0.5);
            if (npc) {
                var morph = mappet.createMorph('{Name:"blockbuster.block",Block:"' + state.getBlockId() + '"}');
                npc.setMorph(morph);
                npc.getStates().setNumber("LanetliObje", 1);
                var data = npc.getFullData();
                data.setByte("NoGravity", 1);
                npc.setFullData(data);
                npc.setMotion(0, 0.15, 0);
                c.getWorld().spawnParticles("witchMagic", false, bPos.x + 0.5, bPos.y, bPos.z + 0.5, 20, 0.5, 0.5, 0.5, 0.1);
                player.send("§aBlok lanetlendi ve yükseliyor!");
            }
        }
    } else {
        player.send("§cBir hedefe bakmalısın!");
    }
}

function lanetli_saldir(c) {
    var player = c.getSubject();
    if (!checkPermission(player)) return;
    
    var ray = player.rayTrace(50);
    if (ray.isEntity() && ray.getEntity().isPlayer()) {
        var target = ray.getEntity();
        var allEntities = c.getServer().getEntities("@e");
        var cursed = [];
        for each (var e in allEntities) {
            if (e.getStates().has("LanetliObje") && e.getStates().getNumber("LanetliObje") === 1) {
                cursed.push(e);
            }
        }
        if (cursed.length === 0) {
            player.send("§cEtrafta uçan lanetli obje yok! Önce 'yüksel' kullan.");
            return;
        }
        player.send("§aLanetli objeler " + target.getName() + " oyuncusuna fırlatılıyor!");
        for each (var obj in cursed) {
            startHoming(c, obj, target);
        }
    } else {
        player.send("§cSaldırı için bir oyuncuya bakmalısın!");
    }
}

function startHoming(c, obj, target) {
    var ticks = 0;
    function homingLoop(context) {
        if (ticks > 100) {
            try {
                var data = obj.getFullData();
                data.setByte("NoGravity", 0);
                obj.setFullData(data);
                obj.getStates().setNumber("LanetliObje", 0);
            } catch(e) {}
            return;
        }
        ticks++;
        try {
            var oPos = obj.getPosition();
            var tPos = target.getPosition();
            var dx = tPos.x - oPos.x;
            var dy = (tPos.y + target.getEyeHeight()/2) - oPos.y;
            var dz = tPos.z - oPos.z;
            var dist = Math.sqrt(dx*dx + dy*dy + dz*dz);
            if (dist < 1.5) {
                target.damage(Config.CursedObjectDamage);
                c.getWorld().spawnParticles("explosion", false, oPos.x, oPos.y, oPos.z, 5, 0.5, 0.5, 0.5, 0.1);
                obj.remove();
                return;
            }
            var speed = 0.8;
            obj.setMotion((dx/dist)*speed, (dy/dist)*speed, (dz/dist)*speed);
            c.getWorld().spawnParticles("witchMagic", false, oPos.x, oPos.y, oPos.z, 2, 0.1, 0.1, 0.1, 0);
            context.scheduleScript(1, homingLoop);
        } catch(e) {}
    }
    c.scheduleScript(1, homingLoop);
}

function lanetli_moblar(c) {
    var player = c.getSubject();
    if (!checkPermission(player)) return;
    
    var ray = player.rayTrace(50);
    if (ray.isEntity() && ray.getEntity().isPlayer()) {
        var target = ray.getEntity();
        player.send("§aEtraftaki moblar " + target.getName() + " oyuncusuna kilitlendi!");
        var allMobs = c.getServer().getEntities("@e");
        var cursedMobs = [];
        var tPos = target.getPosition();
        for each (var m in allMobs) {
            if (m.isPlayer() || m.isItem()) continue;
            var name = m.getMinecraftEntity().getName().toLowerCase();
            if (name === "item" || name === "unknown") continue;
            var mPos = m.getPosition();
            var dist = Math.sqrt(Math.pow(mPos.x-tPos.x,2) + Math.pow(mPos.y-tPos.y,2) + Math.pow(mPos.z-tPos.z,2));
            if (dist <= Config.MobStareRadius) {
                cursedMobs.push(m);
            }
        }
        var ticks = 0;
        function stareLoop(context) {
            if (ticks > Config.MobStareDuration) return;
            ticks++;
            for each (var m in cursedMobs) {
                try {
                    m.observe(target);
                } catch(e) {}
            }
            context.scheduleScript(1, stareLoop);
        }
        c.scheduleScript(1, stareLoop);
    } else {
        player.send("§cBir oyuncuya bakmalısın!");
    }
}

function mermi_dondurma(c) {
    var player = c.getSubject();
    if (!checkPermission(player)) return;
    
    if (player.getStates().has("MermiDondurma")) {
        player.getStates().remove("MermiDondurma");
        player.send("§cMermi Dondurma Deaktif Edildi.");
    } else {
        player.getStates().setNumber("MermiDondurma", 1);
        player.send("§aMermi Dondurma Aktif Edildi!");
        function freezeLoop(context) {
            if (!player.getStates().has("MermiDondurma")) return;
            var pos = player.getPosition();
            var entities = c.getServer().getEntities("@e");
            for each (var e in entities) {
                try {
                    var className = e.getMinecraftEntity().getClass().getSimpleName().toLowerCase();
                    var isProj = className.indexOf("arrow") !== -1 || 
                                 className.indexOf("fireball") !== -1 || 
                                 className.indexOf("snowball") !== -1 || 
                                 className.indexOf("potion") !== -1 || 
                                 className.indexOf("bullet") !== -1 || 
                                 className.indexOf("spit") !== -1 ||
                                 className.indexOf("trident") !== -1;
                    if (isProj) {
                        var ePos = e.getPosition();
                        var dist = Math.sqrt(Math.pow(pos.x-ePos.x,2) + Math.pow(pos.y-ePos.y,2) + Math.pow(pos.z-ePos.z,2));
                        if (dist <= Config.FreezeRadius) {
                            var data = e.getFullData();
                            data.setByte("NoGravity", 1);
                            e.setFullData(data);
                            e.setMotion(0, 0, 0);
                            c.getWorld().spawnParticles("enchantmenttable", false, ePos.x, ePos.y, ePos.z, 2, 0.1, 0.1, 0.1, 0);
                        }
                    }
                } catch(e) {}
            }
            context.scheduleScript(1, freezeLoop);
        }
        c.scheduleScript(1, freezeLoop);
    }
}

function kacis_klonu(c) {
    var player = c.getSubject();
    if (!checkPermission(player)) return;
    
    var pos = player.getPosition();
    var world = c.getWorld();
    
    var npc = world.spawnNpc("default", pos.x, pos.y, pos.z);
    if (!npc) {
        player.send("§cKaçış klonu oluşturulamadı!");
        return;
    }
    
    var morph = player.getMorph();
    if (morph) {
        npc.setMorph(morph);
    } else {
        npc.setMorph(mappet.createMorph('{Name:"blockbuster.alex",Skin:"' + player.getSkin() + '"}'));
    }
    
    var keys = player.getStates().keys();
    for each (var key in keys) {
        if (player.getStates().isNumber(key)) {
            npc.getStates().setNumber(key, player.getStates().getNumber(key));
        } else if (player.getStates().isString(key)) {
            npc.getStates().setString(key, player.getStates().getString(key));
        }
    }
    
    player.getStates().clear();
    player.clearAllRepeatingCommands();
    try { player.closeUI(); } catch(e) {}
    try { player.closeAllHUD(); } catch(e) {}
    
    world.spawnParticles("explosion", false, pos.x, pos.y+1, pos.z, 20, 0.5, 1, 0.5, 0.1);
    
    var angle = Math.random() * Math.PI * 2;
    var distance = 10 + Math.random() * 10;
    var rx = Math.cos(angle) * distance;
    var rz = Math.sin(angle) * distance;
    
    var newX = pos.x + rx;
    var newZ = pos.z + rz;
    var newY = pos.y + 20;
    
    var foundY = pos.y + 5;
    for (var i = 0; i < 40; i++) {
        var checkY = newY - i;
        var state = world.getBlockState(Math.floor(newX), Math.floor(checkY), Math.floor(newZ));
        if (state && state.getBlockId() !== "minecraft:air") {
            foundY = checkY + 1;
            break;
        }
    }
    
    player.setPosition(newX, foundY, newZ);
    player.executeCommand("/effect @s resistance 3 5 true");
    world.spawnParticles("portal", false, newX, foundY+1, newZ, 50, 0.5, 1, 0.5, 0.1);
    
    player.send("§aTüm lanetlerini ve olayları bir klona bırakıp kaçtın!");
}

function main(c) {
    var msg = c.getValue("message");
    if (msg != null) {
        var lowerMsg = String(msg).toLowerCase();
        
        // Chat eventlerinde "Ezoic" kontrolü yapıp boş log atmasın diye yardım vs kontrolünden önce check ediyoruz
        var player = c.getSubject();
        if (!player) return;
        
        if (lowerMsg === "yardım" || lowerMsg === "yardim") {
            yardim(c);
            try { c.cancel(); } catch(e) {}
        }
        else if (lowerMsg === "klon") {
            kacis_klonu(c);
            try { c.cancel(); } catch(e) {}
        } 
        else if (lowerMsg === "yüksel" || lowerMsg === "yuksel") {
            lanetli_yuksel(c);
            try { c.cancel(); } catch(e) {}
        } 
        else if (lowerMsg === "saldır" || lowerMsg === "saldir") {
            lanetli_saldir(c);
            try { c.cancel(); } catch(e) {}
        }
    }
}