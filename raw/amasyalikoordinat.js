// =====================================================================
//  EXPOSING  -  Koordinat Bul
//
//  Mappet panelinde script adı:  koordinat_bul   (sonuna .js yazma)
//
//  * Scripti çalıştır -> GUI açılır.
//  * Listede sunucudaki tüm çevrimiçi oyuncular görünür (mesafe/boyut fark etmez).
//  * Oyuncuyu seç -> [Koordinatını Öğren] -> koordinat SADECE scripti
//    kullanan kişinin sohbetine düşer (X, Y, Z, boyut, mesafe, yön).
//  * Arama kutusu ile isme göre filtrele, sayfalar arasında gez.
//
//  GÜVENLİK
//   - ALLOWED_PLAYERS: boşsa herkes kullanır, doluysa sadece bu oyuncular.
//   - EXEMPT_PLAYERS : Listede hiç görünmeyen / koordinatı öğrenilemeyen oyuncular.
//   - Bekleme süresi (COOLDOWN_MS) ve sunucu loguna kayıt (kim kimi sorguladı).
//   - Yetki her tıklamada tekrar kontrol edilir.
// =====================================================================

var CFG = {
    ALLOWED_PLAYERS: [],       // Boş = herkes. Örn: ["Admin1", "Admin2"]
    EXEMPT_PLAYERS: [],        // Asla gösterilmeyecek / sorgulanamayacak oyuncular
    SHOW_SELF: false,          // Kendini de listede göster
    COOLDOWN_MS: 3000,         // İki sorgu arası bekleme (ms), 0 = kapalı
    NOTIFY_TARGET: false,      // true: hedefe "biri konumunu öğrendi" mesajı gider
    ROWS: 5,                   // Sayfa başına oyuncu sayısı (en fazla 5 önerilir)
    SOUND: true,               // Başarılı sorguda sadece kullanana ses çal
    LOG: true                  // Sunucu loguna yaz
};

var K_SEL = "kb_sel";          // Seçili oyuncu
var K_FILTER = "kb_filter";    // Arama metni
var K_PAGE = "kb_page";        // Sayfa
var K_R1 = "kb_r1";            // Son sonuç satırı 1
var K_R2 = "kb_r2";            // Son sonuç satırı 2
var K_CD = "kb_cd";            // Bekleme bitiş zamanı

var PANEL_W = 300;
var PANEL_H = 290;

var C_ACC = 0xFFFF5252 | 0;
var C_PANEL = 0xF20D0E13 | 0;
var C_HEAD_A = 0xFF4A1010 | 0;
var C_HEAD_B = 0xFF140A0A | 0;
var C_LINE = 0xAAFF5252 | 0;

// ---------------------------------------------------------------------
//  GİRİŞ
// ---------------------------------------------------------------------
function main(c) {
    try {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) {
            return;
        }

        if (!isAllowed(p)) {
            p.send("§c§l[EXPOSING] §fBu gücü kullanma yetkin yok.");
            return;
        }

        openMenu(c);
    } catch (err) {
        report(c, "main", err);
    }
}

// ---------------------------------------------------------------------
//  YARDIMCILAR
// ---------------------------------------------------------------------
function simdi() {
    return new Date().getTime();
}

function str(st, key) {
    var s = String(st.getString(key));
    return (s === "null" || s === "undefined") ? "" : s;
}

function num(st, key, def) {
    return st.has(key) ? Number(st.getNumber(key)) : def;
}

function listHas(list, name, emptyMeansYes) {
    if (list.length === 0) {
        return emptyMeansYes;
    }

    var n = String(name).toLowerCase();

    for (var i = 0; i < list.length; i++) {
        if (String(list[i]).toLowerCase() === n) {
            return true;
        }
    }
    return false;
}

function isAllowed(p) {
    return listHas(CFG.ALLOWED_PLAYERS, p.getName(), true);
}

function isExempt(name) {
    return listHas(CFG.EXEMPT_PLAYERS, name, false);
}

function dimName(d) {
    d = Number(d);

    if (d === 0) {
        return "Ana Dünya";
    }
    if (d === -1) {
        return "Nether";
    }
    if (d === 1) {
        return "End";
    }
    return "Boyut " + d;
}

function compass(dx, dz) {
    var ang = Math.atan2(dx, -dz) * 180 / Math.PI;

    if (ang < 0) {
        ang += 360;
    }

    var names = ["Kuzey", "Kuzeydoğu", "Doğu", "Güneydoğu", "Güney", "Güneybatı", "Batı", "Kuzeybatı"];
    return names[Math.round(ang / 45) % 8];
}

