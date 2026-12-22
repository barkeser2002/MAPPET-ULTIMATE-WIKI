// ============================================================================
// Mappet 1.12.2 - Pentagram Scripti (10 saniye sonra otomatik kapanir)
// ============================================================================

// --- PENTAGRAM AYARLARI (MOR / MAVİ) ---
var PENTA = {
    RADIUS_OUTER: 3.8,
    RADIUS_OUTER2: 3.5,
    RADIUS_INNER: 2.3,
    RADIUS_CENTER: 0.55,
    RADIUS_VERTEX: 0.4,
    GROUND_Y: 0.08,
    ROT_SPEED: 0.025,
    OUTER_PTS: 80,
    OUTER2_PTS: 70,
    INNER_PTS: 50,
    CENTER_PTS: 16,
    VERTEX_PTS: 12,
    LINE_STEPS: 25
};

var LOOP_INTERVAL = 1;
var SURE_TICK = 200; // 10 saniye = 200 tick (20 tick = 1 saniye)

// ============================================================================
// BASLAT (artik ac/kapa degil, otomatik 10 saniye)
// ============================================================================
function main(c) {
    var subject = c.getSubject();
    if (subject === null || !subject.isPlayer()) return;

    var player = subject;
    var pos = player.getPosition();

    c.setValue("pentaTick", 0);
    player.send("\u00A7a\u00A7l[PENTAGRAM] \u00A7eA\u00E7\u0131ld\u0131! (10 saniye s\u00FCrecek)");
    player.playSound("minecraft:entity.player.levelup", pos.x, pos.y, pos.z, 0.5, 1.5);
    c.scheduleScript("loopPenta", LOOP_INTERVAL);
}

// ============================================================================
// ANA DONGU
// ============================================================================
function loopPenta(c) {
    var player = c.getSubject();
    if (player === null || !player.isPlayer()) return;

    var tick = c.getValue("pentaTick");
    if (tick === null) tick = 0;

    if (tick >= SURE_TICK) {
        player.send("\u00A7c\u00A7l[PENTAGRAM] \u00A77Kapand\u0131.");
        return; // yeniden zamanlamiyoruz, dongu burada biter
    }

    var world = player.getWorld();
    var pos = player.getPosition();

    var pPortal = mappet.getParticleType("portal");     // Mor/mavi
    var pRed = mappet.getParticleType("reddust");        // Renk ayarlanabilir toz

    drawPentagram(world, pPortal, pRed, pos.x, pos.y, pos.z, tick);

    tick++;
    c.setValue("pentaTick", tick);
    c.scheduleScript("loopPenta", LOOP_INTERVAL);
}

// ============================================================================
// PENTAGRAM CIZIMI
// ============================================================================
function drawPentagram(world, pPortal, pRed, cx, cy, cz, tick) {
    var gy = cy + PENTA.GROUND_Y;
    var rot = tick * PENTA.ROT_SPEED;

    // 1. DIS CIFT HALKA
    drawPurpleCircle(world, pPortal, pRed, cx, gy, cz, PENTA.RADIUS_OUTER, PENTA.OUTER_PTS, rot);
    drawPurpleCircle(world, pPortal, pRed, cx, gy, cz, PENTA.RADIUS_OUTER2, PENTA.OUTER2_PTS, rot);

    // 2. IC HALKA
    drawPurpleCircle(world, pPortal, pRed, cx, gy, cz, PENTA.RADIUS_INNER, PENTA.INNER_PTS, -rot);

    // 3. MERKEZ DAIRESI
    drawPurpleCircle(world, pPortal, pRed, cx, gy, cz, PENTA.RADIUS_CENTER, PENTA.CENTER_PTS, rot * 2);

    // 4. PENTAGRAM YILDIZI (0->2->4->1->3->0)
    var verts = [];
    for (var v = 0; v < 5; v++) {
        var va = rot + (v / 5.0) * 2.0 * Math.PI - (Math.PI / 2.0);
        verts.push({
            x: cx + PENTA.RADIUS_OUTER2 * Math.cos(va),
            z: cz + PENTA.RADIUS_OUTER2 * Math.sin(va)
        });
    }
    var order = [0, 2, 4, 1, 3, 0];
    for (var s = 0; s < order.length - 1; s++) {
        var from = verts[order[s]];
        var to = verts[order[s + 1]];
        drawPurpleLine(world, pPortal, pRed, from.x, gy, from.z, to.x, gy, to.z, PENTA.LINE_STEPS);
    }

    // 5. KOSE DAIRELERI
    for (var k = 0; k < 5; k++) {
        var ka = rot + (k / 5.0) * 2.0 * Math.PI - (Math.PI / 2.0);
        var kvx = cx + PENTA.RADIUS_OUTER * Math.cos(ka);
        var kvz = cz + PENTA.RADIUS_OUTER * Math.sin(ka);
        drawPurpleCircle(world, pPortal, pRed, kvx, gy, kvz, PENTA.RADIUS_VERTEX, PENTA.VERTEX_PTS, -rot * 3);
    }

    // 6. RADYAL CIZGILER
    for (var r = 0; r < 5; r++) {
        var ra = rot + (r / 5.0) * 2.0 * Math.PI - (Math.PI / 2.0);
        var ix = cx + PENTA.RADIUS_INNER * Math.cos(ra);
        var iz = cz + PENTA.RADIUS_INNER * Math.sin(ra);
        var ox = cx + PENTA.RADIUS_OUTER2 * Math.cos(ra);
        var oz = cz + PENTA.RADIUS_OUTER2 * Math.sin(ra);
        drawPurpleLine(world, pPortal, pRed, ix, gy, iz, ox, gy, oz, 12);
    }
}

function drawPurpleCircle(world, pPortal, pRed, cx, cy, cz, radius, count, rotOffset) {
    for (var i = 0; i < count; i++) {
        var angle = rotOffset + (i / count) * 2.0 * Math.PI;
        var px = cx + radius * Math.cos(angle);
        var pz = cz + radius * Math.sin(angle);

        if (pPortal !== null) {
            world.spawnParticles(pPortal, true, px, cy, pz, 1, 0.01, 0.003, 0.01, 0);
        }
        // Renk maviye kaydirildi: R dusuruldu, B artirildi
        if (pRed !== null && i % 3 === 0) {
            world.spawnParticles(pRed, true, px, cy, pz, 0, 0.20, 0.10, 1.0, 1);
        }
    }
}

function drawPurpleLine(world, pPortal, pRed, x1, y1, z1, x2, y2, z2, steps) {
    for (var i = 0; i <= steps; i++) {
        var t = i / steps;
        var px = x1 + (x2 - x1) * t;
        var py = y1 + (y2 - y1) * t;
        var pz = z1 + (z2 - z1) * t;

        if (pPortal !== null) {
            world.spawnParticles(pPortal, true, px, py, pz, 1, 0.01, 0.003, 0.01, 0);
        }
        // Renk maviye kaydirildi: R dusuruldu, B artirildi
        if (pRed !== null && i % 2 === 0) {
            world.spawnParticles(pRed, true, px, py, pz, 0, 0.20, 0.10, 1.0, 1);
        }
    }
}