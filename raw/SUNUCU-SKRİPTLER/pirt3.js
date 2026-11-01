// ============================================================================
// Mappet 1.12.2 - Siyah Duman Kasırga Lazer Büyüsü (Hiper Lazer - Otomatik Onarılan Krater)
// Dosya Yolu: c:/Users/jasb/Desktop/mappet-arsiv/white_particle_spell.js
// Kurulum: minecraft/saves/<DÜNYA_ADI>/mappet/scripts/ Klasörüne yerleştirin.
// ============================================================================

// --- GENEL BÜYÜ YAPILANDIRMASI ---
var SPELL_CONFIG = {
    // Patlama Parametreleri
    CRATER_RADIUS: 15,          // 15 blok yarıçap = 30 blok genişliğinde/çapında krater
    DAMAGE_RADIUS: 15,          // Hasar yarıçapı
    DAMAGE_AMOUNT: 120.0,      // Hasar miktarı (600 kalp!)
    
    // Projecktif / Lazer Hızı
    PROJECTILE_SPEED: 20.00,    // Ballistik füze hızı (Ultra hiper-sonik - 20.0 blok/tick!)
    PROJECTILE_MAX_TICKS: 45,   // Maksimum lazer menzil süresi
    
    // Şarj Aşaması (Aura)
    ORBIT_TICKS: 8,             // 0.4 saniye şarj süresi (8 tick!)
    ORBIT_ROTATION_SPEED: 45.0, // Kasırga dönüş hızı (45.0x ultra hızlı sarmal!)

    // Fallingdust Blok Durumu (Siyah fallingdust için)
    FALLINGDUST_BLOCK_STATE: 173, // 173 = Kömür Bloğu (Siyah toz)
    
    // Partiküller (Siyah fallingdust ve mor portal)
    PARTICLE_AURA_1: "fallingdust", // Siyah toz partikülü
    PARTICLE_AURA_2: "fallingdust", // Siyah toz partikülü
    PARTICLE_AURA_3: "portal",      // Mor/Karanlık kıvılcımlar
    
    PARTICLE_LASER_1: "smoke",
    PARTICLE_LASER_2: "fallingdust",
    PARTICLE_LASER_3: "portal",
    
    PARTICLE_EXPLODE_1: "smoke",
    PARTICLE_EXPLODE_2: "fallingdust",
    PARTICLE_EXPLODE_3: "portal",

    // Patlama Rejenerasyon Ayarları
    RESTORE_START_TICK: 100,          // Patlamadan 5 saniye sonra otomatik yenilenme başlar
    RESTORE_TICK_INTERVAL: 2,         // Katman başına yenilenme hızı (tick)
    PARTICLE_HEAL_1: "villagerHappy", // Yeşil iyileşme yıldızları
    PARTICLE_HEAL_2: "endRod",        // Efsanevi ışık partikülü
    PARTICLE_HEAL_3: "cloud"          // Duman/Bulut efekti
};

/**
 * Giriş fonksiyonu: Büyüyü başlatır.
 */
function main(c) {
    var subject = c.getSubject();
    if (subject === null || !subject.isPlayer()) {
        return;
    }

    var player = subject;
    var world = c.getWorld();
    var pos = player.getPosition();

    // Durum değerlerini sıfırla
    c.setValue("tick", 0);
    c.setValue("shooterUUID", player.getUniqueId());

    // Şarj toplama ses efekti (Karanlık ve düşük frekans)
    world.playSound("minecraft:entity.wither.ambient", pos.x, pos.y + 1.0, pos.z, 1.0, 0.5);

    // Şarj aşamasını başlat
    c.scheduleScript("runOrbit", 1);
}

/**
 * Gelişmiş Partikül Spawner Yardımcı Fonksiyonu:
 * fallingdust partikülünü siyah blok NBT/Argümanı ile çağırır.
 */
function spawnSpellParticle(world, typeName, x, y, z, count, dx, dy, dz, speed) {
    var pType = mappet.getParticleType(typeName);
    if (pType === null) return;

    if (typeName === "fallingdust") {
        world.spawnParticles(pType, false, x, y, z, count, dx, dy, dz, speed, SPELL_CONFIG.FALLINGDUST_BLOCK_STATE);
    } else {
        world.spawnParticles(pType, false, x, y, z, count, dx, dy, dz, speed);
    }
}