// Sorgulanabilir oyuncular (alfabetik, filtreli)
function visiblePlayers(c, me, filter) {
    var all = c.getServer().getAllPlayers();
    var out = [];
    var f = String(filter).toLowerCase();

    for (var i = 0; i < all.size(); i++) {
        var o = all.get(i);

        if (o === null || o === undefined) {
            continue;
        }

        var n = String(o.getName());

        if (isExempt(n)) {
            continue;
        }
        if (!CFG.SHOW_SELF && n === String(me.getName())) {
            continue;
        }
        if (f !== "" && n.toLowerCase().indexOf(f) < 0) {
            continue;
        }
        out.push(o);
    }

    out.sort(function (a, b) {
        var x = String(a.getName()).toLowerCase();
        var y = String(b.getName()).toLowerCase();
        return x < y ? -1 : (x > y ? 1 : 0);
    });

    return out;
}

// ---------------------------------------------------------------------
//  GUI ÇİZİM YARDIMCILARI
// ---------------------------------------------------------------------
function place(comp, x, y, w, h) {
    comp.rx(0.5, x).ry(0.5, y).wh(w, h).anchor(0.5);
    return comp;
}

function lbl(ui, text, x, y, w, h, color) {
    var l = ui.label(text);

    place(l, x, y, w, h);
    l.labelAnchor(0.5);

    if (color !== undefined) {
        l.color(color);
    }
    return l;
}

function btn(ui, text, id, x, y, w, h, bg, tip) {
    var b = ui.button(text);

    b.id(id);
    place(b, x, y, w, h);

    if (bg !== undefined) {
        b.background(bg);
    }
    if (tip) {
        b.tooltip(tip);
    }
    return b;
}

// Piksel çizim (nişan simgesi)
function pixelArt(g, rows, color, ox, oy, s) {
    for (var r = 0; r < rows.length; r++) {
        var row = rows[r];
        var x = 0;

        while (x < row.length) {
            if (row.charAt(x) !== "X") {
                x++;
                continue;
            }

            var x2 = x;

            while (x2 < row.length && row.charAt(x2) === "X") {
                x2++;
            }

            g.rect(ox + x * s, oy + r * s, (x2 - x) * s, s, color);
            x = x2;
        }
    }
}

var CROSSHAIR = [
    "....XXX....",
    "..XX.X.XX..",
    ".X...X...X.",
    ".X...X...X.",
    "XX...X...XX",
    "XXXXX.XXXXX",
    "XX...X...XX",
    ".X...X...X.",
    ".X...X...X.",
    "..XX.X.XX..",
    "....XXX...."
];

