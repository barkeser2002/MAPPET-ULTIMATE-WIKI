// ============================================================================
// Mappet 1.12.2 - Gelişmiş Büyülü Çember Alan Büyüsü (Dönen Daire AoE - Zararsız Krater)
// Dosya Yolu: c:/Users/jasb/Desktop/mappet-arsiv/alan_script.js
// Kurulum: minecraft/saves/<DÜNYA_ADI>/mappet/scripts/ Klasörüne yerleştirin.
// ============================================================================

// --- GENEL ALAN ETKİSİ YAPILANDIRMASI ---
var AREA_CONFIG = {
    // Alan Çember Boyutları
    MAX_RADIUS: 25,             // 25 blok yarıçap = 50 blok çapında büyülü çember alanı (+10 blok artırıldı!)
    CHARGE_TICKS: 25,           // Çemberin genişleme süresi (1.25 saniye - 25 tick)
    HEIGHT_LAYERS: 16,          // Havaya doğru kaç katman çember yerleştirileceği (Dikey 3D Hacim - 4 kat uzatıldı!)
    HEIGHT_SPACING: 1.2,        // Çember katmanları arasındaki dikey mesafe (blok)
    
    // Hasar ve Etki Alanı (Blokları Kırmaz!)
    DAMAGE_AMOUNT: 2000000.0,   // Devasa hasar miktarı (2 Milyon Hasar = 2000k Hasar / 1 Milyon Kalp!)
    DAMAGE_RADIUS: 25,          // Hasar etki alanı yarıçapı (+10 blok artırıldı!)
    
    // Blockbuster Metamorph Shatter Ayarları
    DEFAULT_MORPH_NBT: '{Name:"blockbuster.alex"}', // Oyuncuda morph yoksa yedek morph
    SHATTER_ACTOR_COUNT: 3,     // Darbe anında parçalanacak morph aktör sayısı
    
    // Fallingdust Blok Durumu (Siyah fallingdust için)
    FALLINGDUST_BLOCK_STATE: 173, // 173 = Kömür Bloğu (Siyah toz)
    
    // Partiküller (Siyah Toz, Duman ve Mor Büyü Temalı)
    PARTICLE_OUTER: "fallingdust", // Dış çember partikülü (Siyah toz)
    PARTICLE_INNER: "portal",      // İç çember partikülü (Mor büyü kıvılcımı)
    
    PARTICLE_EXPLODE_1: "smoke",
    PARTICLE_EXPLODE_2: "fallingdust",
    PARTICLE_EXPLODE_3: "portal"
};

/**
 * Giriş fonksiyonu: Alan büyüsünü başlatır.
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
    c.setValue("centerX", pos.x);
    c.setValue("centerY", pos.y);
    c.setValue("centerZ", pos.z);
    c.setValue("casterUUID", player.getUniqueId());

    // Alan açılma başlangıç sesi (Derinden gelen karanlık uğultu)
    world.playSound("minecraft:entity.wither.ambient", pos.x, pos.y + 1.0, pos.z, 1.2, 0.45);
    world.playSound("minecraft:block.portal.travel", pos.x, pos.y + 1.0, pos.z, 1.0, 0.55);

    // Çemberin büyüme (şarj) aşamasını başlat
    c.scheduleScript("runChargeField", 1);
}

/**
 * Gelişmiş Partikül Spawner Yardımcı Fonksiyonu:
 * fallingdust partikülünü siyah blok parametresi ile çağırır.
 */
function spawnAreaParticle(world, typeName, x, y, z, count, dx, dy, dz, speed) {
    var pType = mappet.getParticleType(typeName);
    if (pType === null) return;

    if (typeName === "fallingdust") {
        world.spawnParticles(pType, false, x, y, z, count, dx, dy, dz, speed, AREA_CONFIG.FALLINGDUST_BLOCK_STATE);
    } else {
        world.spawnParticles(pType, false, x, y, z, count, dx, dy, dz, speed);
    }
}

/**
 * Şarj Aşaması: Çift katmanlı, zıt yönlerde dönen mükemmel daireleri havaya doğru silindirik olarak açar.
 */