/**
 * Şarj (Aura) Aşaması: Siyah partiküller gökyüzünden sarmal çizerek oyuncunun içine akar.
 */
function runOrbit(c) {
    var player = c.getSubject();
    if (player === null || !player.isPlayer()) {
        return; 
    }

    var world = c.getWorld();
    var tick = c.getValue("tick");

    var pos = player.getPosition();
    var tFactor = tick / SPELL_CONFIG.ORBIT_TICKS; // 0.0 -> 1.0

    // Yüksek yoğunluklu sarmal
    for (var k = 0; k < 24; k++) {
        var subTick = tick + k / 24;
        var subT = subTick / SPELL_CONFIG.ORBIT_TICKS;
        if (subT > 1.0) subT = 1.0;

        var radius = 5.5 * (1.0 - subT) + 0.1;
        var angle = subTick * SPELL_CONFIG.ORBIT_ROTATION_SPEED;

        var py = pos.y + (4.5 * (1.0 - subT)) + 1.0;

        var px1 = pos.x + radius * Math.cos(angle);
        var pz1 = pos.z + radius * Math.sin(angle);
        spawnSpellParticle(world, SPELL_CONFIG.PARTICLE_AURA_1, px1, py, pz1, 8, 0.28, 0.28, 0.28, 0.05);
        spawnSpellParticle(world, SPELL_CONFIG.PARTICLE_AURA_3, px1, py, pz1, 5, 0.22, 0.22, 0.22, 0.02);

        var px2 = pos.x + radius * Math.cos(angle + Math.PI);
        var pz2 = pos.z + radius * Math.sin(angle + Math.PI);
        spawnSpellParticle(world, SPELL_CONFIG.PARTICLE_AURA_2, px2, py, pz2, 8, 0.28, 0.28, 0.28, 0.05);
        spawnSpellParticle(world, SPELL_CONFIG.PARTICLE_AURA_3, px2, py, pz2, 5, 0.22, 0.22, 0.22, 0.02);
    }

    if (tick % 10 === 0) {
        world.playSound("minecraft:entity.wither.ambient", pos.x, pos.y + 1.0, pos.z, 0.6, 0.5 + (tFactor * 0.4));
        world.playSound("minecraft:block.portal.ambient", pos.x, pos.y + 1.0, pos.z, 0.8, 0.7 + (tFactor * 0.5));
    }

    tick++;
    c.setValue("tick", tick);

    if (tick < SPELL_CONFIG.ORBIT_TICKS) {
        c.scheduleScript("runOrbit", 1);
    } else {
        fireProjectile(c);
    }
}

/**
 * Fırlatma Aşaması: Lazer hareketini hazırlar.
 */
function fireProjectile(c) {
    var player = c.getSubject();
    if (player === null || !player.isPlayer()) {
        return;
    }

    var world = c.getWorld();
    var look = player.getLook();
    
    var eyeHeight = player.getEyeHeight();
    var startPos = player.getPosition().add(mappet.vector(0, eyeHeight - 0.2, 0));
    var projectilePos = startPos.add(look.multiply(1.0));

    world.playSound("minecraft:entity.enderdragon.growl", startPos.x, startPos.y, startPos.z, 1.5, 0.8);
    world.playSound("minecraft:entity.wither.shoot", startPos.x, startPos.y, startPos.z, 1.2, 0.6);

    c.setValue("projPos", projectilePos);
    c.setValue("projLook", look);
    c.setValue("projTick", 0);

    c.scheduleScript("runProjectile", 1);
}

/**
 * Lazer Aşaması: Siyah duman şeklinde düz lazer ışını fırlatır ve çarpışma kontrolü yapar.
 */
