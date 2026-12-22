// ============================================================================
// Mappet 1.12.2 - Bifrost Scripti (3.5 saniye sonra otomatik kapanir)
// Thor'un gokkusagi koprusu tarzi, oyuncu etrafinda donen renkli isik sutunu
// ============================================================================

// --- BIFROST AYARLARI ---
var BIFROST = {
    HEIGHT: 10,        // sutunun yuksekligi (blok)
    RADIUS: 1.3,        // sutunun yaricapi
    ROT_SPEED: 0.35,    // donus hizi (radyan/tick)
    HUE_SPEED: 0.02,    // renk gecis hizi (0-1 araligi, tick basi)
    HUE_HEIGHT_SHIFT: 0.06, // yukseklige gore renk kaymasi (gokkusagi katmanlari)
    RING_PTS: 10,       // her yukseklik katmaninda kac parcacik
    LAYERS: 20,         // sutun boyunca kac katman (HEIGHT'e yayilir)
    GROUND_RING_PTS: 40,
    GROUND_RADIUS: 2.2
};

// --- ZEMIN PARCALANMA (minik kirilma efekti, kalici blok DEGIL) ---
var CRACK = {
    RADIUS: 2.2,   // parcalanma alaninin yaricapi
    COUNT: 30      // kac kirilma parcacigi patlatilsin (minik/az)
};

var LOOP_INTERVAL = 1;
var SURE_TICK = 70; // 3.5 saniye = 70 tick (20 tick = 1 saniye)

// ============================================================================
// BASLAT
// ============================================================================
function main(c) {
    var subject = c.getSubject();
    if (subject === null || !subject.isPlayer()) return;

    var player = subject;
    var pos = player.getPosition();

    c.setValue("bifrostTick", 0);
    player.send("\u00A7b\u00A7l[BIFROST] \u00A7fA\u00E7\u0131l\u0131yor...");
    player.playSound("minecraft:entity.enderman.teleport", pos.x, pos.y, pos.z, 0.7, 0.6);
    c.scheduleScript("loopBifrost", LOOP_INTERVAL);
}

// ============================================================================
// ANA DONGU
// ============================================================================
function loopBifrost(c) {
    var player = c.getSubject();
    if (player === null || !player.isPlayer()) return;

    var tick = c.getValue("bifrostTick");
    if (tick === null) tick = 0;

    var world = player.getWorld();
    var pos = player.getPosition();

    if (tick >= SURE_TICK) {
        player.send("\u00A7b\u00A7l[BIFROST] \u00A77Kapand\u0131.");
        zeminParcala(world, pos.x, pos.y, pos.z);
        return; // yeniden zamanlamiyoruz, dongu burada biter
    }

    var pDust = mappet.getParticleType("reddust");   // RGB renkli toz
    var pEnd = mappet.getParticleType("endrod");      // parlak beyaz-sari cizgi
    var pPortal = mappet.getParticleType("portal");   // hafif mor parilti

    drawBifrostColumn(world, pDust, pEnd, pPortal, pos.x, pos.y, pos.z, tick);

    tick++;
    c.setValue("bifrostTick", tick);
    c.scheduleScript("loopBifrost", LOOP_INTERVAL);
}

