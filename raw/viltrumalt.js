// ============================================================================
// Mappet 1.12.2 - PATLAMA - Eldrix sunar kardeşim.
// Patlama oyuncunun AYAĞININ ALTINA düşer. Çukur şekli düzgün bir kare/daire
// değil, ağaç kökü gibi dallanan, düzensiz bir desene sahiptir.
// Partikül efektleri kaldırıldı (script motoru desteklemiyordu).
// ============================================================================

var SPELL_CONFIG = {
    // Hasar Alanı Ayarları
    DAMAGE_RADIUS: 10,          // Hasar alanı yarıçapı
    DAMAGE_AMOUNT: 70.0,       // Verilecek hasar

    // ÇUKUR ŞEKLİ AYARLARI
    CORE_RADIUS: 8,            // Merkezdeki düzensiz küre çukurun yarıçapı
    BRANCH_MIN: 12,             // Minimum dal (kök) sayısı
    BRANCH_MAX: 30,            // Maksimum dal (kök) sayısı
    BRANCH_STEPS: 8,           // Her dalın ortalama uzunluğu (adım sayısı)
    BRANCH_RADIUS: 3,        // Dalların başlangıç kalınlığı

    // SÜRE AYARLARI (20 tick = 1 saniye)
    RESTORE_START_TICK: 20,    // Patlamadan 4 saniye sonra geri dönmeye başlar
    RESTORE_TICK_INTERVAL: 0.1   // Katmanlar arası yenilenme hızı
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

    // Patlama HER ZAMAN oyuncunun tam ayağının altında oluşuyor
    var pos = player.getPosition();
    var tx = pos.x;
    var ty = pos.y;
    var tz = pos.z;

    // Patlama sesi
    world.playSound("minecraft:entity.generic.explode", tx, ty, tz, 1.8, 1.0);

    // Ağaç dalı / kök gibi düzensiz, derin çukur
    triggerStructuredExplosion(c, tx, ty, tz);

    // Canlılara hasar ver (kendini hariç tut)
    var hitEntities = world.getEntities(tx, ty, tz, SPELL_CONFIG.DAMAGE_RADIUS);
    if (hitEntities !== null) {
        for (var e = 0; e < hitEntities.size(); e++) {
            var ent = hitEntities.get(e);
            if (ent !== null && ent.getUniqueId() !== shooterUUID) {
                ent.damage(SPELL_CONFIG.DAMAGE_AMOUNT);
            }
        }
    }

    // Belirli süre sonra blokları geri getirmeye başla
    c.scheduleScript("restoreLayerStep", SPELL_CONFIG.RESTORE_START_TICK);
}

/**
 * Ağaç kökü/dalı gibi düzensiz, dallanan bir çukur oluşturur.
 * Merkezde düzensiz kenarlı bir "çekirdek" çukur, ondan dışarı ve
 * aşağıya doğru rastgele yürüyen, zaman zaman alt dallara ayrılan
 * "kök" tünelleri açılır. Sonuç kare/daire değil, şekilsiz ve
 * organik bir patlama izine benzer.
 */
