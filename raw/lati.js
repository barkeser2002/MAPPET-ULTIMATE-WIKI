// ============================================================================
// Mappet 1.12.2 - SS Kanat + Pentagram Scripti (Toggle Aç/Kapa)
// Dosya Adı: ss_kanat.js
// Kurulum: minecraft/saves/<DÜNYA_ADI>/mappet/scripts/ Klasörüne yerleştirin.
// Kullanım: /mappet script exec ss_kanat.js
// ============================================================================

// --- KANAT SÜTUN AYARLARI (SİYAH + KIRMIZI) ---
var COL = {
    HEIGHT: 5.5,
    STEPS: 35,
    BACK_OFFSET: 3.0,
    SPREAD_BOTTOM: 0.6,
    SPREAD_TOP: 2.8,
    // Siyah duman
    SMOKE_COUNT: 4,
    SMOKE_SPREAD: 0.30,
    // Büyük siyah duman
    LSMOKE_COUNT: 2,
    LSMOKE_SPREAD: 0.25,
    // Kırmızı toz
    RED_COUNT: 3,
    RED_SPREAD: 0.25,
    RED_CHANCE: 0.55
};

// --- PENTAGRAM AYARLARI (MOR / MAVİMSİ) ---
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

// =========================================================================
// TOGGLE AÇ / KAPA
// =========================================================================
function main(c) {
    var subject = c.getSubject();
    if (subject === null || !subject.isPlayer()) return;

    var player = subject;
    var states = player.getStates();
    var pos = player.getPosition();

    if (states.has("ss_wings_active")) {
        states.reset("ss_wings_active");
        player.send("\u00A7c\u00A7l[KANAT] \u00A77Kapat\u0131ld\u0131.");
        player.playSound("minecraft:ui.button.click", pos.x, pos.y, pos.z, 1.0, 0.8);
    } else {
        states.setNumber("ss_wings_active", 1);
        c.setValue("wingTick", 0);
        player.send("\u00A7a\u00A7l[KANAT] \u00A7eA\u00E7\u0131ld\u0131!");
        player.playSound("minecraft:entity.player.levelup", pos.x, pos.y, pos.z, 0.5, 1.5);
        c.scheduleScript("loopWings", LOOP_INTERVAL);
    }
}

// =========================================================================
// ANA DÖNGÜ
// =========================================================================
function loopWings(c) {
    var player = c.getSubject();
    if (player === null || !player.isPlayer()) return;
    if (!player.getStates().has("ss_wings_active")) return;

    var world = player.getWorld();
    var pos = player.getPosition();
    var tick = c.getValue("wingTick");
    if (tick === null) tick = 0;

    // Yön vektörleri
    var yaw = player.getYaw();
    var rad = (yaw + 90) * Math.PI / 180.0;
    var cosY = Math.cos(rad);
    var sinY = Math.sin(rad);
    var backX = -cosY;
    var backZ = -sinY;
    var rightX = -sinY;
    var rightZ = cosY;

    // Partikül tipleri
    var pSmoke = mappet.getParticleType("smoke");           // Siyah duman
    var pLSmoke = mappet.getParticleType("largesmoke");     // Büyük siyah duman
    var pRed = mappet.getParticleType("reddust");           // Kırmızı toz
    var pPortal = mappet.getParticleType("portal");         // Mor (pentagram)

    // === KANATLAR (SİYAH + KIRMIZI) ===
    drawColumns(world, pSmoke, pLSmoke, pRed, pos, backX, backZ, rightX, rightZ);

    // === PENTAGRAM (MOR / MAVİMSİ) ===
    drawPentagram(world, pPortal, pRed, pos.x, pos.y, pos.z, tick);

    tick++;
    c.setValue("wingTick", tick);
    c.scheduleScript("loopWings", LOOP_INTERVAL);
}