// ============================================================================
// BIFROST SUTUNU CIZIMI
// ============================================================================
function drawBifrostColumn(world, pDust, pEnd, pPortal, cx, cy, cz, tick) {
    var rot = tick * BIFROST.ROT_SPEED;
    var baseHue = (tick * BIFROST.HUE_SPEED) % 1.0;

    // 1. YERDEKI GOKKUSAGI HALKASI (statik renkler, donen)
    for (var g = 0; g < BIFROST.GROUND_RING_PTS; g++) {
        var ga = rot * 0.5 + (g / BIFROST.GROUND_RING_PTS) * 2.0 * Math.PI;
        var gx = cx + BIFROST.GROUND_RADIUS * Math.cos(ga);
        var gz = cz + BIFROST.GROUND_RADIUS * Math.sin(ga);
        var gHue = (g / BIFROST.GROUND_RING_PTS + baseHue) % 1.0;
        var gRgb = hsbToRgb(gHue, 1.0, 1.0);

        if (pDust !== null) {
            world.spawnParticles(pDust, true, gx, cy + 0.1, gz, 0, gRgb.r, gRgb.g, gRgb.b, 1);
        }
    }

    // 2. DONEN GOKKUSAGI SUTUNU (yukseklik boyunca katmanlar)
    for (var l = 0; l < BIFROST.LAYERS; l++) {
        var h = (l / BIFROST.LAYERS) * BIFROST.HEIGHT;
        var layerHue = (baseHue + l * BIFROST.HUE_HEIGHT_SHIFT) % 1.0;
        var rgb = hsbToRgb(layerHue, 1.0, 1.0);

        // yukseklige gore yaricap hafifce daralir (koni hissi)
        var r = BIFROST.RADIUS * (1.0 - 0.15 * (h / BIFROST.HEIGHT));

        for (var p = 0; p < BIFROST.RING_PTS; p++) {
            var ang = rot + (p / BIFROST.RING_PTS) * 2.0 * Math.PI + l * 0.3;
            var px = cx + r * Math.cos(ang);
            var pz = cz + r * Math.sin(ang);
            var py = cy + h;

            if (pDust !== null) {
                world.spawnParticles(pDust, true, px, py, pz, 0, rgb.r, rgb.g, rgb.b, 1);
            }
        }
    }

    // 3. MERKEZ ISIK CEKIRDEGI (endrod, dikey parlak cizgi)
    if (pEnd !== null && tick % 2 === 0) {
        var coreH = ((tick * 0.5) % BIFROST.HEIGHT);
        world.spawnParticles(pEnd, true, cx, cy + coreH, cz, 1, 0.05, 0.05, 0.05, 0.01);
    }

    // 4. HAFIF PORTAL PARILTISI (sutun etrafinda rastgele hissi)
    if (pPortal !== null && tick % 3 === 0) {
        var sparkH = BIFROST.HEIGHT * Math.random();
        var sparkA = Math.random() * 2.0 * Math.PI;
        var sparkR = BIFROST.RADIUS * 1.4;
        var sx = cx + sparkR * Math.cos(sparkA);
        var sz = cz + sparkR * Math.sin(sparkA);
        world.spawnParticles(pPortal, true, sx, cy + sparkH, sz, 1, 0.02, 0.02, 0.02, 0);
    }
}

// ============================================================================
// HSB (HUE/SAT/BRIGHT) -> RGB (0.0 - 1.0 araliginda, reddust icin)
// ============================================================================
function hsbToRgb(h, s, v) {
    var i = Math.floor(h * 6);
    var f = h * 6 - i;
    var p = v * (1 - s);
    var q = v * (1 - f * s);
    var t = v * (1 - (1 - f) * s);

    var r, g, b;
    switch (i % 6) {
        case 0: r = v; g = t; b = p; break;
        case 1: r = q; g = v; b = p; break;
        case 2: r = p; g = v; b = t; break;
        case 3: r = p; g = q; b = v; break;
        case 4: r = t; g = p; b = v; break;
        case 5: r = v; g = p; b = q; break;
    }

    // reddust'ta 0.0 renk siyaha degil "varsayilan kirmiziya" denk gelebilir,
    // bu yuzden alt siniri cok dusuk tutmuyoruz (min ~0.02)
    return {
        r: Math.max(0.02, r),
        g: Math.max(0.02, g),
        b: Math.max(0.02, b)
    };
}

// ============================================================================
// KALICI YANIK IZI (sutun kapandiginda bir kez calisir, kaldirilmaz)
// ============================================================================
// ============================================================================
// ZEMIN PARCALANMA (minik kirilma efekti - GERCEK BLOK KOYMAZ, sadece parcacik)
// ============================================================================
function zeminParcala(world, cx, cy, cz) {
    var gy = Math.floor(cy);

    // Zeminde hangi blok varsa onun kirilma dokusunu kullanmaya calis
    var blockName = null;
    try { blockName = world.getBlock(Math.floor(cx), gy - 1, Math.floor(cz)).getRegistryName(); } catch (e1) {}

    var pCrack = null;
    try {
        if (blockName) {
            pCrack = mappet.getBlockParticle(blockName); // varsa dogru dokuyu verir
        }
    } catch (e2) {}
    if (pCrack === null) {
        try { pCrack = mappet.getParticleType("blockcrack"); } catch (e3) {}
    }

    for (var i = 0; i < CRACK.COUNT; i++) {
        var ang = Math.random() * 2.0 * Math.PI;
        var dist = Math.random() * CRACK.RADIUS;
        var px = cx + dist * Math.cos(ang);
        var pz = cz + dist * Math.sin(ang);
        var py = gy + 0.1;

        if (pCrack !== null) {
            try {
                world.spawnParticles(pCrack, true, px, py, pz, 1, 0.1, 0.05, 0.1, 0.05);
            } catch (e4) {}
        }
    }

    // hafif toz/duman dokunuşu (opsiyonel, gerceklik katmak icin)
    var pSmoke = null;
    try { pSmoke = mappet.getParticleType("smoke"); } catch (e5) {}
    if (pSmoke !== null) {
        world.spawnParticles(pSmoke, true, cx, gy + 0.2, cz, 8, 0.6, 0.05, 0.6, 0.01);
    }
}