function runProjectile(c) {
    var world = c.getWorld();
    var shooterUUID = c.getValue("shooterUUID");
    
    var pos = c.getValue("projPos");
    var look = c.getValue("projLook");
    var projTick = c.getValue("projTick");

    var speed = SPELL_CONFIG.PROJECTILE_SPEED;
    var nextPos = pos.add(look.multiply(speed));

    var distance = pos.subtract(nextPos).length();
    var steps = Math.floor(distance / 0.15);
    if (steps < 1) steps = 1;
    for (var i = 0; i <= steps; i++) {
        var t = i / steps;
        var p = pos.add(look.multiply(speed * t));
        
        spawnSpellParticle(world, SPELL_CONFIG.PARTICLE_LASER_1, p.x, p.y, p.z, 3, 0.28, 0.28, 0.28, 0.05);
        spawnSpellParticle(world, SPELL_CONFIG.PARTICLE_LASER_2, p.x, p.y, p.z, 2, 0.25, 0.25, 0.25, 0.02);
        if (Math.random() < 0.6) {
            spawnSpellParticle(world, SPELL_CONFIG.PARTICLE_LASER_3, p.x, p.y, p.z, 2, 0.22, 0.22, 0.22, 0.02);
        }
    }

    var ray = world.rayTrace(pos.x, pos.y, pos.z, nextPos.x, nextPos.y, nextPos.z);
    var didHit = false;
    var hitPos = null;

    if (!ray.isMissed()) {
        if (ray.isEntity()) {
            var hitEntity = ray.getEntity();
            if (hitEntity !== null && hitEntity.getUniqueId() !== shooterUUID) {
                didHit = true;
                hitPos = ray.getHitPosition();
            }
        } else if (ray.isBlock()) {
            didHit = true;
            hitPos = ray.getHitPosition();
        }
    }

    if (didHit && hitPos !== null) {
        var cx = Math.floor(hitPos.x);
        var cy = Math.floor(hitPos.y);
        var cz = Math.floor(hitPos.z);
        
        var radius = SPELL_CONFIG.CRATER_RADIUS; 
        var rSq = radius * radius;
        
        c.setValue("hitCx", cx);
        c.setValue("hitCy", cy);
        c.setValue("hitCz", cz);

        var blocks = []; 
        var idMap = {};
        var idList = [];
        var minY = 999;
        var maxY = -999;

        // 1. Krater oluşmadan önce zemin bloklarını kaydet
        for (var dx = -radius; dx <= radius; dx++) {
            for (var dy = -radius; dy <= radius; dy++) {
                for (var dz = -radius; dz <= radius; dz++) {
                    if (dx*dx + dy*dy + dz*dz <= rSq) {
                        var bx = cx + dx;
                        var by = cy + dy;
                        var bz = cz + dz;
                        if (by >= 0 && by <= 255) {
                            var state = world.getBlock(bx, by, bz);
                            if (state !== null && !state.isAir()) {
                                var id = state.getBlockId();
                                var idIdx = idMap[id];
                                if (idIdx === undefined) {
                                    idIdx = idList.length;
                                    idMap[id] = idIdx;
                                    idList.push(id);
                                }
                                
                                blocks.push(bx);
                                blocks.push(by);
                                blocks.push(bz);
                                blocks.push(idIdx);
                                blocks.push(state.getMeta());

                                if (by < minY) minY = by;
                                if (by > maxY) maxY = by;
                            }
                        }
                    }
                }
            }
        }

        // Zamanlayıcı NBT sınırlarını aşmak için sunucu durumuna JSON olarak kaydediyoruz
        var restoreId = "restore_" + shooterUUID + "_" + cx + "_" + cy + "_" + cz + "_" + Date.now();
        var serverStates = c.getServer().getStates();
        serverStates.setString(restoreId + "_blocks", JSON.stringify(blocks));
        serverStates.setString(restoreId + "_idList", JSON.stringify(idList));

        // Script event durumuna basit değerleri güvenle kaydet
        c.setValue("restoreId", restoreId);
        c.setValue("currentRestoreY", minY);
        c.setValue("maxRestoreY", maxY);
        c.setValue("hitCx", cx);
        c.setValue("hitCy", cy);
        c.setValue("hitCz", cz);
        c.setValue("craterRadius", radius);

        // 2. Krateri o bölgede temizle (Patlama oyuğu oluşturur - otomatik onarılacak)
        for (var dx = -radius; dx <= radius; dx++) {
            for (var dy = -radius; dy <= radius; dy++) {
                for (var dz = -radius; dz <= radius; dz++) {
                    if (dx*dx + dy*dy + dz*dz <= rSq) {
                        var bx = cx + dx;
                        var by = cy + dy;
                        var bz = cz + dz;
                        if (by >= 0 && by <= 255) {
                            var state = world.getBlock(bx, by, bz);
                            if (state !== null && !state.isAir()) {
                                world.removeBlock(bx, by, bz);
                            }
                        }
                    }
                }
            }
        }

        // Merkezde gerçek bir yıldırımı tetikle
        world.spawnEntity("minecraft:lightning_bolt", hitPos.x, hitPos.y, hitPos.z);

        // Hasar uygula ve Blockbuster uyuma morphu uygula
        var hitEntities = world.getEntities(cx, cy, cz, SPELL_CONFIG.DAMAGE_RADIUS * 1.0);
        if (hitEntities !== null) {
            for (var e = 0; e < hitEntities.size(); e++) {
                var ent = hitEntities.get(e);
                if (ent !== null && ent.getUniqueId() !== shooterUUID) {
                    try {
                        var sleepMorph = mappet.createMorph('{Pose:"sleeping",CustomPose:{Size:[0.6f,0.4f,0.2f],Poses:{right_arm:{P:[-17.5f,-2.0f,0.09375f],R:[0.0f,0.0f,-15.0f],F:1b},left_leg:{P:[16.15625f,-24.625f,-1.75f],R:[0.0f,0.0f,15.0f]},right_armwear:{P:[0.0f,-4.0f,0.0f]},outer:{P:[0.0f,4.0f,0.0f]},left_legwear:{P:[0.0f,-6.0f,0.0f]},body:{P:[0.0f,8.0f,0.0f]},bodywear:{P:[0.0f,-6.0f,0.0f]},head:{P:[0.0f,14.75f,0.0f],R:[0.0f,0.0f,-15.0f]},left_arm:{P:[22.71875f,9.0625f,-0.375f],R:[0.0f,0.0f,15.0f],F:1b},right_leg:{P:[-2.0f,-31.03125f,-1.46875f],R:[0.0f,0.0f,-15.0f],F:1b},right_legwear:{P:[0.0f,-6.0f,0.0f]},anchor:{P:[0.0f,2.0f,0.0f],R:[-90.0f,0.0f,0.0f],C:16777215},left_armwear:{P:[0.0f,-4.0f,0.0f]}}},Settings:{Hands:0b,Speed:0.1f,Action:"null",ShadowOption:0,Abilities:[],Updates:1b,HP:200,Attack:"null",BetterLightsShadow:1b,Hostile:1b},Name:"blockbuster.fred_3d",ForcedSettings:1b}');
                        ent.setMorph(sleepMorph);
                    } catch(err) {
                        // Mob veya morph uygulanamayan bir varlıksa hata fırlatıp skripti çökertmesin
                    }
                    ent.damage(SPELL_CONFIG.DAMAGE_AMOUNT);
                }
            }
        }

        // Siyah duman patlama partikülleri
        var spread = SPELL_CONFIG.CRATER_RADIUS * 0.4;
        spawnSpellParticle(world, SPELL_CONFIG.PARTICLE_EXPLODE_1, hitPos.x, hitPos.y, hitPos.z, 500, spread, spread * 0.7, spread, 0.1);
        spawnSpellParticle(world, SPELL_CONFIG.PARTICLE_EXPLODE_2, hitPos.x, hitPos.y, hitPos.z, 300, spread * 1.1, spread * 0.8, spread * 1.1, 0.05);
        spawnSpellParticle(world, SPELL_CONFIG.PARTICLE_EXPLODE_3, hitPos.x, hitPos.y, hitPos.z, 200, spread * 1.25, spread * 0.9, spread * 1.25, 0.02);

        // Devasa patlama sesleri
        world.playSound("minecraft:entity.generic.explode", hitPos.x, hitPos.y, hitPos.z, 7.0, 0.6);
        world.playSound("minecraft:entity.firework.large_blast", hitPos.x, hitPos.y, hitPos.z, 7.0, 0.7);

        // Şok Dalgası Tetikle
        c.setValue("shockwaveRadius", 2.0);
        c.scheduleScript("runShockwave", 1);

        // Çemberden Küreye Morflanan partikül animasyonunu başlat
        c.setValue("explosionAnimTick", 0);
        c.scheduleScript("runExplosionParticles", 1);

        // 5 saniye sonra otomatik krater onarımını başlat!
        c.scheduleScript("restoreLayerStep", SPELL_CONFIG.RESTORE_START_TICK);
        return;
    }

    projTick++;
    c.setValue("projTick", projTick);
    c.setValue("projPos", nextPos);

    if (projTick < SPELL_CONFIG.PROJECTILE_MAX_TICKS) {
        c.scheduleScript("runProjectile", 1);
    } else {
        spawnSpellParticle(world, SPELL_CONFIG.PARTICLE_LASER_1, nextPos.x, nextPos.y, nextPos.z, 15, 0.5, 0.5, 0.5, 0.05);
        world.playSound("minecraft:block.fire.extinguish", nextPos.x, nextPos.y, nextPos.z, 1.0, 1.2);
    }
}

