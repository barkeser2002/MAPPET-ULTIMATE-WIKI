
var HISTORY_KEY  = "athena.tp.history";
var LASTPOS_KEY  = "athena.tp.lastpos";
var MAX_HISTORY  = 5;

function main(c) {
    var p  = c.getSubject();
    var ui = mappet.createUI(c, "tpHandler").background();
    var root = ui.getCurrent();

    root.rxy(0.5, 0.5).wh(300, 220).anchor(0.5, 0.5);

   
    ui.graphics().rect(0, 0, 300, 28, 0xCC0B1020)
        .rxy(0, 0).wh(300, 28).anchor(0, 0);
    ui.graphics().rect(0, 0, 300, 1, 0xFF22D3EE)
        .rxy(0, 0).wh(300, 1).anchor(0, 0).y(28);

   
    ui.graphics().rect(0, 0, 24, 24, 0xFF0F1D3A).rxy(0,0).wh(24,24).anchor(0,0).x(6).y(2);
    ui.graphics().rect(0, 0, 22, 22, 0xFF14233F).rxy(0,0).wh(22,22).anchor(0,0).x(7).y(3);
    ui.graphics().rect(0, 0, 2, 16, 0xFF7DD3FC).rxy(0,0).wh(2,16).anchor(0,0).x(17).y(6);
    ui.graphics().rect(0, 0, 6, 2,  0xFF38BDF8).rxy(0,0).wh(6,2).anchor(0,0).x(15).y(10);
    ui.graphics().rect(0, 0, 10, 2, 0xFF22D3EE).rxy(0,0).wh(10,2).anchor(0,0).x(13).y(14);
    ui.graphics().rect(0, 0, 14, 2, 0xFF0EA5E9).rxy(0,0).wh(14,2).anchor(0,0).x(11).y(18);

    ui.label("§b§lAthena Studios §f§lTP §7V2")
        .rxy(0, 0).wh(240, 24).anchor(0, 0).x(36).y(4)
        .labelAnchor(0, 0.5);


    ui.label("§7Işınlanmak istediğin oyuncunun adı:")
        .rxy(0.5, 0.18).wh(280, 14).anchor(0.5, 0)
        .labelAnchor(0.5, 0.5);

    ui.textbox("", 32).id("isim")
        .rxy(0.5, 0.27).wh(260, 22).anchor(0.5, 0)
        .tooltip("Tam oyuncu adını yaz", 1);

    ui.button("§a§lTP OL").id("tpbtn")
        .rxy(0.5, 0.42).wh(260, 22).anchor(0.5, 0)
        .tooltip("Yazdığın oyuncuya ışınlan", 1);

    ui.button("§e§l/BACK §7- Önceki Konum").id("backbtn")
        .rxy(0.5, 0.56).wh(260, 18).anchor(0.5, 0)
        .tooltip("Son ışınlanmadan önceki konumuna dön", 1);

    // ---- Geçmiş ----
    ui.label("§7Son ışınlanmalar §8(tıkla = doldur)")
        .rxy(0.5, 0.68).wh(260, 12).anchor(0.5, 0)
        .labelAnchor(0.5, 0.5);

    var states = p.getStates();
    var history = parseHistory(states.getString(HISTORY_KEY));

    if (history.length === 0) {
        ui.label("§8(henüz geçmiş yok)")
            .rxy(0.5, 0.76).wh(260, 12).anchor(0.5, 0)
            .labelAnchor(0.5, 0.5);
    } else {
        var startY = 0.74;
        for (var i = 0; i < history.length; i++) {
            ui.button("§b" + history[i]).id("hist_" + i)
                .rxy(0.5, startY + i * 0.05).wh(200, 14).anchor(0.5, 0);
        }
    }

    ui.button("§c§lKAPAT").id("close")
        .rxy(0.5, 0.94).wh(260, 16).anchor(0.5, 0);

    p.openUI(ui);
}

