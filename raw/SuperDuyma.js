// ============================================================================
// Mappet 1.12.2 - SUPER DUYMA
// Gucun sahibi, 248 blok icindeki herkesin sohbet mesajlarini (fisiltilari)
// mesafe ve yon bilgisiyle duyar. 248 bloktan uzaktakini DUYAMAZ.
//
// ACMA/KAPAMA: Scripti calistirinca (tus/ability trigger'i) guc ACILIR, tekrar
// calistirinca KAPANIR. Baslangicta kapalidir.
// DUYMA: Mappet sohbeti sadece CHAT trigger'indan gorebilir. Bu yuzden ayni
// scripti ayrica CHAT trigger'ina da bagla; guc aciksa mesajlari oradan alir.
// Tek trigger'in varsa (sadece chat) chat'e "duyma" yazarak da ac/kapa yapabilirsin.
// ============================================================================

var DUYMA = {
    MENZIL: 248,                   // en fazla bu kadar blok uzaktakini duyar
    SAHIPLER: ["OyuncuAdi"],      // gucu sadece bu oyuncu(lar) kullanabilir. Bos birakirsan herkes acabilir
    SAHIPLER_VARSAYILAN_ACIK: false,// false: guc kapali baslar, scripti calistirinca (tetikleyince) acilir
    NORMAL_SOHBET_MESAFESI: 30     // 30 blok ve yakini zaten normal duyulur, tekrar yazma (0 = hep yaz)
};

var TAG = "§5§l[S\u00fcper Duyma] §r";

var YONLER = ["kuzey", "kuzeydo\u011fu", "do\u011fu", "g\u00fcneydo\u011fu",
              "g\u00fcney", "g\u00fcneybat\u0131", "bat\u0131", "kuzeybat\u0131"];

// ============================================================================
// GIRIS
// ============================================================================
function main(c) {
    var p = oyuncuAl(c);
    if (!p) return;

    var msg = null;
    try { msg = c.getValue("message"); } catch (e0) {}

    if (msg) {
        // Chat modu: "duyma" yazarsa ac/kapa, baska her mesaj dinleyicilere iletilir
        if (normalize(String(msg)) === "duyma") {
            try { if (c.cancel) c.cancel(); } catch (e1) {}
            duymaAcKapa(p);
            return;
        }
        mesajiIlet(c, p, String(msg));
        return;
    }

    // Tus/ability ile tetiklendi: ac/kapa
    duymaAcKapa(p);
}

// ============================================================================
// AC / KAPA
// ============================================================================
function duymaAcKapa(p) {
    if (DUYMA.SAHIPLER.length > 0 && !sahipMi(p)) {
        p.send(TAG + "§cBu g\u00fcce sahip de\u011filsin.");
        return;
    }

    if (duymaAktifMi(p)) {
        depoYaz(p, "super_duyma", 2);
        p.send(TAG + "§cKapal\u0131.");
    } else {
        depoYaz(p, "super_duyma", 1);
        p.send(TAG + "§aA\u00e7\u0131k §7(" + DUYMA.MENZIL + " blok i\u00e7indeki konu\u015fmalar\u0131 duyars\u0131n)");
    }
}

// 1 = acik, 2 = kapali, 0 = hic dokunulmamis (varsayilana bak)
function duymaAktifMi(p) {
    var s = Number(depoOku(p, "super_duyma"));
    if (s === 1) return true;
    if (s === 2) return false;
    return DUYMA.SAHIPLER_VARSAYILAN_ACIK && sahipMi(p);
}

function sahipMi(p) {
    var ad = "";
    try { ad = p.getName(); } catch (e) {}
    for (var i = 0; i < DUYMA.SAHIPLER.length; i++) {
        if (DUYMA.SAHIPLER[i] === ad) return true;
    }
    return false;
}

// ============================================================================
// MESAJI, MENZILDEKI GUC SAHIPLERINE ILET
// ============================================================================
function mesajiIlet(c, konusan, mesaj) {
    var world = c.getWorld();
    var pos = null;
    try { pos = konusan.getPosition(); } catch (e0) {}
    if (!pos) return;

    var liste = null;
    try { liste = world.getEntities(pos.x, pos.y, pos.z, DUYMA.MENZIL + 1); } catch (e1) {}
    if (!liste) return;

    var konusanAd = "";
    try { konusanAd = konusan.getName(); } catch (e2) {}

    var n = listeBoyut(liste);
    for (var i = 0; i < n; i++) {
        var e = listeAl(liste, i);
        if (!e) continue;

        try { if (!e.isPlayer()) continue; } catch (e3) { continue; }
        if (ayniVarlik(e, konusan)) continue;
        if (!duymaAktifMi(e)) continue;

        var ep = null;
        try { ep = e.getPosition(); } catch (e4) {}
        if (!ep) continue;

        var dx = pos.x - ep.x, dy = pos.y - ep.y, dz = pos.z - ep.z;
        var mesafe = Math.sqrt(dx * dx + dy * dy + dz * dz);

        if (mesafe > DUYMA.MENZIL) continue;                                   // 248 blok siniri
        if (DUYMA.NORMAL_SOHBET_MESAFESI > 0 && mesafe <= DUYMA.NORMAL_SOHBET_MESAFESI) continue;

        try {
            e.send(TAG + "§7[§e" + konusanAd + "§7 | " + Math.round(mesafe) + " blok | " + yonAdi(dx, dz) + "] §f" + mesaj);
        } catch (e5) {}
    }
}

// Dinleyiciden bakinca konusanin yonu (dx, dz = konusan - dinleyici)
function yonAdi(dx, dz) {
    var ang = Math.atan2(dx, -dz) * 180 / Math.PI; // kuzeyden saat yonunde (-z kuzey, +x dogu)
    if (ang < 0) ang += 360;
    return YONLER[Math.round(ang / 45) % 8];
}

// ============================================================================
// YARDIMCILAR
// ============================================================================
function oyuncuAl(c) {
    var p = null;
    try { p = c.getSubject(); } catch (e) {}
    if (!p) return null;
    try { if (!p.isPlayer()) return null; } catch (e2) { return null; }
    return p;
}

function ayniVarlik(a, b) {
    try { if (a.isSame(b)) return true; } catch (e1) {}
    try { if (a.getUniqueId() === b.getUniqueId()) return true; } catch (e2) {}
    return false;
}

function listeBoyut(l) {
    try { if (typeof l.size === "function") return l.size(); } catch (e) {}
    return l.length || 0;
}

function listeAl(l, i) {
    try { if (typeof l.get === "function") return l.get(i); } catch (e) {}
    return l[i];
}

function normalize(s) {
    s = s.toLowerCase().replace(/\u0307/g, "");
    s = s.replace(/\u00e7/g, "c").replace(/\u011f/g, "g").replace(/\u0131/g, "i")
         .replace(/\u00f6/g, "o").replace(/\u015f/g, "s").replace(/\u00fc/g, "u");
    return s.trim();
}

// Hem oyuncunun kalici state'ine hem mappet'e yazar; okurken ikisine de bakar.
function depoYaz(p, key, val) {
    try { p.getStates().setNumber(key, val); } catch (e1) {}
    try { mappet.set(key + "_" + p.getName(), val); } catch (e2) {}
}

function depoOku(p, key) {
    var v = 0;
    try { v = p.getStates().getNumber(key); } catch (e1) {}
    if (v) return v;
    try {
        var m = mappet.get(key + "_" + p.getName());
        if (m !== null && m !== undefined) return m;
    } catch (e2) {}
    return 0;
}