/**
 * Şok Dalgası Fonksiyonu (Düz genişleyen çember halka efekti)
 */
function runShockwave(c) {
    var world = c.getWorld();
    var radius = c.getValue("shockwaveRadius");
    var cx = c.getValue("hitCx");
    var cy = c.getValue("hitCy");
    var cz = c.getValue("hitCz");

    if (radius === null || cx === null || cy === null || cz === null) {
        return;
    }

    var maxRadius = SPELL_CONFIG.CRATER_RADIUS + 5.0;
    if (radius > maxRadius) {
        return;
    }

    var p1 = SPELL_CONFIG.PARTICLE_EXPLODE_1;
    var p2 = SPELL_CONFIG.PARTICLE_EXPLODE_3;

    var count = Math.floor(radius * 5.5);
    if (count > 200) count = 200;

    for (var i = 0; i < count; i++) {
        var angle = (i / count) * 2.0 * Math.PI;
        var px = cx + radius * Math.cos(angle);
        var pz = cz + radius * Math.sin(angle);

        spawnSpellParticle(world, p1, px, cy + 0.15, pz, 1, 0, 0, 0, 0);
        if (Math.random() < 0.35) {
            spawnSpellParticle(world, p2, px, cy + 0.15, pz, 1, 0, 0, 0, 0);
        }
    }

    if (Math.floor(radius) % 8 === 0) {
        world.playSound("minecraft:entity.enderdragon.flap", cx, cy, cz, 2.5, 1.2);
    }

    c.setValue("shockwaveRadius", radius + 4.5);
    c.scheduleScript("runShockwave", 1);
}

