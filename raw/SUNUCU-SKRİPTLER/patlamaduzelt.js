// ============================================================================
// Mappet 1.12.2 - Sihirli Krater Onarma Büyüsü (Mend/Repair Spell)
// Dosya Yolu: c:/Users/jasb/Desktop/mappet-arsiv/patlat.js
// Kurulum: minecraft/saves/<DÜNYA_ADI>/mappet/scripts/ Klasörüne yerleştirin.
// ============================================================================

// --- GENEL REJENERASYON YAPILANDIRMASI ---
var RESTORE_CONFIG = {
    RESTORE_TICK_INTERVAL: 2,   // Katman başına yenilenme hızı (tick)
    PARTICLE_HEAL_1: "villagerHappy", // Yeşil iyileşme yıldızları (vanilla Minecraft 1.12.2 adı: villagerHappy)
    PARTICLE_HEAL_2: "endRod",        // Efsanevi ışık partikülü
    PARTICLE_HEAL_3: "cloud"          // Duman/Bulut efekti
};

/**
 * Giriş fonksiyonu: Kayıtlı bölgeleri ve kraterleri mühürleyip onarır.
 * Kullanım: /mp script exec patlat.js main (veya sadece patlat.js)
 */
function main(c) {
    var subject = c.getSubject();
    if (subject === null || !subject.isPlayer()) {
        return;
    }

    var player = subject;
    var world = c.getWorld();
    var pos = player.getPosition();
    var serverStates = c.getServer().getStates();
    var playerName = player.getName();

    var blocks = null;
    var idList = null;
    var cx = 0, cy = 0, cz = 0;
    var minY = 0, maxY = 0;
    var radius = 0;

    // 1. jasb adlı oyuncu için çoklu hafıza geçmişini kontrol et (her patlattığı yer için)
    if (playerName === "jasb" && serverStates.has("craters_jasb")) {
        var history = [];
        try {
            history = JSON.parse(serverStates.getString("craters_jasb"));
        } catch(e) {
            history = [];
        }

        if (history.length > 0) {
            var bestIndex = -1;
            var minDistance = 999999;

            // Oyuncuya en yakın kaydedilmiş bölgeyi bul
            for (var i = 0; i < history.length; i++) {
                var crater = history[i];
                var dx = crater.cx - pos.x;
                var dy = crater.cy - pos.y;
                var dz = crater.cz - pos.z;
                var dist = Math.sqrt(dx*dx + dy*dy + dz*dz);
                if (dist < minDistance) {
                    minDistance = dist;
                    bestIndex = i;
                }
            }

            // 60 blok yarıçapındaysa en yakın kaydedilen bölgeyi seç, değilse en son kaydedileni seç
            var targetIndex = -1;
            if (bestIndex !== -1 && minDistance <= 60.0) {
                targetIndex = bestIndex;
                player.send("§a[Onarım] §fYakınlardaki kaydedilmiş bölge tespit edildi (" + Math.round(minDistance) + "m). Geri yükleniyor...");
            } else {
                targetIndex = history.length - 1;
                player.send("§a[Onarım] §fYakınlarda krater bulunamadı. Son kaydedilen bölge geri yükleniyor...");
            }

            var chosen = history[targetIndex];
            blocks = chosen.blocks;
            idList = chosen.idList;
            cx = chosen.cx;
            cy = chosen.cy;
            cz = chosen.cz;
            minY = chosen.minY;
            maxY = chosen.maxY;
            radius = chosen.radius;

            // Bu krateri geçmişten silerek geri yükle (böylece tekrar tetiklenmez)
            history.splice(targetIndex, 1);
            serverStates.setString("craters_jasb", JSON.stringify(history));
        }
    }

    // 2. jasb değilse veya jasb'ın geçmişi boşsa, genel tekli yedek krateri kontrol et (Fall-back)
    if (blocks === null) {
        if (serverStates.has("last_crater_blocks")) {
            player.send("§a[Onarım] §fSon genel patlama krateri geri yükleniyor...");
            blocks = JSON.parse(serverStates.getString("last_crater_blocks"));
            idList = JSON.parse(serverStates.getString("last_crater_idList"));
            cx = serverStates.getNumber("last_crater_cx");
            cy = serverStates.getNumber("last_crater_cy");
            cz = serverStates.getNumber("last_crater_cz");
            minY = serverStates.getNumber("last_crater_minY");
            maxY = serverStates.getNumber("last_crater_maxY");
            radius = serverStates.getNumber("last_crater_radius");
        }
    }

    // Seçeneklerin hepsi boşsa hata ver
    if (blocks === null) {
        player.send("§c[Onarım] §fGeri yüklenecek kayıtlı patlama krateri bulunamadı!");
        world.playSound("minecraft:block.chest.locked", pos.x, pos.y + 1.0, pos.z, 1.0, 1.0);
        return;
    }

    world.playSound("minecraft:block.enchantment_table.use", pos.x, pos.y + 1.0, pos.z, 1.5, 0.85);

    // Script event durumuna kaydet
    c.setValue("blocksToRestore", blocks);
    c.setValue("blocksIdList", idList);
    c.setValue("currentRestoreY", minY);
    c.setValue("maxRestoreY", maxY);
    c.setValue("hitCx", cx);
    c.setValue("hitCy", cy);
    c.setValue("hitCz", cz);
    c.setValue("craterRadius", radius);

    // Onarım adımını başlat!
    c.scheduleScript("restoreLayerStep", 5); // 0.25 saniye gecikmeyle başlasın
}

