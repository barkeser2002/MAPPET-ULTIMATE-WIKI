// =====================================================================
//  EZOBE YETENEKLERI (KALKAN & KARA DELIK)
// =====================================================================

// --- AYARLAR (CONFIG) ---
var CONFIG = {
    // 1) Kalkan Ayarları
    kalkan_yaricap: 2.0,           // Kalkanın büyüklüğü (eski: 3.0)
    kalkan_itme_gucu: 10.0,         // Normal canavarları ve oyuncuları itme gücü
    kalkan_mermi_itme_gucu: 100.0,   // Oklara ve mermilere uygulanacak ters güç
    kalkan_mermi_algilama: 100.0,    // Okları ne kadar uzaktan algılayıp geri sekeceği

    // 2) Kara Delik Ayarları
    karadelik_menzil: 50.0,        // Lazerin gideceği en uzak mesafe
    karadelik_sure_saniye: 10,     // Karadeliğin açık kalma süresi (10 saniye)
    karadelik_cekim_gucu: 3.8,     // İçine çekme gücü
    karadelik_cekim_alani: 10.0,   // Hangi mesafeden itibaren varlıkları çekmeye başlayacağı (10 blok)
    karadelik_yok_etme_capi: 10.0, // Etrafındaki blokları yutma çapı (10 blok)
    karadelik_tetikleme_mesafe: 2.5 // Çekilen kişi bu mesafeye gelince komut çalışır
};
// -------------------------

// =====================================================================
//  KALKAN YETENEĞİ
//  Kullanım: "skills" scriptini "kalkan" fonksiyonu ile çalıştır.
// =====================================================================
function kalkan(c) {
    var player = c.getPlayer() || c.getSubject();
    if (!player) return;

    var dmg = c.getValue("damage");
    if (dmg != null) {
        var subject = c.getSubject(); 
        var attacker = c.getObject(); 
        if (subject && subject.isPlayer() && subject.getStates().getNumber("kalkan_aktif") > 0) {
            c.cancel();
            if (attacker && attacker.isLivingBase()) {
                attacker.damage(dmg);
            }
        }
        return;
    }

    var states = player.getStates();
    if (states.getNumber("kalkan_aktif") > 0) {
        states.setNumber("kalkan_aktif", 0);
        player.send("§cKalkan deaktif edildi.");
    } else {
        states.setNumber("kalkan_aktif", 1);
        player.send("§bKalkan aktif edildi.");
        c.scheduleScript(1, kalkanLoop);
    }
}

function kalkanLoop(c) {
    var p = c.getPlayer();
    if (!p || p.getStates().getNumber("kalkan_aktif") <= 0) return;

    var w = c.getWorld();
    var pos = p.getPosition();
    var R = CONFIG.kalkan_yaricap;
    
    var pt = mappet.getParticleType("happyVillager");
    if (pt) {
        for (var i = 0; i < 20; i++) {
            var u = Math.random();
            var v = Math.random();
            var theta = 2 * Math.PI * u;
            var phi = Math.acos(2 * v - 1);
            var x = pos.x + R * Math.sin(phi) * Math.cos(theta);
            var y = pos.y + (p.getEyeHeight() / 2) + R * Math.sin(phi) * Math.sin(theta);
            var z = pos.z + R * Math.cos(phi);
            w.spawnParticles(pt, true, x, y, z, 1, 0, 0, 0, 0);
        }
    }

    var maxCheck = Math.max(R, CONFIG.kalkan_mermi_algilama);
    var ents = w.getEntities(pos.x, pos.y + p.getEyeHeight() / 2, pos.z, maxCheck);
    
    for (var i = 0; i < ents.size(); i++) {
        var e = ents.get(i);
        if (e.isSame(p)) continue;
        
        var ep = e.getPosition();
        var dx = ep.x - pos.x;
        var dy = ep.y - (pos.y + p.getEyeHeight() / 2);
        var dz = ep.z - pos.z;
        var dist = Math.sqrt(dx*dx + dy*dy + dz*dz);
        if (dist < 0.1) continue;

        var eid = e.getEntityId();
        var isProjectile = (eid === "minecraft:arrow" || eid === "minecraft:potion" || eid === "minecraft:snowball" || eid === "minecraft:llama_spit" || eid === "minecraft:fireball");

        if (isProjectile) {
            if (dist < CONFIG.kalkan_mermi_algilama) {
                var f = CONFIG.kalkan_mermi_itme_gucu;
                e.setMotion((dx/dist)*f, (dy/dist)*f + 0.5, (dz/dist)*f);
            }
        } else {
            if (dist < R) {
                var f2 = CONFIG.kalkan_itme_gucu;
                e.setMotion((dx/dist)*f2, 0.5, (dz/dist)*f2);
            }
        }
    }

    c.scheduleScript(1, kalkanLoop);
}