// ---------------------------------------------------------------------
//  GUI
// ---------------------------------------------------------------------
function openMenu(c) {
    var p = c.getSubject();
    var st = p.getStates();
    var filter = str(st, K_FILTER);
    var list = visiblePlayers(c, p, filter);
    var rows = Math.max(1, Math.min(5, CFG.ROWS));
    var pages = Math.max(1, Math.ceil(list.length / rows));
    var page = Math.max(0, Math.min(pages - 1, num(st, K_PAGE, 0)));
    var sel = str(st, K_SEL);

    st.setNumber(K_PAGE, page);

    // Seçili kişi artık listede/çevrimiçi değilse seçimi temizle
    if (sel !== "" && !c.getServer().isOnline(sel)) {
        sel = "";
        st.setString(K_SEL, "");
    }

    var ui = mappet.createUI(c, "handleMenu").background();

    // --- Panel ---
    var g = ui.graphics();
    place(g, 0, 0, PANEL_W, PANEL_H);
    g.rect(0, 0, PANEL_W, PANEL_H, C_LINE);
    g.rect(2, 2, PANEL_W - 4, PANEL_H - 4, C_PANEL);
    g.gradient(2, 2, PANEL_W - 4, 44, C_HEAD_A, C_HEAD_B);
    g.rect(16, 66, PANEL_W - 32, 1, C_LINE);
    pixelArt(g, CROSSHAIR, C_ACC, 18, 13, 2);
    pixelArt(g, CROSSHAIR, C_ACC, PANEL_W - 18 - 22, 13, 2);

    // --- Başlık ---
    lbl(ui, "§c§lEXPOSING", 0, -128, 200, 20);
    lbl(ui, "§7Koordinat Bul - mesafe fark etmez", 0, -112, 220, 12, 0xB9A9A9);

    // --- Arama ---
    var tb = ui.textbox(filter, 16);
    tb.id("txtFilter");
    place(tb, -30, -88, 190, 18);
    tb.tooltip("Oyuncu adına göre ara", 0);

    btn(ui, "Ara", "btnSearch", 97, -88, 56, 18, 0x6B1F1F, "Aramayı uygula (boş bırakırsan filtre kalkar)");

    var totalOnline = c.getServer().getAllPlayers().size();
    var head = filter === "" ? "§7Çevrimiçi oyuncular §8(" + list.length + ")" : "§7Sonuçlar §8(" + list.length + "/" + totalOnline + ")";
    lbl(ui, head, 0, -70, 260, 10);

    // --- Oyuncu satırları ---
    if (list.length === 0) {
        lbl(ui, filter === "" ? "§8Listelenecek başka oyuncu yok" : "§8Aramana uyan oyuncu yok", 0, -30, 260, 12);
    } else {
        var start = page * rows;

        for (var i = 0; i < rows && start + i < list.length; i++) {
            var o = list[start + i];
            var n = String(o.getName());
            var isSel = (n === sel);
            var text = (isSel ? "§e§l> " : "§f") + n + "  §8" + dimName(o.getDimension());

            btn(ui, text, "pl_" + n, 0, -52 + i * 18, 250, 16, isSel ? 0x7A1F1F : 0x23232B, "Seç");
        }
    }

    // --- Sayfalama ---
    var prev = btn(ui, "§f◄", "pgPrev", -110, 40, 30, 16, 0x23232B, "Önceki sayfa");
    prev.enabled(page > 0);

    lbl(ui, "§7Sayfa §f" + (page + 1) + "§7/§f" + pages, 0, 40, 120, 12);

    var next = btn(ui, "§f►", "pgNext", 110, 40, 30, 16, 0x23232B, "Sonraki sayfa");
    next.enabled(page < pages - 1);

    // --- Seçili + ana buton ---
    lbl(ui, sel === "" ? "§8Seçili oyuncu: yok" : "§7Seçili: §c§l" + sel, 0, 58, 260, 12);

    var go = btn(ui, "§c§lKoordinatını Öğren", "btnLocate", 0, 80, 250, 24, 0x8C2A2A, "Seçili oyuncunun koordinatını sohbetine yazar (sadece sen görürsün)");
    go.enabled(sel !== "");

    // --- Son sonuç ---
    var r1 = str(st, K_R1);
    var r2 = str(st, K_R2);

    lbl(ui, r1 === "" ? "§8Henüz sorgu yapılmadı" : r1, 0, 102, 280, 12);
    lbl(ui, r2, 0, 115, 280, 12);

    // --- Alt butonlar ---
    btn(ui, "§7Yenile", "btnRefresh", -62, 132, 120, 16, 0x23232B, "Oyuncu listesini güncelle");
    btn(ui, "§7Kapat", "btnClose", 62, 132, 120, 16, 0x23232B);

    p.openUI(ui, true);
}

function handleMenu(c) {
    try {
        handleMenuInner(c);
    } catch (err) {
        report(c, "menu", err);
    }
}

function handleMenuInner(c) {
    var p = c.getSubject();

    if (p === null || p === undefined || !p.isPlayer()) {
        return;
    }

    var ctx = p.getUIContext();

    if (ctx === null || ctx === undefined || ctx.isClosed()) {
        return;
    }

    if (!isAllowed(p)) {
        p.closeUI();
        return;
    }

    var st = p.getStates();
    var data = ctx.getData();
    var last = String(ctx.getLast());

    // Arama kutusunda yazarken arayüzü yeniden çizme
    if (last === "txtFilter") {
        return;
    }

    if (last === "btnClose") {
        p.closeUI();
        return;
    }

    if (last === "btnRefresh") {
        openMenu(c);
        return;
    }

    if (last === "btnSearch") {
        var f = data.has("txtFilter") ? String(data.getString("txtFilter")).trim() : "";

        st.setString(K_FILTER, f);
        st.setNumber(K_PAGE, 0);
        openMenu(c);
        return;
    }

    if (last === "pgPrev" || last === "pgNext") {
        var cur = num(st, K_PAGE, 0);

        st.setNumber(K_PAGE, Math.max(0, cur + (last === "pgNext" ? 1 : -1)));
        openMenu(c);
        return;
    }

    if (last.indexOf("pl_") === 0) {
        var name = last.substring(3);

        if (/^[A-Za-z0-9_]{1,16}$/.test(name) && c.getServer().isOnline(name) && !isExempt(name)) {
            st.setString(K_SEL, name);
            st.setString(K_R1, "");
            st.setString(K_R2, "");
        }
        openMenu(c);
        return;
    }

    if (last === "btnLocate") {
        locate(c, p, st);
        openMenu(c);
    }
}