/**
 * Bölgedeki orijinal blokları kaydeder.
 * Kullanım: /mp script exec patlat.js save
 */
function save(c) {
    var subject = c.getSubject();
    if (subject === null || !subject.isPlayer()) {
        return;
    }

    var player = subject;
    var world = c.getWorld();
    var pos = player.getPosition();
    var serverStates = c.getServer().getStates();
    var playerName = player.getName();

    // Sadece jasb adlı oyuncu için kaydet
    if (playerName !== "jasb") {
        player.send("§c[Hafıza] §fBu komut sadece jasb adlı oyuncu tarafından kullanılabilir!");
        return;
    }

    var radius = 15; // 15 yarıçap = 30 blok çapında alanı hafızaya alır
    var rSq = radius * radius;
    var cx = Math.floor(pos.x);
    var cy = Math.floor(pos.y);
    var cz = Math.floor(pos.z);

    var blocks = []; 
    var idMap = {};
    var idList = [];
    var minY = 999;
    var maxY = -999;

    // Bulunulan alandaki blokları tara ve kaydet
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

    if (blocks.length > 0) {
        var historyKey = "craters_jasb";
        var history = [];
        if (serverStates.has(historyKey)) {
            try {
                history = JSON.parse(serverStates.getString(historyKey));
            } catch(e) {
                history = [];
            }
        }

        // Yeni bölge kaydını ekle
        var newCrater = {
            cx: cx,
            cy: cy,
            cz: cz,
            minY: minY,
            maxY: maxY,
            radius: radius,
            blocks: blocks,
            idList: idList
        };

        history.push(newCrater);

        // Son 15 bölgeyi sakla (hafıza şişmesini önlemek için)
        if (history.length > 15) {
            history.shift();
        }

        serverStates.setString(historyKey, JSON.stringify(history));
        
        player.send("§a[Hafıza] §fBulunduğunuz bölgedeki bloklar başarıyla hafızaya kaydedildi! (Yarıçap: " + radius + " blok)");
        world.playSound("minecraft:entity.experience_orb.pickup", pos.x, pos.y + 1.0, pos.z, 1.2, 1.0);
    } else {
        player.send("§c[Hafıza] §fKaydedilecek katı blok bulunamadı (alan tamamen boş)!");
    }
}

/**
 * Katman Katman Büyüsel Onarım Fonksiyonu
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
    var radius = c.getValue("craterRadius");

    if (blocks === null || idList === null || currentY === null || maxY === null || cx === null || cy === null || cz === null) {
        return;
    }

    if (currentY > maxY) {
        // Tamamen bittiğinde zafer sesleri ve görkemli bitiş partikülleri
        world.playSound("minecraft:entity.player.levelup", cx, cy + 2.0, cz, 2.5, 1.25);
        world.playSound("minecraft:block.portal.travel", cx, cy + 2.0, cz, 1.5, 1.45);
        
        var pType = mappet.getParticleType(RESTORE_CONFIG.PARTICLE_HEAL_2);
        if (pType !== null) {
            world.spawnParticles(pType, false, cx, cy + 1.0, cz, 150, radius * 0.7, 4.0, radius * 0.7, 0.15);
        }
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
        var pHeal1 = mappet.getParticleType(RESTORE_CONFIG.PARTICLE_HEAL_1);
        var pHeal2 = mappet.getParticleType(RESTORE_CONFIG.PARTICLE_HEAL_2);
        var pHeal3 = mappet.getParticleType(RESTORE_CONFIG.PARTICLE_HEAL_3);

        var dy = Math.abs(currentY - cy);
        var layerRadius = Math.sqrt(radius * radius - dy * dy);
        if (isNaN(layerRadius) || layerRadius < 1) layerRadius = 1;

        // Katman bazlı yeşil iyileşme ve end rod parıltıları
        if (pHeal1 !== null) {
            world.spawnParticles(pHeal1, false, cx, currentY, cz, 30, layerRadius * 0.8, 0.25, layerRadius * 0.8, 0.05);
        }
        if (pHeal2 !== null) {
            world.spawnParticles(pHeal2, false, cx, currentY, cz, 25, layerRadius * 0.75, 0.2, layerRadius * 0.75, 0.08);
        }
        if (pHeal3 !== null) {
            world.spawnParticles(pHeal3, false, cx, currentY, cz, 15, layerRadius * 0.6, 0.2, layerRadius * 0.6, 0.05);
        }

        // Toprak büyüme ve taş yerleştirme sesleri karması
        world.playSound("minecraft:block.chorus_flower.grow", cx, currentY, cz, 1.4, 1.35);
        if (Math.random() < 0.35) {
            world.playSound("minecraft:block.stone.place", cx, currentY, cz, 1.1, 0.9);
        }
    }

    currentY++;
    c.setValue("currentRestoreY", currentY);
    c.scheduleScript("restoreLayerStep", RESTORE_CONFIG.RESTORE_TICK_INTERVAL);
}