// =====================================================================
//  KARA DELİK YETENEĞİ
// =====================================================================

function spawnSafeFallingBlockAndSuck(ctx, cx, cy, cz, x, y, z, blockId, meta) {
    var w = ctx.getWorld();
    var fb = null;
    try {
        var nbt = mappet.createCompound(
            '{Block:"' + blockId + '",Data:' + meta +
            ',Time:1,DropItem:0b,HurtEntities:0b,NoGravity:1b}'
        );
        fb = w.spawnEntity("minecraft:falling_block", x, y, z, nbt);
    } catch (e) { fb = null; }
    
    if (!fb) return;

    var dx = cx - x;
    var dy = cy - y;
    var dz = cz - z;
    var dist = Math.sqrt(dx*dx + dy*dy + dz*dz);
    
    // Saniyede 1 block hizi ile merkeze dogsru ucsun (hizli olsun)
    var speed = 1.0; 
    if (dist < 0.1) dist = 0.1;
    
    var ticksToReach = Math.ceil(dist / speed);
    if (ticksToReach < 1) ticksToReach = 1;

    try { 
        fb.setMotion((dx/dist)*speed, (dy/dist)*speed, (dz/dist)*speed); 
    } catch (e) {}

    // Merkeze vardigi an silinmesi lazim
    (function (entity) {
        ctx.scheduleScript(ticksToReach, function () {
            try { entity.remove(); } catch (e) {}
        });
    })(fb);
}