function runChargeField(c) {
    var player = c.getSubject();
    if (player === null) return;

    var world = c.getWorld();
    var tick = c.getValue("tick");
    var cx = c.getValue("centerX");
    var cy = c.getValue("centerY");
    var cz = c.getValue("centerZ");

    var maxRadius = AREA_CONFIG.MAX_RADIUS;
    var chargeTicks = AREA_CONFIG.CHARGE_TICKS;

    var t = tick / chargeTicks; // 0.0 -> 1.0
    var currentRadius = 1.0 + (maxRadius - 1.0) * t;

    var layers = AREA_CONFIG.HEIGHT_LAYERS;
    var spacing = AREA_CONFIG.HEIGHT_SPACING;

    // Dikey katmanlar boyunca büyülü çemberleri çiz (3D Hacim)
    for (var h = 0; h < layers; h++) {
        var py = cy + 0.15 + (h * spacing);

        // 1. DIŞ DAİRE (Saat Yönünde Dönen Siyah Çember)
        var outerCount = Math.floor(currentRadius * 12.0);
        if (outerCount < 24) outerCount = 24;

        for (var i = 0; i < outerCount; i++) {
            // Dönüş açısı (Her katmana spiral/burgu efekti için hafif kayma eklenmiştir: + h * 0.2)
            var angle = (i / outerCount) * 2.0 * Math.PI + (tick * 0.15) + (h * 0.2);
            
            var px = cx + currentRadius * Math.cos(angle);
            var pz = cz + currentRadius * Math.sin(angle);

            // Dış çemberde kalın siyah düşen tozlar ve hafif duman (Performans için adet optimize edildi)
            spawnAreaParticle(world, AREA_CONFIG.PARTICLE_OUTER, px, py, pz, 1, 0.03, 0.06, 0.03, 0);
            if (Math.random() < 0.25) {
                spawnAreaParticle(world, "smoke", px, py, pz, 1, 0.03, 0.03, 0.03, 0);
            }
        }

        // 2. İÇ DAİRE (Saat Yönünün Tersine Dönen Mor Büyü Çemberi)
        var innerRadius = currentRadius * 0.65;
        var innerCount = Math.floor(innerRadius * 10.0);
        if (innerCount < 16) innerCount = 16;

        for (var j = 0; j < innerCount; j++) {
            // Dönüş açısı (Zıt yönde dönüş: - tick * 0.25)
            var angleInner = (j / innerCount) * 2.0 * Math.PI - (tick * 0.25) - (h * 0.2);
            
            var ix = cx + innerRadius * Math.cos(angleInner);
            var iz = cz + innerRadius * Math.sin(angleInner);

            // İç çemberde mor kıvılcımlar ve hafif ince siyah tozlar
            spawnAreaParticle(world, AREA_CONFIG.PARTICLE_INNER, ix, py, iz, 1, 0.01, 0.03, 0.01, 0);
            if (Math.random() < 0.15) {
                spawnAreaParticle(world, AREA_CONFIG.PARTICLE_OUTER, ix, py, iz, 1, 0.01, 0.01, 0.01, 0);
            }
        }
    }

    // Periyodik ses tonu yükselmesi (Uğultu sesi şiddetlenir)
    if (tick % 5 === 0) {
        world.playSound("minecraft:block.portal.ambient", cx, cy + 1.0, cz, 0.85, 0.5 + t * 0.8);
        world.playSound("minecraft:entity.wither.ambient", cx, cy + 1.0, cz, 0.65, 0.4 + t * 0.45);
    }


    tick++;
    c.setValue("tick", tick);

    if (tick <= chargeTicks) {
        c.scheduleScript("runChargeField", 1);
    } else {
        // Alan büyümesi tamamlandı, patlat! (Zararsız, sadece partikül ve hasar)
        detonateArea(c);
    }
}

/**
 * Patlama Aşaması: Bloklara zarar vermeden devasa partikül ve 2000k hasar patlaması yapar.
 */
