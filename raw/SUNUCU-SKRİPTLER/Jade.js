// ============================================================================
// Mappet 1.12.2 - Black Smoke Morph Shatter Spell (Gelişmiş Büyü Scripti)
// Dosya Yolu: c:/Users/jasb/Desktop/mappet-arsiv/white_particle_spell.js
// ============================================================================

// --- GENEL BÜYÜ YAPILANDIRMASI ---
var SPELL_CONFIG = {
    // Patlama Parametreleri
    CRATER_RADIUS: 15,          // 15 blok yarıçap = 30 blok genişliğinde/çapında krater
    DAMAGE_RADIUS: 15,          // Hasar yarıçapı
    DAMAGE_AMOUNT: 600.0,      // Hasar miktarı (600 kalp!)
    
    // Projecktif / Lazer Hızı
    PROJECTILE_SPEED: 20.00,    // Ballistik füze hızı (Ultra hiper-sonik - 20.0 blok/tick!)
    PROJECTILE_MAX_TICKS: 45,   // Maksimum lazer menzil süresi
    
    // Şarj Aşaması (Aura)
    ORBIT_TICKS: 8,             // 0.4 saniye şarj süresi (8 tick!)
    ORBIT_ROTATION_SPEED: 45.0, // Kasırga dönüş hızı (45.0x ultra hızlı sarmal!)
    
    // Düzenleme / Yenileme Ayarları
    RESTORE_START_TICK: 120,    // Patlamadan 6 saniye sonra yenilenme başlar (120 tick)
    RESTORE_TICK_INTERVAL: 2,   // Katman başına yenilenme hızı (tick)

    // Blockbuster Metamorph Shatter Ayarları
    DEFAULT_MORPH_NBT: '{Name:"blockbuster.alex"}', // Oyuncuda morph yoksa yedek morph
    SHATTER_ACTOR_COUNT: 3,     // Darbe anında parçalanacak morph aktör sayısı

    // Fallingdust Blok Durumu (Siyah fallingdust için)
    FALLINGDUST_BLOCK_STATE: 173, // 173 = Kömür Bloğu (Siyah toz), 49 = Obsidyen (Koyu mor/siyah toz)
    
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
    
    // Yenilenme Partikülleri (Siyah partikül eşliğinde düzelsin)
    PARTICLE_RESTORE_1: "smoke",
    PARTICLE_RESTORE_2: "fallingdust",
    PARTICLE_RESTORE_3: "portal"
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

    // Yüksek yoğunluklu efsanevi sarmal (24 alt-tick ile partikül miktarı ekstrem düzeyde artırıldı - ÇOK FAZLA!)
    for (var k = 0; k < 24; k++) {
        var subTick = tick + k / 24;
        var subT = subTick / SPELL_CONFIG.ORBIT_TICKS;
        if (subT > 1.0) subT = 1.0;

        // Genişliği 5.5 blok yarıçapa çıkarıldı, havadan sarmal çizerek oyuncunun kalbine iner
        var radius = 5.5 * (1.0 - subT) + 0.1;
        var angle = subTick * SPELL_CONFIG.ORBIT_ROTATION_SPEED; // Dönüş hızı kasırga katsayısına bağlandı

        // Oyuncunun başının 4.5 blok yukarısından başlayıp vücuduna iner
        var py = pos.y + (4.5 * (1.0 - subT)) + 1.0;

        // Birinci Sarmal Kanalı (Siyah fallingdust yoğunluğu ve yayılımı ekstrem düzeyde artırıldı!)
        var px1 = pos.x + radius * Math.cos(angle);
        var pz1 = pos.z + radius * Math.sin(angle);
        spawnSpellParticle(world, SPELL_CONFIG.PARTICLE_AURA_1, px1, py, pz1, 8, 0.28, 0.28, 0.28, 0.05);
        spawnSpellParticle(world, SPELL_CONFIG.PARTICLE_AURA_3, px1, py, pz1, 5, 0.22, 0.22, 0.22, 0.02);

        // İkinci Sarmal Kanalı (180 derece kayık - ektrem yoğunlukta kalınlaştırılmış siyah sarmal)
        var px2 = pos.x + radius * Math.cos(angle + Math.PI);
        var pz2 = pos.z + radius * Math.sin(angle + Math.PI);
        spawnSpellParticle(world, SPELL_CONFIG.PARTICLE_AURA_2, px2, py, pz2, 8, 0.28, 0.28, 0.28, 0.05);
        spawnSpellParticle(world, SPELL_CONFIG.PARTICLE_AURA_3, px2, py, pz2, 5, 0.22, 0.22, 0.22, 0.02);
    }

    // Karanlık uğultu ses efekti
    if (tick % 10 === 0) {
        world.playSound("minecraft:entity.wither.ambient", pos.x, pos.y + 1.0, pos.z, 0.6, 0.5 + (tFactor * 0.4));
        world.playSound("minecraft:block.portal.ambient", pos.x, pos.y + 1.0, pos.z, 0.8, 0.7 + (tFactor * 0.5));
    }

    tick++;
    c.setValue("tick", tick);

    if (tick < SPELL_CONFIG.ORBIT_TICKS) {
        c.scheduleScript("runOrbit", 1);
    } else {
        // Şarj tamamlandı, fırlat!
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

    // Dragon kükremesi ve wither fırlatma sesleri birleşimi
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

    // Devasa kalınlıkta duman ve toz lazeri (Volumetrik kalın hat)
    var distance = pos.subtract(nextPos).length();
    var steps = Math.floor(distance / 0.15);
    if (steps < 1) steps = 1;
    for (var i = 0; i <= steps; i++) {
        var t = i / steps;
        var p = pos.add(look.multiply(speed * t));
        
        // Geniş yayılımlı (offsetli) kalın duman ve toz huzmesi (mermi kalınlaştırıldı)
        spawnSpellParticle(world, SPELL_CONFIG.PARTICLE_LASER_1, p.x, p.y, p.z, 3, 0.28, 0.28, 0.28, 0.05);
        spawnSpellParticle(world, SPELL_CONFIG.PARTICLE_LASER_2, p.x, p.y, p.z, 2, 0.25, 0.25, 0.25, 0.02);
        if (Math.random() < 0.6) {
            spawnSpellParticle(world, SPELL_CONFIG.PARTICLE_LASER_3, p.x, p.y, p.z, 2, 0.22, 0.22, 0.22, 0.02);
        }
    }

    // Gelişmiş Raytracing: Baktığımız KİŞİ (Entity) veya BLOK (Block/Tile Entity) fark etmeksizin algılar
    var ray = world.rayTrace(pos.x, pos.y, pos.z, nextPos.x, nextPos.y, nextPos.z);
    
    var didHit = false;
    var hitPos = null;

    if (!ray.isMissed()) {
        if (ray.isEntity()) {
            var hitEntity = ray.getEntity();
            // Kendimize çarpmayı engelle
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
        var minY = 999;
        var maxY = -999;
        
        var blocks = []; 
        var idMap = {};
        var idList = [];

        // 1. Orijinal zemin blok durumlarını kaydet (Uçan yerçekimi debrisleri kapatıldı!)
        for (var dx = -radius; dx <= radius; dx++) {
            for (var dy = -radius; dy <= radius; dy++) {
                for (var dz = -radius; dz <= radius; dz++) {
                    if (dx*dx + dy*dy + dz*dz <= rSq) {
                        var bx = cx + dx;
                        var by = cy + dy;
                        var bz = cz + dz;
                        if (by >= 0 && by <= 255) {
                            var state = world.getBlock(bx, by, bz);
                            if (state !== null) {
                                var isAir = state.isAir() || state.getBlockId() === "minecraft:air";
                                if (!isAir) {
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
        }

        c.setValue("blocksToRestore", blocks);
        c.setValue("blocksIdList", idList);
        c.setValue("currentRestoreY", minY);
        c.setValue("maxRestoreY", maxY);
        c.setValue("hitCx", cx);
        c.setValue("hitCy", cy);
        c.setValue("hitCz", cz);

        // 2. Krateri o bölgede temizle (Patlama oyuğu oluşturur)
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

        // Hasar uygula
        var hitEntities = world.getEntities(cx, cy, cz, SPELL_CONFIG.DAMAGE_RADIUS * 1.0);
        if (hitEntities !== null) {
            for (var e = 0; e < hitEntities.size(); e++) {
                var ent = hitEntities.get(e);
                if (ent !== null && ent.getUniqueId() !== shooterUUID) {
                    ent.damage(SPELL_CONFIG.DAMAGE_AMOUNT);
                }
            }
        }

        // --- BLOCKBUSTER METAMORPH SHATTER MEKANİZMASI ---
        // Darbe yerinde Blockbuster Aktörleri oluştur, bunlara oyuncunun güncel morph'unu uygula 
        // ve anında öldürerek 3D model parçalanma (metamorph shatter) fiziksel efektini tetikle!
        var player = c.getSubject();
        var morphToUse = null;
        if (player !== null && player.isPlayer()) {
            morphToUse = player.getMorph();
        }
        if (morphToUse === null) {
            morphToUse = mappet.createMorph(SPELL_CONFIG.DEFAULT_MORPH_NBT);
        }

        var actorCount = SPELL_CONFIG.SHATTER_ACTOR_COUNT;
        for (var a = 0; a < actorCount; a++) {
            var ax = hitPos.x + (Math.random() - 0.5) * 4.0;
            var ay = hitPos.y + Math.random() * 2.0;
            var az = hitPos.z + (Math.random() - 0.5) * 4.0;
            
            var actor = world.spawnEntity("blockbuster:actor", ax, ay, az);
            if (actor !== null) {
                actor.setMorph(morphToUse);
                actor.kill(); // Anında öldürerek parçalat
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

        // Çemberden Küreye Morflanan partikül animasyonunu başlat! (Siyah duman ve toz temasıyla)
        c.setValue("explosionAnimTick", 0);
        c.scheduleScript("runExplosionParticles", 1);

        // 6 saniye sonra sihirli yenilenmeyi başlat (120 tick)
        c.scheduleScript("restoreLayerStep", SPELL_CONFIG.RESTORE_START_TICK);
        return;
    }

    projTick++;
    c.setValue("projTick", projTick);
    c.setValue("projPos", nextPos);

    if (projTick < SPELL_CONFIG.PROJECTILE_MAX_TICKS) {
        c.scheduleScript("runProjectile", 1);
    } else {
        // Menzil bittiğinde sönümle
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

    var p1 = SPELL_CONFIG.PARTOKE_EXPLODE_1; // Note: Original script has a typo here or uses config
    var p2 = SPELL_CONFIG.PARTICLE_EXPLODE_3;

    // Use SPELL_CONFIG.PARTICLE_EXPLODE_1 instead of p1 to avoid potential runtime reference error if misspelled in older contexts
    p1 = SPELL_CONFIG.PARTICLE_EXPLODE_1;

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

    var maxAnimTick = 15; // 15 ticks duration for the morph animation
    if (animTick > maxAnimTick) {
        return; // Finished morphing
    }

    var p1 = SPELL_CONFIG.PARTICLE_EXPLODE_1; // smoke
    var p2 = SPELL_CONFIG.PARTICLE_EXPLODE_2; // fallingdust
    var p3 = SPELL_CONFIG.PARTICLE_EXPLODE_3; // portal

    var t = animTick / maxAnimTick; // 0.0 to 1.0
    var R = SPELL_CONFIG.CRATER_RADIUS; // 10 blocks

    // Create 8 vertically spaced tiered layers of rings
    var layersCount = 8;
    for (var l = 0; l <= layersCount; l++) {
        // --- START SHAPE (Stepped Dome / Hemisphere - exactly like the user's image) ---
        var relYStart = l / layersCount; // 0.0 to 1.0
        var dyStart = relYStart * R; // Spaced upwards from 0 to R
        var rStart = Math.sqrt(R * R - dyStart * dyStart);

        // --- END SHAPE (Complete 3D Hollow Sphere) ---
        var relYEnd = (l / layersCount) * 2.0 - 1.0; // -1.0 to 1.0
        var dyEnd = relYEnd * R; // Spaced from -R to +R
        var rEnd = Math.sqrt(R * R - dyEnd * dyEnd);

        // --- MORPH INTERPOLATION ---
        var dyCurrent = (1.0 - t) * dyStart + t * dyEnd;
        var rCurrent = (1.0 - t) * rStart + t * rEnd;

        // Expand the shape slightly
        var expansion = 1.0 + 0.12 * t;
        var currentRadius = rCurrent * expansion;
        var py = cy + dyCurrent;

        // Particle density along the ring
        var particlesOnRing = Math.floor(currentRadius * 2.2);
        if (particlesOnRing < 8) particlesOnRing = 8;
        if (particlesOnRing > 60) particlesOnRing = 60;

        for (var p = 0; p < particlesOnRing; p++) {
            var angle = (p / particlesOnRing) * 2.0 * Math.PI;
            var rotAngle = angle + animTick * 0.08;

            var px = cx + currentRadius * Math.cos(rotAngle);
            var pz = cz + currentRadius * Math.sin(rotAngle);

            // Spawn black smoke with dark purple portal magical sparkles and falling black dust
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
 * Büyüsel Alan Yenileme: Krateri katman katman kusursuzca geri diker (Siyah Partikül eşliğinde).
 */
function restoreLayerStep(c) {
    var world = c.getWorld();
    var blocks = c.getValue("blocksToRestore");
    var idList = c.getValue("blocksIdList");
    var currentY = c.getValue("currentRestoreY");
    var maxY = c.getValue("maxRestoreY");
    var cx = c.getValue("hitCx");
    var cy = c.getValue("hitCy");
    var cz = c.getValue("hitCz");

    if (blocks === null || idList === null || currentY === null || maxY === null) {
        return;
    }

    if (currentY > maxY) {
        // Tamamen bittiğinde zafer sesi ve bitiş partikülleri
        world.playSound("minecraft:entity.player.levelup", cx, cy, cz, 2.5, 1.2);
        spawnSpellParticle(world, SPELL_CONFIG.PARTICLE_RESTORE_3, cx, cy, cz, 100, 5.0, 5.0, 5.0, 0.1);
        spawnSpellParticle(world, SPELL_CONFIG.PARTICLE_RESTORE_1, cx, cy, cz, 50, 4.0, 4.0, 4.0, 0.05);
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
        var p1 = SPELL_CONFIG.PARTICLE_RESTORE_1;
        var p2 = SPELL_CONFIG.PARTICLE_RESTORE_2;
        var p3 = SPELL_CONFIG.PARTICLE_RESTORE_3;

        var dy = Math.abs(currentY - cy);
        var layerRadius = Math.sqrt(SPELL_CONFIG.CRATER_RADIUS * SPELL_CONFIG.CRATER_RADIUS - dy * dy);
        if (layerRadius < 1) layerRadius = 1;

        // Siyah partiküller eşliğinde onarım
        spawnSpellParticle(world, p1, cx, currentY, cz, 40, layerRadius * 0.75, 0.2, layerRadius * 0.75, 0.08);
        spawnSpellParticle(world, p2, cx, currentY, cz, 20, layerRadius * 0.6, 0.2, layerRadius * 0.6, 0.05);
        if (Math.random() < 0.4) {
            spawnSpellParticle(world, p3, cx, currentY, cz, 15, layerRadius * 0.5, 0.1, layerRadius * 0.5, 0.01);
        }
        world.playSound("minecraft:block.chorus_flower.grow", cx, currentY, cz, 1.5, 1.4);
    }

    currentY++;
    c.setValue("currentRestoreY", currentY);
    c.scheduleScript("restoreLayerStep", SPELL_CONFIG.RESTORE_TICK_INTERVAL);
}