// =========================================================================
// KANATLAR: 3 DİKEY SÜTUN (SİYAH DUMAN + KIRMIZI TOZ)
// =========================================================================
function drawColumns(world, pSmoke, pLSmoke, pRed, pos, backX, backZ, rightX, rightZ) {
    for (var i = 0; i <= COL.STEPS; i++) {
        var t = i / COL.STEPS;
        var h = t * COL.HEIGHT;
        var spread = COL.SPREAD_BOTTOM + t * (COL.SPREAD_TOP - COL.SPREAD_BOTTOM);

        var bx = pos.x + backX * COL.BACK_OFFSET;
        var by = pos.y + h;
        var bz = pos.z + backZ * COL.BACK_OFFSET;

        // Sol sütun
        var lx = bx - rightX * spread;
        var lz = bz - rightZ * spread;
        spawnWingSlice(world, pSmoke, pLSmoke, pRed, lx, by, lz);

        // Sağ sütun
        var rx = bx + rightX * spread;
        var rz = bz + rightZ * spread;
        spawnWingSlice(world, pSmoke, pLSmoke, pRed, rx, by, rz);

        // Orta sütun
        var mx = pos.x + backX * (COL.BACK_OFFSET + 0.2);
        var mz = pos.z + backZ * (COL.BACK_OFFSET + 0.2);
        spawnWingSlice(world, pSmoke, pLSmoke, pRed, mx, by, mz);
    }
}

function spawnWingSlice(world, pSmoke, pLSmoke, pRed, x, y, z) {
    // SİYAH küçük duman
    if (pSmoke !== null) {
        world.spawnParticles(pSmoke, true, x, y, z,
            COL.SMOKE_COUNT, COL.SMOKE_SPREAD, COL.SMOKE_SPREAD, COL.SMOKE_SPREAD, 0);
    }
    // SİYAH büyük duman (ekstra yoğunluk)
    if (pLSmoke !== null) {
        world.spawnParticles(pLSmoke, true, x, y, z,
            COL.LSMOKE_COUNT, COL.LSMOKE_SPREAD, COL.LSMOKE_SPREAD, COL.LSMOKE_SPREAD, 0);
    }
    // KIRMIZI toz
    if (pRed !== null && Math.random() < COL.RED_CHANCE) {
        world.spawnParticles(pRed, true, x, y, z,
            COL.RED_COUNT, COL.RED_SPREAD, COL.RED_SPREAD, COL.RED_SPREAD, 0);
    }
}

// =========================================================================
// PENTAGRAM: MOR/MAVİMSİ (portal + reddust renk modu)
// =========================================================================
function drawPentagram(world, pPortal, pRed, cx, cy, cz, tick) {
    var gy = cy + PENTA.GROUND_Y;
    var rot = tick * PENTA.ROT_SPEED;

    // 1. DIŞ ÇİFT HALKA
    drawPurpleCircle(world, pPortal, pRed, cx, gy, cz, PENTA.RADIUS_OUTER, PENTA.OUTER_PTS, rot);
    drawPurpleCircle(world, pPortal, pRed, cx, gy, cz, PENTA.RADIUS_OUTER2, PENTA.OUTER2_PTS, rot);

    // 2. İÇ HALKA
    drawPurpleCircle(world, pPortal, pRed, cx, gy, cz, PENTA.RADIUS_INNER, PENTA.INNER_PTS, -rot);

    // 3. MERKEZ DAİRESİ
    drawPurpleCircle(world, pPortal, pRed, cx, gy, cz, PENTA.RADIUS_CENTER, PENTA.CENTER_PTS, rot * 2);

    // 4. PENTAGRAM YILDIZI (0→2→4→1→3→0)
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

    // 5. KÖŞE DAİRELERİ
    for (var k = 0; k < 5; k++) {
        var ka = rot + (k / 5.0) * 2.0 * Math.PI - (Math.PI / 2.0);
        var kvx = cx + PENTA.RADIUS_OUTER * Math.cos(ka);
        var kvz = cz + PENTA.RADIUS_OUTER * Math.sin(ka);
        drawPurpleCircle(world, pPortal, pRed, kvx, gy, kvz, PENTA.RADIUS_VERTEX, PENTA.VERTEX_PTS, -rot * 3);
    }

    // 6. RADYAL ÇİZGİLER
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
        if (pRed !== null && i % 3 === 0) {
            world.spawnParticles(pRed, true, px, cy, pz, 0, 0.45, 0.08, 0.95, 1);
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
        if (pRed !== null && i % 2 === 0) {
            world.spawnParticles(pRed, true, px, py, pz, 0, 0.45, 0.08, 0.95, 1);
        }
    }
}