// ---------------------------------------------------------------------
//  KOORDİNAT ÖĞREN
// ---------------------------------------------------------------------
function setResult(st, a, b) {
    st.setString(K_R1, a);
    st.setString(K_R2, b === undefined ? "" : b);
}

function locate(c, p, st) {
    var name = str(st, K_SEL);

    if (name === "") {
        setResult(st, "§cÖnce listeden bir oyuncu seç.");
        return;
    }

    var now = simdi();
    var cd = num(st, K_CD, 0);

    if (CFG.COOLDOWN_MS > 0 && now < cd) {
        setResult(st, "§eBiraz bekle: " + Math.ceil((cd - now) / 1000) + " sn");
        return;
    }

    if (isExempt(name)) {
        setResult(st, "§cBu oyuncu sorgulanamaz.");
        st.setString(K_SEL, "");
        return;
    }

    var server = c.getServer();

    if (!server.isOnline(name)) {
        setResult(st, "§c" + name + " çevrimdışı.");
        st.setString(K_SEL, "");
        return;
    }

    var t = server.getPlayer(name);

    if (t === null || t === undefined) {
        setResult(st, "§c" + name + " bulunamadı.");
        st.setString(K_SEL, "");
        return;
    }

    var tp = t.getPosition();
    var mp = p.getPosition();
    var x = Math.floor(tp.x);
    var y = Math.floor(tp.y);
    var z = Math.floor(tp.z);
    var tDim = Number(t.getDimension());
    var mDim = Number(p.getDimension());
    var dimText = dimName(tDim);
    var distText;

    if (tDim === mDim) {
        var dx = tp.x - mp.x;
        var dy = tp.y - mp.y;
        var dz = tp.z - mp.z;
        var dist = Math.round(Math.sqrt(dx * dx + dy * dy + dz * dz));

        distText = "§a" + dist + " blok §7(" + compass(dx, dz) + ")";
    } else {
        distText = "§eFarklı boyutta";
    }

    // Sadece scripti kullanana gider (IScriptPlayer.send)
    p.send("§8§m                                        ");
    p.send("§c§l[EXPOSING] §f" + name);
    p.send(" §7Konum: §bX §f" + x + " §bY §f" + y + " §bZ §f" + z);
    p.send(" §7Boyut: §d" + dimText + " §8| §7Mesafe: " + distText);
    p.send("§8§m                                        ");

    setResult(st, "§bX §f" + x + " §bY §f" + y + " §bZ §f" + z, "§d" + dimText + " §8| " + distText);
    st.setNumber(K_CD, now + CFG.COOLDOWN_MS);

    if (CFG.SOUND) {
        try {
            p.playSound("minecraft:entity.experience_orb.pickup", mp.x, mp.y, mp.z, 1.0, 1.2);
        } catch (ex) {
        }
    }

    try {
        p.sendActionBar("§c» §f" + name + " §7konumu sohbete yazıldı");
    } catch (ex2) {
    }

    if (CFG.NOTIFY_TARGET) {
        try {
            t.send("§8[§c!§8] §7Biri konumunu öğrendi.");
        } catch (ex3) {
        }
    }

    log(p.getName() + " -> " + name + " (" + x + ", " + y + ", " + z + ", " + dimText + ")");
}

// ---------------------------------------------------------------------
//  LOG / HATA
// ---------------------------------------------------------------------
function log(text) {
    if (!CFG.LOG) {
        return;
    }

    try {
        mappet.getLogger().info("[KoordinatBul] " + text);
    } catch (ex) {
    }
}

function report(c, where, err) {
    try {
        mappet.getLogger().warning("[KoordinatBul] HATA @" + where + ": " + err);
    } catch (e1) {
    }

    try {
        var line = (err && err.lineNumber !== undefined) ? " (satır " + err.lineNumber + ")" : "";

        c.getSubject().send("§c[Koordinat Bul hatası @" + where + "] §f" + String(err && err.message ? err.message : err) + line);
    } catch (e2) {
    }
}