/**
 * Katmanlı Kubbeden Küreye Morflanan partikül animasyonu (Siyah duman ve toz temalı)
 */
function runExplosionParticles(c) {
    var world = c.getWorld();
    var cx = c.getValue("hitCx");
    var cy = c.getValue("hitCy");
    var cz = c.getValue("hitCz");
    var animTick = c.getValue("explosionAnimTick");

    if (cx === null || cy === null || cz === null || animTick === null) {
        return;
    }

    var maxAnimTick = 15;
    if (animTick > maxAnimTick) {
        return;
    }

    var p1 = SPELL_CONFIG.PARTICLE_EXPLODE_1; // smoke
    var p2 = SPELL_CONFIG.PARTICLE_EXPLODE_2; // fallingdust
    var p3 = SPELL_CONFIG.PARTICLE_EXPLODE_3; // portal

    var t = animTick / maxAnimTick;
    var R = SPELL_CONFIG.CRATER_RADIUS;

    var layersCount = 8;
    for (var l = 0; l <= layersCount; l++) {
        var relYStart = l / layersCount;
        var dyStart = relYStart * R;
        var rStart = Math.sqrt(R * R - dyStart * dyStart);

        var relYEnd = (l / layersCount) * 2.0 - 1.0;
        var dyEnd = relYEnd * R;
        var rEnd = Math.sqrt(R * R - dyEnd * dyEnd);

        var dyCurrent = (1.0 - t) * dyStart + t * dyEnd;
        var rCurrent = (1.0 - t) * rStart + t * rEnd;

        var expansion = 1.0 + 0.12 * t;
        var currentRadius = rCurrent * expansion;
        var py = cy + dyCurrent;

        var particlesOnRing = Math.floor(currentRadius * 2.2);
        if (particlesOnRing < 8) particlesOnRing = 8;
        if (particlesOnRing > 60) particlesOnRing = 60;

        for (var p = 0; p < particlesOnRing; p++) {
            var angle = (p / particlesOnRing) * 2.0 * Math.PI;
            var rotAngle = angle + animTick * 0.08;

            var px = cx + currentRadius * Math.cos(rotAngle);
            var pz = cz + currentRadius * Math.sin(rotAngle);

            var rand = Math.random();
            if (rand < 0.50) {
                spawnSpellParticle(world, p1, px, py, pz, 1, 0, 0, 0, 0);
            } else if (rand < 0.80) {
                spawnSpellParticle(world, p2, px, py, pz, 1, 0, 0, 0, 0);
            } else {
                spawnSpellParticle(world, p3, px, py, pz, 1, 0, 0, 0, 0);
            }
        }
    }

    if (animTick % 3 === 0) {
        world.playSound("minecraft:entity.illusion_illager.prepare_mirror", cx, cy, cz, 1.6, 0.7 + t * 0.5);
    }

    animTick++;
    c.setValue("explosionAnimTick", animTick);
    c.scheduleScript("runExplosionParticles", 1);
}

