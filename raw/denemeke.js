// ============================================================================
// Mappet - Sans Dodge (TEK DOSYA, Toggle)
// Scripti calistir -> ACILIR. Tekrar calistir -> KAPANIR.
// Acikken her tick vurulmayi kontrol eder, vurulunca hasari siler + yana ISINLAR.
// ============================================================================

var DODGE = {
    OYUNCU_ADI: "OyuncuAdi",
    MESAFE: 3.0,
    BEKLEME_TICK: 6      // arka arkaya tetiklenmeyi onler
};

// ============================================================================
// TETIKLEME (ac/kapa)
// ============================================================================
function main(c) {
    var oyuncu = c.getSubject();
    if (!oyuncu || !oyuncu.isPlayer()) return;
    if (oyuncu.getName() !== DODGE.OYUNCU_ADI) return;

    var states = oyuncu.getStates();

    if (stateVarMi(states, "ss_dodge_acik")) {
        stateSil(states, "ss_dodge_acik");
        oyuncu.send("\u00A7c\u00A7lDODGE: \u00A74KAPALI");
    } else {
        stateAyarla(states, "ss_dodge_acik", true);
        var token = Math.floor(Math.random() * 1000000000);
        try { states.setNumber("ss_dodge_token", token); } catch (e) {}
        oyuncu.send("\u00A7a\u00A7lDODGE: \u00A72A\u00C7IK");
        dodgeDongu(c, states, token, oyuncuCan(oyuncu), 0);
    }
}

// ============================================================================
// ANA DONGU (her tick)
// ============================================================================
function dodgeDongu(c, states, token, oncekiCan, bekleme) {
    var oyuncu = c.getSubject();
    if (!oyuncu || !oyuncu.isPlayer()) return;
    if (!stateVarMi(states, "ss_dodge_acik")) return;

    // Ust uste acilip kapanmada eski dongu kendini bitirsin
    try {
        if (states.has("ss_dodge_token") && states.getNumber("ss_dodge_token") !== token) return;
    } catch (e) {}

    var can = oyuncuCan(oyuncu);
    var vurulma = 0;
    try { vurulma = oyuncu.getMinecraftEntity().field_70737_aN; } catch (e1) {}

    var vuruldu = (bekleme <= 0) && (can < oncekiCan || vurulma > 0);

    if (vuruldu) {
        dodgeUygula(oyuncu, states);
        can = oyuncuCan(oyuncu);
        bekleme = DODGE.BEKLEME_TICK;
    } else if (bekleme > 0) {
        bekleme--;
    }

    c.scheduleScript(1, function (ctx) {
        dodgeDongu(ctx, states, token, can, bekleme);
    });
}

// ============================================================================
// DODGE: hasari sil + yana isinla
// ============================================================================
function dodgeUygula(oyuncu, states) {
    // Hasari/sarsintiyi sil, cani fulle
    try {
        var mc = oyuncu.getMinecraftEntity();
        if (mc !== null) {
            mc.field_70172_ad = 20;
            mc.field_70737_aN = 0;
            mc.field_70159_w = 0;
            mc.field_70181_x = 0;
            mc.field_70179_y = 0;
            mc.func_70606_e(mc.func_110138_aP());
        }
    } catch (e) {
        try { oyuncu.setHealth(oyuncu.getMaxHealth()); } catch (e2) {}
    }

    var world = oyuncu.getWorld();
    var pos = oyuncu.getPosition();
    var rot = oyuncu.getRotations();
    var yawRad = rot.z * (Math.PI / 180);

    // Sirali yon (1 / -1)
    var son = 1;
    try { if (states.has("ss_dodge_yon")) son = states.getNumber("ss_dodge_yon"); } catch (e3) {}
    var yon = -son;
    try { states.setNumber("ss_dodge_yon", yon); } catch (e4) {}

    var sagX = Math.cos(yawRad);
    var sagZ = Math.sin(yawRad);

    var yeniX = pos.x + sagX * yon * DODGE.MESAFE;
    var yeniY = pos.y;
    var yeniZ = pos.z + sagZ * yon * DODGE.MESAFE;

    var pSmoke = mappet.getParticleType("smoke");

    try { world.playSound("minecraft:entity.endermen.teleport", pos.x, pos.y, pos.z, 1.5, 1.4); } catch (e5) {}
    try {
        if (pSmoke !== null) world.spawnParticles(pSmoke, false, pos.x, pos.y + 1.0, pos.z, 12, 0.2, 0.5, 0.2, 0.05);
    } catch (e6) {}

    oyuncu.setPosition(yeniX, yeniY, yeniZ);

    try {
        if (pSmoke !== null) world.spawnParticles(pSmoke, false, yeniX, yeniY + 1.0, yeniZ, 8, 0.2, 0.5, 0.2, 0.02);
    } catch (e7) {}

    var mesaj = (yon === 1)
        ? "\u00A7c\u00A7lMISS! \u00A7e[SA\u011EA TELEPORT]"
        : "\u00A7c\u00A7lMISS! \u00A7e[SOLA TELEPORT]";
    try { oyuncu.sendActionBar(mesaj); } catch (e8) { oyuncu.send(mesaj); }
}

// ============================================================================
// YARDIMCILAR
// ============================================================================
function oyuncuCan(oyuncu) {
    try { return oyuncu.getHealth(); } catch (e1) {}
    try { return oyuncu.getMinecraftEntity().func_110143_aS(); } catch (e2) {}
    return 20;
}

function stateVarMi(states, isim) {
    try { return states.has(isim); } catch (e1) {}
    return false;
}

function stateAyarla(states, isim, deger) {
    try { states.setBoolean(isim, deger); return; } catch (e1) {}
    try { states.set(isim, deger); return; } catch (e2) {}
    try { states.setNumber(isim, deger ? 1 : 0); } catch (e3) {}
}

function stateSil(states, isim) {
    try { states.reset(isim); return; } catch (e1) {}
    try { states.remove(isim); return; } catch (e2) {}
    try { states.delete(isim); return; } catch (e3) {}
    try { states.unset(isim); return; } catch (e4) {}
    try { states.setBoolean(isim, false); } catch (e5) {}
}