function triggerStructuredExplosion(c, targetX, targetY, targetZ) {
    var world = c.getWorld();
    var tx = Math.floor(targetX);
    var ty = Math.floor(targetY);
    var tz = Math.floor(targetZ);

    var blocks = [];
    var idMap = {}, idList = [];
    var carvedSet = {};
    var minY = 999, maxY = -999;

    // Bir bloğu "yok edilecekler" listesine ekleyen yardımcı fonksiyon
    function carve(bx, by, bz) {
        if (by < 0 || by > 255) return;

        var key = bx + "_" + by + "_" + bz;
        if (carvedSet[key]) return;
        carvedSet[key] = true;

        var state = world.getBlock(bx, by, bz);
        if (state === null || state.isAir()) return;

        var id = state.getBlockId();
        if (id === "minecraft:bedrock") return;

        var idIdx = idMap[id];
        if (idIdx === undefined) {
            idIdx = idList.length;
            idMap[id] = idIdx;
            idList.push(id);
        }

        blocks.push(bx, by, bz, idIdx, state.getMeta());
        if (by < minY) minY = by;
        if (by > maxY) maxY = by;
    }

    // ÇEKİRDEK: ayağın altında, kenarları pürüzlü (düzgün olmayan) bir çukur
    var coreR = SPELL_CONFIG.CORE_RADIUS;
    for (var dx = -coreR; dx <= coreR; dx++) {
        for (var dz = -coreR; dz <= coreR; dz++) {
            for (var dy = -1; dy <= 2; dy++) {
                var dist = Math.sqrt(dx * dx + dz * dz + dy * dy * 1.3);
                var edgeNoise = (Math.random() - 0.5) * 1.6; // kenarı pürüzlendiren rastgelelik
                if (dist + edgeNoise <= coreR) {
                    carve(tx + dx, ty + dy, tz + dz);
                }
            }
        }
    }

    // DALLAR: merkezden dışa ve aşağıya doğru rastgele yürüyen kök benzeri tüneller
    var branchCount = SPELL_CONFIG.BRANCH_MIN +
        Math.floor(Math.random() * (SPELL_CONFIG.BRANCH_MAX - SPELL_CONFIG.BRANCH_MIN + 1));

    for (var i = 0; i < branchCount; i++) {
        var angle = Math.random() * Math.PI * 2;
        var dir = {
            x: Math.cos(angle),
            y: -(0.25 + Math.random() * 0.55),
            z: Math.sin(angle)
        };
        var steps = SPELL_CONFIG.BRANCH_STEPS + Math.floor(Math.random() * 3);
        growBranch(carve, tx + 0.5, ty + 0.5, tz + 0.5, dir, steps, SPELL_CONFIG.BRANCH_RADIUS, 0);
    }

    c.setValue("blocksToRestore", blocks);
    c.setValue("blocksIdList", idList);
    c.setValue("currentRestoreY", minY);
    c.setValue("maxRestoreY", maxY);

    // Toplanan tüm blokları havaya çevirerek çukuru aç
    for (var b = 0; b < blocks.length; b += 5) {
        world.setBlock(mappet.createBlockState("minecraft:air", 0), blocks[b], blocks[b + 1], blocks[b + 2]);
    }
}

/**
 * Bir "dalı" rastgele yürüyüşle büyütür; yürürken yön sürekli hafifçe
 * sapar (bu yüzden düz bir tünel değil, kıvrımlı/organik bir iz oluşur),
 * zaman zaman kendi alt-dalını fırlatır (en fazla 2 seviye derinlikte)
 * ve kalınlığı ilerledikçe incelir.
 */
function growBranch(carve, x, y, z, dir, steps, radius, depthLevel) {
    if (steps <= 0 || radius < 0.5 || depthLevel > 2) return;

    for (var s = 0; s < steps; s++) {
        // Yönü rastgele saptır (düzensizlik / organiklik için)
        dir.x += (Math.random() - 0.5) * 0.6;
        dir.y += (Math.random() - 0.5) * 0.3 - 0.05; // hafif aşağı eğilim
        dir.z += (Math.random() - 0.5) * 0.6;

        var len = Math.sqrt(dir.x * dir.x + dir.y * dir.y + dir.z * dir.z) || 1;
        dir.x /= len; dir.y /= len; dir.z /= len;

        x += dir.x * 1.1;
        y += dir.y * 1.1;
        z += dir.z * 1.1;

        var r = Math.max(0.6, radius * (1 - s / steps));
        var bx = Math.round(x), by = Math.round(y), bz = Math.round(z);
        var ri = Math.ceil(r);

        for (var ox = -ri; ox <= ri; ox++) {
            for (var oy = -ri; oy <= ri; oy++) {
                for (var oz = -ri; oz <= ri; oz++) {
                    var d = Math.sqrt(ox * ox + oy * oy + oz * oz);
                    // %18 ihtimalle blok atla -> pürüzlü/düzensiz kenar
                    if (d <= r && Math.random() < 0.82) {
                        carve(bx + ox, by + oy, bz + oz);
                    }
                }
            }
        }

        // Dallanma şansı: yeni bir alt dal (kök) fırlat
        if (s > 1 && s < steps - 1 && Math.random() < 0.22) {
            var branchDir = {
                x: dir.x + (Math.random() - 0.5) * 1.2,
                y: dir.y - Math.random() * 0.3,
                z: dir.z + (Math.random() - 0.5) * 1.2
            };
            growBranch(carve, x, y, z, branchDir, Math.floor((steps - s) * 0.6), r * 0.7, depthLevel + 1);
        }
    }
}

/**
 * Katman Katman Hızlı Onarım (RESTORE_START_TICK sonra başlar)
 */
function restoreLayerStep(c) {
    var world = c.getWorld();
    var blocks = c.getValue("blocksToRestore");
    var idList = c.getValue("blocksIdList");
    var currentY = c.getValue("currentRestoreY");
    var maxY = c.getValue("maxRestoreY");

    if (blocks === null || idList === null || currentY === null || maxY === null) return;
    if (currentY > maxY) return;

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