function detonateArea(c) {
    var world = c.getWorld();
    var cx = c.getValue("centerX");
    var cy = c.getValue("centerY");
    var cz = c.getValue("centerZ");
    var casterUUID = c.getValue("casterUUID");

    if (cx === null || cy === null || cz === null) return;

    var radius = AREA_CONFIG.MAX_RADIUS; 

    // Yıldırımlar tetikle (Görsel ihtişam için)
    world.spawnEntity("minecraft:lightning_bolt", cx, cy, cz);
    for (var l = 0; l < 4; l++) {
        var rx = cx + (Math.random() - 0.5) * (radius * 0.8);
        var rz = cz + (Math.random() - 0.5) * (radius * 0.8);
        world.spawnEntity("minecraft:lightning_bolt", rx, cy, rz);
    }

    // Düşmanlara Doğrudan Devasa Hasar Çek ve Bedenlerinde Fallingdust Patlama Efektlerini Tetikle
    var hitEntities = world.getEntities(cx, cy, cz, AREA_CONFIG.DAMAGE_RADIUS * 1.0);
    if (hitEntities !== null) {
        for (var e = 0; e < hitEntities.size(); e++) {
            var ent = hitEntities.get(e);
            if (ent !== null && ent.getUniqueId() !== casterUUID) {
                var entPos = ent.getPosition();
                
                // Düşmanın kendi bedeninde devasa patlayan siyah fallingdust partikülleri (Tam kömür tozu infilakı!)
                spawnAreaParticle(world, AREA_CONFIG.PARTICLE_OUTER, entPos.x, entPos.y + 1.0, entPos.z, 120, 0.35, 0.7, 0.35, 0.08);
                spawnAreaParticle(world, AREA_CONFIG.PARTICLE_EXPLODE_1, entPos.x, entPos.y + 1.0, entPos.z, 40, 0.25, 0.5, 0.25, 0.02);
                spawnAreaParticle(world, AREA_CONFIG.PARTICLE_EXPLODE_3, entPos.x, entPos.y + 1.0, entPos.z, 20, 0.15, 0.4, 0.15, 0.01);
                
                // Her hedef üzerinde özel patlama sesi çal
                world.playSound("minecraft:entity.generic.explode", entPos.x, entPos.y + 1.0, entPos.z, 0.8, 1.25);
                
                // Doğrudan Devasa Hasar çekerek anında öldür (2000k Hasar!)
                ent.damage(AREA_CONFIG.DAMAGE_AMOUNT);
            }
        }
    }


    // Devasa patlama partikülleri (Ekstrem yoğunlukta siyah duman ve toz yayılımı)
    var spread = radius * 0.4;
    spawnAreaParticle(world, AREA_CONFIG.PARTICLE_EXPLODE_1, cx, cy, cz, 650, spread, spread * 0.7, spread, 0.1);
    spawnAreaParticle(world, AREA_CONFIG.PARTICLE_EXPLODE_2, cx, cy, cz, 450, spread * 1.1, spread * 0.8, spread * 1.1, 0.05);
    spawnAreaParticle(world, AREA_CONFIG.PARTICLE_EXPLODE_3, cx, cy, cz, 300, spread * 1.3, spread * 0.9, spread * 1.3, 0.02);

    // Kıyamet düzeyinde devasa patlama sesleri
    world.playSound("minecraft:entity.generic.explode", cx, cy, cz, 8.0, 0.5);
    world.playSound("minecraft:entity.firework.large_blast", cx, cy, cz, 8.0, 0.65);
    world.playSound("minecraft:entity.enderdragon.growl", cx, cy, cz, 2.5, 0.5);

    // Genişleyen düz şok dalgası tetikle
    c.setValue("shockwaveRadius", 2.0);
    c.setValue("hitCx", Math.floor(cx));
    c.setValue("hitCy", Math.floor(cy));
    c.setValue("hitCz", Math.floor(cz));
    c.scheduleScript("runShockwave", 1);

    // Çemberden Küreye Morflanan partikül animasyonunu başlat
    c.setValue("explosionAnimTick", 0);
    c.scheduleScript("runExplosionParticles", 1);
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

    var maxRadius = AREA_CONFIG.MAX_RADIUS + 5.0;
    if (radius > maxRadius) {
        return;
    }

    var p1 = AREA_CONFIG.PARTICLE_EXPLODE_1;
    var p2 = AREA_CONFIG.PARTICLE_EXPLODE_3;

    var count = Math.floor(radius * 6.0);
    if (count > 220) count = 220;

    for (var i = 0; i < count; i++) {
        var angle = (i / count) * 2.0 * Math.PI;
        var px = cx + radius * Math.cos(angle);
        var pz = cz + radius * Math.sin(angle);

        spawnAreaParticle(world, p1, px, cy + 0.15, pz, 1, 0, 0, 0, 0);
        if (Math.random() < 0.35) {
            spawnAreaParticle(world, p2, px, cy + 0.15, pz, 1, 0, 0, 0, 0);
        }
    }

    if (Math.floor(radius) % 8 === 0) {
        world.playSound("minecraft:entity.enderdragon.flap", cx, cy, cz, 2.5, 1.1);
    }

    c.setValue("shockwaveRadius", radius + 4.5);
    c.scheduleScript("runShockwave", 1);
}

/**
 * Katmanlı Kubbeden Küreye Morflanan partikül animasyonu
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

    var p1 = AREA_CONFIG.PARTICLE_EXPLODE_1; // smoke
    var p2 = AREA_CONFIG.PARTICLE_EXPLODE_2; // fallingdust
    var p3 = AREA_CONFIG.PARTICLE_EXPLODE_3; // portal

    var t = animTick / maxAnimTick;
    var R = AREA_CONFIG.MAX_RADIUS;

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
                spawnAreaParticle(world, p1, px, py, pz, 1, 0, 0, 0, 0);
            } else if (rand < 0.80) {
                spawnAreaParticle(world, p2, px, py, pz, 1, 0, 0, 0, 0);
            } else {
                spawnAreaParticle(world, p3, px, py, pz, 1, 0, 0, 0, 0);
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