/**
 * Otomatik Krater Onarma Fonksiyonu (Katman katman dünyayı geri düzeltir)
 */
function restoreLayerStep(c) {
    var world = c.getWorld();
    var restoreId = c.getValue("restoreId");
    var currentY = c.getValue("currentRestoreY");
    var maxY = c.getValue("maxRestoreY");
    var cx = c.getValue("hitCx");
    var cy = c.getValue("hitCy");
    var cz = c.getValue("hitCz");
    var radius = c.getValue("craterRadius");

    if (restoreId === null || currentY === null || maxY === null || cx === null || cy === null || cz === null) {
        return;
    }

    var serverStates = c.getServer().getStates();
    var blocksKey = restoreId + "_blocks";
    var idListKey = restoreId + "_idList";

    if (!serverStates.has(blocksKey) || !serverStates.has(idListKey)) {
        return;
    }

    var blocks = JSON.parse(serverStates.getString(blocksKey));
    var idList = JSON.parse(serverStates.getString(idListKey));

    if (blocks === null || idList === null) {
        return;
    }

    if (currentY > maxY) {
        // Tamamen bittiğinde zafer sesleri ve görkemli bitiş partikülleri
        world.playSound("minecraft:entity.player.levelup", cx, cy + 2.0, cz, 2.5, 1.25);
        world.playSound("minecraft:block.portal.travel", cx, cy + 2.0, cz, 1.5, 1.45);
        
        var pType = mappet.getParticleType(SPELL_CONFIG.PARTICLE_HEAL_2);
        if (pType !== null) {
            world.spawnParticles(pType, false, cx, cy + 1.0, cz, 150, radius * 0.7, 4.0, radius * 0.7, 0.15);
        }

        // Geçici sunucu verilerini temizle
        serverStates.reset(blocksKey);
        serverStates.reset(idListKey);
        return;
    }

    var countThisLayer = 0;
    var len = blocks.length;
    for (var i = 0; i < len; i += 5) {
        var by = blocks[i + 1];
        if (by === currentY) {
            var bx = blocks[i];
            var bz = blocks[i + 2];
            var idIdx = blocks[i + 3];
            var meta = blocks[i + 4];
            
            var state = mappet.createBlockState(idList[idIdx], meta);
            world.setBlock(state, bx, by, bz);
            countThisLayer++;
        }
    }

    if (countThisLayer > 0) {
        var pHeal1 = mappet.getParticleType(SPELL_CONFIG.PARTICLE_HEAL_1);
        var pHeal2 = mappet.getParticleType(SPELL_CONFIG.PARTICLE_HEAL_2);
        var pHeal3 = mappet.getParticleType(SPELL_CONFIG.PARTICLE_HEAL_3);

        var dy = Math.abs(currentY - cy);
        var layerRadius = Math.sqrt(radius * radius - dy * dy);
        if (isNaN(layerRadius) || layerRadius < 1) layerRadius = 1;

        // Yeşil mending parıltıları
        if (pHeal1 !== null) {
            world.spawnParticles(pHeal1, false, cx, currentY, cz, 30, layerRadius * 0.8, 0.25, layerRadius * 0.8, 0.05);
        }
        if (pHeal2 !== null) {
            world.spawnParticles(pHeal2, false, cx, currentY, cz, 25, layerRadius * 0.75, 0.2, layerRadius * 0.75, 0.08);
        }
        if (pHeal3 !== null) {
            world.spawnParticles(pHeal3, false, cx, currentY, cz, 15, layerRadius * 0.6, 0.2, layerRadius * 0.6, 0.05);
        }

        // Büyüme ve yerleşme sesleri
        world.playSound("minecraft:block.chorus_flower.grow", cx, currentY, cz, 1.4, 1.35);
        if (Math.random() < 0.35) {
            world.playSound("minecraft:block.stone.place", cx, currentY, cz, 1.1, 0.9);
        }
    }

    currentY++;
    c.setValue("currentRestoreY", currentY);
    c.scheduleScript("restoreLayerStep", SPELL_CONFIG.RESTORE_TICK_INTERVAL);
}