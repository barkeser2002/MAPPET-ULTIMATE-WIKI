// ============================================================================
// Mappet 1.12.2 - PATLAMA (vurulan kisinin savrulup durdugu yerde yarik)
// Bu script "attack" trigger'ina baglanir. Trigger'in hedefi (subject)
// VURULAN kisi olmali. Savurma buyusu ayri calisir; bu script vurulan kisinin
// DURMASINI bekler, durdugu noktada krateri/yariği acar, sonra onarir.
// ============================================================================

var SPELL_CONFIG = {
    // Hasar
    DAMAGE_RADIUS: 15.0,         // Hasar alani yaricapi
    DAMAGE_AMOUNT: 100.0,        // Verilecek hasar
    DAMAGE_VICTIM: false,        // true yaparsan savrulan kisinin kendisi de hasar alir

    // Yarik boyutu
    SIZE_RADIUS: 4,             // 10 -> 21x21 blok alan
    MAX_DEPTH:4,                // Maksimum derinlik

    // Onarim (20 tick = 1 saniye)
    RESTORE_START_TICK: 80,      // Patlamadan 4 saniye sonra geri doner
    RESTORE_TICK_INTERVAL: 1,

    // Savrulan kisinin durmasini bekleme
    SETTLE_CHECK_INTERVAL: 2,    // kac tick'te bir konum kontrol edilsin
    SETTLE_MIN_TICK: 6,          // savrulma baslasin diye en az bu kadar bekle
    SETTLE_MAX_TICK: 120,         // en gec bu kadar bekle (4 sn), durmasa da patlat
    SETTLE_STILL_COUNT: 3,       // ust uste kac kontrolde hareketsizse "durdu" say
    SETTLE_MOVE_THRESHOLD: 0.08, // iki kontrol arasi bu mesafeden az hareket = duruyor

    GROUND_SCAN_DEPTH: 40        // havadaysa zemini bulmak icin asagi kac blok taransin
};

/**
 * Giris: trigger tetiklenince cagrilir. Vurulan kisinin durmasini beklemeye baslar.
 */
function main(c) {
    var victim = c.getSubject();
    if (victim === null || victim === undefined) return;

    var p = victim.getPosition();
    c.setValue("yrkTick", 0);
    c.setValue("yrkStill", 0);
    c.setValue("yrkLastX", p.x);
    c.setValue("yrkLastY", p.y);
    c.setValue("yrkLastZ", p.z);

    c.scheduleScript("settleCheck", SPELL_CONFIG.SETTLE_CHECK_INTERVAL);
}

/**
 * Vurulan kisi durdu mu diye kontrol eder; durunca (ya da sure dolunca) patlatir.
 */
function settleCheck(c) {
    var tick = Number(c.getValue("yrkTick")) + SPELL_CONFIG.SETTLE_CHECK_INTERVAL;
    var still = Number(c.getValue("yrkStill"));
    var lastX = Number(c.getValue("yrkLastX"));
    var lastY = Number(c.getValue("yrkLastY"));
    var lastZ = Number(c.getValue("yrkLastZ"));

    var victim = c.getSubject();
    var x = lastX, y = lastY, z = lastZ;

    if (victim !== null && victim !== undefined) {
        try {
            var p = victim.getPosition();
            x = p.x; y = p.y; z = p.z;
        } catch (e) {}
    }

    var dx = x - lastX, dy = y - lastY, dz = z - lastZ;
    var moved = Math.sqrt(dx * dx + dy * dy + dz * dz);

    if (moved < SPELL_CONFIG.SETTLE_MOVE_THRESHOLD) still++;
    else still = 0;

    c.setValue("yrkTick", tick);
    c.setValue("yrkStill", still);
    c.setValue("yrkLastX", x);
    c.setValue("yrkLastY", y);
    c.setValue("yrkLastZ", z);

    var settled = (tick >= SPELL_CONFIG.SETTLE_MIN_TICK && still >= SPELL_CONFIG.SETTLE_STILL_COUNT);

    if (settled || tick >= SPELL_CONFIG.SETTLE_MAX_TICK) {
        patlat(c, victim, x, y, z);
        return;
    }

    c.scheduleScript("settleCheck", SPELL_CONFIG.SETTLE_CHECK_INTERVAL);
}

/**
 * Vurulan kisinin durdugu noktada patlamayi gerceklestirir.
 */
function patlat(c, victim, px, py, pz) {
    var world = c.getWorld();
    var gy = findSurfaceY(world, px, py, pz);

    world.playSound("minecraft:entity.generic.explode", px, gy, pz, 1.8, 1.0);

    triggerStructuredExplosion(c, px, gy, pz);

    var hitEntities = world.getEntities(px, gy, pz, SPELL_CONFIG.DAMAGE_RADIUS);
    if (hitEntities !== null) {
        for (var e = 0; e < hitEntities.size(); e++) {
            var ent = hitEntities.get(e);
            if (ent === null) continue;

            if (!SPELL_CONFIG.DAMAGE_VICTIM && victim !== null && victim !== undefined && isSameEntity(ent, victim)) {
                continue;
            }

            ent.damage(SPELL_CONFIG.DAMAGE_AMOUNT);
        }
    }

    c.scheduleScript("restoreLayerStep", SPELL_CONFIG.RESTORE_START_TICK);
}

function isSameEntity(a, b) {
    try { if (a.isSame(b)) return true; } catch (e1) {}
    try { if (a.getUniqueId() === b.getUniqueId()) return true; } catch (e2) {}
    return false;
}

/**
 * Havada durduysa (zaman asimi) zemini bulur: asagi dogru ilk kati blogun ustu.
 */
function findSurfaceY(world, x, y, z) {
    var bx = Math.floor(x), bz = Math.floor(z);
    var by = Math.floor(y);

    for (var i = 0; i <= SPELL_CONFIG.GROUND_SCAN_DEPTH; i++) {
        var cy = by - i;
        if (cy < 0) break;
        try {
            var st = world.getBlock(bx, cy, bz);
            if (st !== null && !st.isAir()) return cy + 1;
        } catch (e) {}
    }
    return by;
}

/**
 * Rastgele derinlikli TNT tipi cukur hesabi (orijinal mantik aynen).
 */
function triggerStructuredExplosion(c, targetX, targetY, targetZ) {
    var world = c.getWorld();
    var size = SPELL_CONFIG.SIZE_RADIUS;
    var maxDepth = SPELL_CONFIG.MAX_DEPTH;

    var minY = 999, maxY = -999;
    var blocks = [];
    var idMap = {}, idList = [];

    var tx = Math.floor(targetX), ty = Math.floor(targetY), tz = Math.floor(targetZ);

    for (var dx = -size; dx <= size; dx++) {
        for (var dz = -size; dz <= size; dz++) {

            var randVal = Math.random();
            var randomDepth = maxDepth;

            if (Math.abs(dx) === size || Math.abs(dz) === size) {
                if (randVal < 0.4) randomDepth = maxDepth - 2;
                else if (randVal < 0.8) randomDepth = maxDepth - 1;
            } else {
                if (randVal < 0.25) randomDepth = maxDepth - 1;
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

    for (var i = 0; i < blocks.length; i += 5) {
        world.setBlock(mappet.createBlockState("minecraft:air", 0), blocks[i], blocks[i + 1], blocks[i + 2]);
    }
}

/**
 * Katman katman hizli onarim (orijinal mantik aynen).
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