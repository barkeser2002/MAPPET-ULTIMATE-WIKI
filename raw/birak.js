// ============================================================================
// Mappet - Chat Komutu: .birak / .koru
// .birak  -> tum koruma NPC'leri (SOLDIER_NAME) saldiriyi birakir, seni takip eder
// .koru   -> koruma modu tekrar aktif olur (npc_koruma_tick.txt tekrar calisir)
// ============================================================================

var KORUNAN_OYUNCU_ADI = "OyuncuAdi";
var SOLDIER_NAME = "Entity"; // koruma NPC'lerinin oyun ici gorunen ismi
var ARAMA_YARICAPI = 60;

function main(c) {
    var player = c.getSubject();
    if (!player || !player.isPlayer()) return;

    var msg = c.getValue("message");
    if (!msg) return;
    msg = String(msg).trim();
    if (msg === "") return;

    try { if (c.cancel) c.cancel(); } catch (e0) {}

    if (msg === ".bırak" || msg === ".birak") {
        mappet.set("koruma_aktif", false);

        var npcler = bulKorumaNpcleri(c, player);
        var sayac = 0;

        for (var i = 0; i < npcler.length; i++) {
            var e = npcler[i];
            try {
                e.setTarget(null);
                e.clearEntityPatrols();
                e.follow(KORUNAN_OYUNCU_ADI);
                sayac++;
            } catch (eF) {}
        }

        player.send("§a§l[Koruma] §r§a" + sayac + " NPC sald\u0131r\u0131y\u0131 b\u0131rakt\u0131 ve sizi takip ediyor.");
        return;
    }

    if (msg === ".koru") {
        mappet.set("koruma_aktif", true);
        player.send("§a§l[Koruma] §r§aKoruma modu tekrar AKT\u0130F.");
        return;
    }
}

function bulKorumaNpcleri(c, player) {
    var pos = player.getPosition();
    var all = [];
    try { all = c.getWorld().getEntities(pos.x, pos.y, pos.z, ARAMA_YARICAPI); }
    catch (e1) { return []; }

    var sonuc = [];
    for (var i = 0; i < all.length; i++) {
        var e = all[i];
        if (!e) continue;

        var npcMu = false;
        try { npcMu = e.isNpc(); } catch (eA) {}
        if (!npcMu) continue;

        var isim = "";
        try { isim = e.getName(); } catch (eB) {}

        if (isim === SOLDIER_NAME) sonuc.push(e);
    }
    return sonuc;
}