function karadelik(c) {
    var p = c.getPlayer();
    if (!p) return;

    var w = c.getWorld();
    var pPos = p.getPosition();
    var look = p.getLook();
    var startX = pPos.x;
    var startY = pPos.y + p.getEyeHeight();
    var startZ = pPos.z;

    var ray = p.rayTrace(CONFIG.karadelik_menzil);
    var hitX, hitY, hitZ;

    if (ray && ray.isBlock()) {
        var bpos = ray.getBlock();
        hitX = bpos.x + 0.5;
        hitY = bpos.y + 0.5;
        hitZ = bpos.z + 0.5;
    } else if (ray && ray.isEntity()) {
        var ep = ray.getEntity().getPosition();
        hitX = ep.x; 
        hitY = ep.y + ray.getEntity().getHeight() / 2; 
        hitZ = ep.z;
    } else {
        hitX = startX + look.x * CONFIG.karadelik_menzil;
        hitY = startY + look.y * CONFIG.karadelik_menzil;
        hitZ = startZ + look.z * CONFIG.karadelik_menzil;
    }

    // İnce Lazer Çizimi (happyVillager)
    var dist = Math.sqrt((hitX-startX)*(hitX-startX) + (hitY-startY)*(hitY-startY) + (hitZ-startZ)*(hitZ-startZ));
    var ptDust = mappet.getParticleType("happyVillager");
    for (var i = 0; i < dist; i += 0.5) {
        var px = startX + look.x * i;
        var py = startY + look.y * i;
        var pz = startZ + look.z * i;
        if (ptDust) w.spawnParticles(ptDust, true, px, py, pz, 1, 0.0, 0.0, 0.0, 0.0);
    }
    
    w.playSound("minecraft:entity.wither.shoot", startX, startY, startZ, 1.0, 0.5);

    var totalTicks = CONFIG.karadelik_sure_saniye * 20;
    var t = 0;
    var savedBlocks = [];
    var savedMap = {};
    var airState = mappet.createBlockState("minecraft:air", 0);
    var triggeredEntities = {};

    function destroySphereAndSuck(ctx, ox, oy, oz, radius) {
        var r2 = radius * radius;
        var scan = Math.ceil(radius);
        for (var bdx = -scan; bdx <= scan; bdx++) {
            for (var bdy = -scan; bdy <= scan; bdy++) {
                for (var bdz = -scan; bdz <= scan; bdz++) {
                    if (bdx*bdx + bdy*bdy + bdz*bdz <= r2) {
                        var bxi = Math.floor(ox) + bdx;
                        var byi = Math.floor(oy) + bdy;
                        var bzi = Math.floor(oz) + bdz;
                        var key = bxi + "," + byi + "," + bzi;
                        if (!savedMap[key]) {
                            try {
                                var bs = w.getBlock(bxi, byi, bzi);
                                var bid = bs.getBlockId();
                                if (bid !== "minecraft:air" && bid !== "minecraft:bedrock" && bid !== "minecraft:barrier") {
                                    var meta = bs.getMeta();
                                    
                                    savedBlocks.push({ x: bxi, y: byi, z: bzi, s: bs });
                                    savedMap[key] = true;
                                    w.setBlock(airState, bxi, byi, bzi);
                                    
                                    // Bloğu uçan entity (falling block) olarak merkeze fırlat
                                    spawnSafeFallingBlockAndSuck(ctx, hitX, hitY, hitZ, bxi + 0.5, byi + 0.5, bzi + 0.5, bid, meta);
                                }
                            } catch (e) {}
                        }
                    }
                }
            }
        }
    }

    function restoreBatch(ctx, startIdx) {
        var end = Math.min(startIdx + 200, savedBlocks.length);
        var ptP = mappet.getParticleType("portal");
        for (var ri = startIdx; ri < end; ri++) {
            var rb = savedBlocks[ri];
            try {
                if (w.getBlock(rb.x, rb.y, rb.z).getBlockId() === "minecraft:air") {
                    w.setBlock(rb.s, rb.x, rb.y, rb.z);
                    if (ptP && (ri % 3 === 0)) w.spawnParticles(ptP, true, rb.x+0.5, rb.y+0.5, rb.z+0.5, 1, 0.2, 0.2, 0.2, 0.01);
                }
            } catch (e) {}
        }
        if (end < savedBlocks.length) {
            ctx.scheduleScript(2, function(c3) { restoreBatch(c3, end); });
        } else {
            w.playSound("minecraft:block.beacon.activate", hitX, hitY, hitZ, 2.0, 1.4);
        }
    }

    function bhLoop(ctx) {
        if (t >= totalTicks) {
            w.playSound("minecraft:entity.generic.explode", hitX, hitY, hitZ, 3.0, 0.5);
            var ptHuge = mappet.getParticleType("hugeexplosion");
            if (ptHuge) w.spawnParticles(ptHuge, true, hitX, hitY, hitZ, 3, 1.0, 1.0, 1.0, 0.1);
            restoreBatch(ctx, 0);
            return;
        }

        // 2 Blokluk Küresel Kara Delik Görünümü (happyVillager)
        var ptHappy = mappet.getParticleType("happyVillager");
        var bhRadius = 2.0;
        if (ptHappy) {
            for (var i = 0; i < 40; i++) {
                var u = Math.random();
                var v = Math.random();
                var theta = 2 * Math.PI * u;
                var phi = Math.acos(2 * v - 1);
                var rx = hitX + bhRadius * Math.sin(phi) * Math.cos(theta);
                var ry = hitY + bhRadius * Math.sin(phi) * Math.sin(theta);
                var rz = hitZ + bhRadius * Math.cos(phi);
                
                // Merkeze doğru emilen happyVillager particle'ları
                w.spawnParticles(ptHappy, true, rx, ry, rz, 1, (hitX-rx)*0.15, (hitY-ry)*0.15, (hitZ-rz)*0.15, 0.1);
            }
        }
        
        if (t % 15 === 0) {
            w.playSound("minecraft:block.portal.ambient", hitX, hitY, hitZ, 3.0, 0.5);
        }

        // Blokları hızlıca içine çek (Yarıçapı hızla 15'e büyüt)
        var currentRadius = Math.min(CONFIG.karadelik_yok_etme_capi, 2.0 + (t / 5)); 
        if (t % 2 === 0) {
            destroySphereAndSuck(ctx, hitX, hitY, hitZ, currentRadius);
        }

        // Çok güçlü çekim kuvveti
        var ents = w.getEntities(hitX, hitY, hitZ, CONFIG.karadelik_cekim_alani);
        for (var i = 0; i < ents.size(); i++) {
            var e = ents.get(i);
            
            // "Ezoic" oyuncusu ve atıcı (caster) tamamen muaf
            var eName = "";
            try { eName = e.getName(); } catch (err) {}
            if (eName === "Ezoic" || e.isSame(p)) continue; 
            
            // Düşen blokları kendimiz siliyoruz, tekrar döngüde etki etmesin diye atla
            var eidName = "";
            try { eidName = e.getEntityId(); } catch (err) {}
            if (eidName === "minecraft:falling_block") continue;

            var ep = e.getPosition();
            var dx = hitX - ep.x;
            var dy = hitY - ep.y;
            var dz = hitZ - ep.z;
            var d = Math.sqrt(dx*dx + dy*dy + dz*dz);
            if (d < 0.1) continue;

            var force = CONFIG.karadelik_cekim_gucu * (1 - (d / CONFIG.karadelik_cekim_alani));
            if (force < 0.5) force = 0.5;
            
            e.setMotion((dx/d)*force, (dy/d)*force + 0.1, (dz/d)*force);
            e.setFallDistance(0);

            if (d < CONFIG.karadelik_tetikleme_mesafe) {
                var uuid = e.getUniqueId ? e.getUniqueId() : e.getName();
                if (!triggeredEntities[uuid]) {
                    triggeredEntities[uuid] = true;
                    try {
                        e.executeCommand("mp event trigger @s ezoblack");
                    } catch(err) {}
                }
            }
        }

        t++;
        ctx.scheduleScript(1, bhLoop);
    }

    c.scheduleScript(1, bhLoop);
}