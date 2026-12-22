// ============================================================================
// Mappet 1.12.2 - PATLAMA - Eldrix sunar kardeşim.
// ============================================================================

var SPELL_CONFIG = {
    // Patlama ve Alan Ayarları
    MAX_RANGE: 60.0,            // Işın tarama mesafesi
    DAMAGE_RADIUS: 8,         // Hasar alanı yarıçapı
    DAMAGE_AMOUNT: 20.0,        // Verilecek hasar
    
    // 5x5 ALAN VE DERİNLİK AYARLARI
    SIZE_RADIUS: 4,             // 2 sağ, 2 sol + 1 orta = 5x5 BLOK ALAN
    MAX_DEPTH: 2,               // Maksimum Derinlik (Rastgele 2-4 blok arası çöker)
    
    // SÜRE AYARLARI (20 ticks = 1 saniye)
    RESTORE_START_TICK: 80,     // PATLAMADAN TAM 4 SANİYE (80 TICK) SONRA GERİ DÖNER
    RESTORE_TICK_INTERVAL: 1    // Hızlı yenilenme adımı
};

/**
 * Ana Giriş Fonksiyonu (Anında Tetiklenir)
 */
function main(c) {
    var subject = c.getSubject();
    if (subject === null || !subject.isPlayer()) return;

    var player = subject;
    var world = c.getWorld();
    var shooterUUID = player.getUniqueId();

    // 🎯 Hedef Noktayı Hesapla
    var ray = player.rayTrace(SPELL_CONFIG.MAX_RANGE);
    var tx, ty, tz;
    
    if (ray && !ray.isMissed()) {
        var hitPos = ray.getHitPosition();
        tx = hitPos.x; ty = hitPos.y; tz = hitPos.z;
    } else {
        var look = player.getLook();
        var startPos = player.getPosition().add(mappet.vector(0, player.getEyeHeight(), 0));
        var targetPos = startPos.add(look.multiply(SPELL_CONFIG.MAX_RANGE));
        tx = targetPos.x; ty = targetPos.y; tz = targetPos.z;
    }

    // 🔊 30 BLOK MESAFELİ PATLAMA SESİ
    world.playSound("minecraft:entity.generic.explode", tx, ty, tz, 1.8, 1.0);

    // 💥 5x5 RASTGELE DERİNLİKLİ PATLAMA
    triggerStructuredExplosion(c, tx, ty, tz);

    // ⚔️ Canlılara Hasar Ver
    var hitEntities = world.getEntities(tx, ty, tz, SPELL_CONFIG.DAMAGE_RADIUS);
    if (hitEntities !== null) {
        for (var e = 0; e < hitEntities.size(); e++) {
            var ent = hitEntities.get(e);
            if (ent !== null && ent.getUniqueId() !== shooterUUID) {
                ent.damage(SPELL_CONFIG.DAMAGE_AMOUNT);
            }
        }
    }

    // ⏳ 2 Saniye sonra blokları geri getir
    c.scheduleScript("restoreLayerStep", SPELL_CONFIG.RESTORE_START_TICK);
}

/**
 * 5x5 Genişlikte Tabanı Rastgele Derinleşen TNT Tipi Çukur Hesabı
 */
function triggerStructuredExplosion(c, targetX, targetY, targetZ) {
    var world = c.getWorld();
    var size = SPELL_CONFIG.SIZE_RADIUS; 
    var maxDepth = SPELL_CONFIG.MAX_DEPTH;
    
    var minY = 999, maxY = -999;
    var blocks = []; 
    var idMap = {}, idList = [];

    var tx = Math.floor(targetX), ty = Math.floor(targetY), tz = Math.floor(targetZ);

    // 5x5 Kalıbı İçerisinde Taramayı Başlat (-2'den +2'ye)
    for (var dx = -size; dx <= size; dx++) {
        for (var dz = -size; dz <= size; dz++) {
            
            // TNT Gibi Rastgele Derinlik (Merkeze yakın yerler daha derin, kenarlar daha sığ)
            var randVal = Math.random();
            var randomDepth = maxDepth;

            // Kenarlarda ve köşelerde derinliğin rastgele azalma şansı
            if (Math.abs(dx) === size || Math.abs(dz) === size) {
                if (randVal < 0.4) randomDepth = maxDepth - 2;      // 2 blok derinlik
                else if (randVal < 0.8) randomDepth = maxDepth - 1; // 3 blok derinlik
            } else {
                if (randVal < 0.25) randomDepth = maxDepth - 1;     // Orta kısımlar 3-4 blok arası
            }

            for (var dy = 0; dy > -randomDepth; dy--) {
                var bx_block = tx + dx;
                var by_block = ty + dy;
                var bz_block = tz + dz;

                if (by_block >= 0 && by_block <= 255) {
                    var state = world.getBlock(bx_block, by_block, bz_block);
                    if (state !== null && !state.isAir()) {
                        var id = state.getBlockId();
                        
                        if (id !== "minecraft:bedrock") {
                            var idIdx = idMap[id];
                            if (idIdx === undefined) {
                                idIdx = idList.length;
                                idMap[id] = idIdx;
                                idList.push(id);
                            }
                            
                            blocks.push(bx_block);
                            blocks.push(by_block);
                            blocks.push(bz_block);
                            blocks.push(idIdx);
                            blocks.push(state.getMeta());

                            if (by_block < minY) minY = by_block;
                            if (by_block > maxY) maxY = by_block;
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

    // Çukuru Temizle
    for (var i = 0; i < blocks.length; i += 5) {
        world.setBlock(mappet.createBlockState("minecraft:air", 0), blocks[i], blocks[i+1], blocks[i+2]);
    }
}

/**
 * Katman Katman Hızlı Onarım (2 Saniye Sonra)
 */
function restoreLayerStep(c) {
    var world = c.getWorld();
    var blocks = c.getValue("blocksToRestore");
    var idList = c.getValue("blocksIdList");
    var currentY = c.getValue("currentRestoreY");
    var maxY = c.getValue("maxRestoreY");

    if (blocks === null || idList === null || currentY === null || maxY === null) return;

    if (currentY > maxY) {
        return;
    }

    var len = blocks.length;
    for (var i = 0; i < len; i += 5) {
        var by = blocks[i + 1];
        if (by === currentY) {
            var bx = blocks[i], bz = blocks[i + 2];
            var idIdx = blocks[i + 3], meta = blocks[i + 4];
            
            var state = mappet.createBlockState(idList[idIdx], meta);
            world.setBlock(state, bx, by, bz);
        }
    }

    currentY++;
    c.setValue("currentRestoreY", currentY);
    c.scheduleScript("restoreLayerStep", SPELL_CONFIG.RESTORE_TICK_INTERVAL);
}