function parseHistory(raw) {
    if (!raw || raw.length === 0) return [];
    var parts = ("" + raw).split(",");
    var out = [];
    for (var i = 0; i < parts.length; i++) {
        var s = ("" + parts[i]).trim();
        if (s.length > 0) out.push(s);
    }
    return out;
}

function pushHistory(states, name) {
    var hist = parseHistory(states.getString(HISTORY_KEY));
    // dedupe
    var filtered = [name];
    for (var i = 0; i < hist.length; i++) {
        if (hist[i].toLowerCase() !== name.toLowerCase()) filtered.push(hist[i]);
        if (filtered.length >= MAX_HISTORY) break;
    }
    states.setString(HISTORY_KEY, filtered.join(","));
}

function findOnlinePlayer(c, name) {
    var server = c.getServer();
    var all = server.getAllPlayers();
    for (var i = 0; i < all.length; i++) {
        if (("" + all[i].getName()).toLowerCase() === name.toLowerCase()) {
            return all[i];
        }
    }
    return null;
}

function savePos(p) {
    var s = p.getStates();
    var pos = p.getPosition();
    s.setString(LASTPOS_KEY,
        pos.x.toFixed(3) + "," + pos.y.toFixed(3) + "," + pos.z.toFixed(3));
}

function tpHandler(c) {
    var p   = c.getSubject();
    var ctx = p.getUIContext();
    if (!ctx) return;

    var last = ctx.getLast();
    var data = ctx.getData();
    var states = p.getStates();

    if (last === "close") {
        p.closeUI();
        return;
    }

    // Geçmiş butonu
    if (last && last.indexOf("hist_") === 0) {
        var idx = parseInt(last.substring(5));
        var hist = parseHistory(states.getString(HISTORY_KEY));
        if (hist[idx]) {
            data.setString("isim", hist[idx]);
            p.send("§b[Athena] §f" + hist[idx] + " §7yazıldı, TP OL'a bas.");
        }
        return;
    }

    // /back
    if (last === "backbtn") {
        var raw = states.getString(LASTPOS_KEY);
        if (!raw || raw.length === 0) {
            p.send("§c[Athena] §fGeri dönülecek bir konum yok.");
            playSound(p, "minecraft:note.bass");
            return;
        }
        var parts = ("" + raw).split(",");
        var x = parseFloat(parts[0]), y = parseFloat(parts[1]), z = parseFloat(parts[2]);
        savePos(p); // şimdiki konumu da kaydet (toggle gibi)
        p.closeUI();
        c.executeCommand("/tp " + p.getName() + " " + x + " " + y + " " + z);
        p.send("§e[Athena] §fÖnceki konumuna ışınlandın.");
        playSound(p, "minecraft:mob.endermen.portal");
        return;
    }

    // TP
    if (last === "tpbtn") {
        var name = ("" + data.getString("isim")).trim();

        if (!name || name.length === 0) {
            p.send("§c[Athena] §fLütfen bir oyuncu adı gir.");
            playSound(p, "minecraft:note.bass");
            return;
        }
        if (name.toLowerCase() === ("" + p.getName()).toLowerCase()) {
            p.send("§c[Athena] §fKendine ışınlanamazsın.");
            playSound(p, "minecraft:note.bass");
            return;
        }

        var target = findOnlinePlayer(c, name);
        if (!target) {
            p.send("§c[Athena] §f§lOyuncu Bulunamadı veya Çevrimdışı §7(" + name + ")");
            playSound(p, "minecraft:mob.villager.no");
            return;
        }

        // Önceki konumu kaydet
        savePos(p);
        // Geçmişe ekle
        pushHistory(states, target.getName());

        p.closeUI();
        p.send("§b[Athena] §f" + target.getName() + " §7adlı oyuncuya ışınlanılıyor...");
        c.executeCommand("/tp " + p.getName() + " " + target.getName());
        playSound(p, "minecraft:mob.endermen.portal");
    }
}

function playSound(p, sound) {
    try {
        var pos = p.getPosition();
        p.getWorld().playSound(sound, pos.x, pos.y, pos.z, 1.0, 1.0);
    } catch (e) {}
}