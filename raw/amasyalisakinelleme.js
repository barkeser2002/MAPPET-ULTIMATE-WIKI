// =====================================================================
//  SARI GÖZLER  v2  -  Baktığın canlıyı tamamen felç et
//
//  KURULUM
//   1) Mappet panelinde script adı:  sari_gozler   (sonuna .js yazma)
//   2) Scripti çalıştır (komut / item / tuş) -> GUI açılır.
//   3) (Önerilir) Aşağıdaki fonksiyonları tetikleyicilere bağla:
//        yeBoot    -> "Oyuncu girişi" ve "Sunucu başlangıcı" tetikleyicisi
//                     (sunucu yeniden başlayınca döngüyü geri getirir,
//                      sahipsiz kalan donukları çözer)
//        onAction  -> Güçlerin çalıştığı tetikleyiciler (item kullanma, tuş,
//                     blok kırma/koyma, etkileşim...). Donuk oyuncunun olayını iptal eder.
//        onAttack  -> Hasar / saldırı tetikleyicisi. Saldıran donuksa iptal eder.
//        yeReset   -> Acil durum: herkesi çözer, tüm güçleri kapatır
//                     (c.getServer().executeScript("sari_gozler", "yeReset"))
//
//  NASIL ÇALIŞIR
//   * Güç AKTİF iken baktığın her canlı (oyuncu, NPC, mob) dondurulur:
//       - Konum + kamera kilitlenir, yürüme/uçma hızı 0, zıplayamaz, biniti iner
//       - Hasar veremez (Zayıflık), blok kıramaz (Yorgunluk + Macera modu)
//       - Mob/NPC'lerin yapay zekası kapatılır
//       - Açık GUI'si sürekli kapatılır
//       - "yelloweyes_frozen = 1" state'i yazılır (kendi güç scriptlerin
//         bunu kontrol ederek gücü tamamen kilitleyebilir):
//            if (c.getSubject().getStates().getNumber("yelloweyes_frozen") === 1) { return; }
//   * Güç KAPATILINCA dondurulan herkes eski haline döner.
//   * Sahibi çıkış yapınca / ölünce / güç kapanınca hedefler otomatik çözülür.
// =====================================================================

var CFG = {
    RANGE: 40,                 // Varsayılan bakış menzili (en fazla 50)
    AIM_ASSIST: true,          // Bakış çizgisine yakın canlıyı da yakala
    AIM_RADIUS: 0.9,           // Nişan yardımı yarıçapı (blok)
    MAX_TARGETS: 30,           // Aynı anda en fazla hedef
    TICK_INTERVAL: 1,          // Döngü sıklığı (tick)
    ENFORCE_MS: 250,           // Kilit/efekt tazeleme aralığı (ms)

    AFFECT_PLAYERS: true,
    AFFECT_NPCS: true,         // Mappet NPC'leri
    AFFECT_MOBS: true,         // Vanilla / mod mobları
    OWNERS_IMMUNE: true,       // Gücü açık oyuncular birbirini donduramaz
    EXEMPT_PLAYERS: [],        // Asla dondurulmayacaklar, örn: ["Admin1"]
    ALLOWED_PLAYERS: [],       // Boş = herkes kullanabilir; doluysa sadece bunlar

    LOCK_LOOK: true,           // Hedefin kamerasını kilitle
    LOCK_GAMEMODE: true,       // Oyuncuyu Macera moduna al, bırakınca geri ver
    CLOSE_UI: true,            // Donuk oyuncunun açık GUI'sini kapat

    EFFECTS: true,             // Genel efekt anahtarı (kapalıysa hiç efekt yok)
    LOG: true
};

var K_ON = "yelloweyes_on";
var K_FROZEN = "yelloweyes_frozen";
var K_BY = "yelloweyes_by";
var K_TAB = "ye_tab";
var K_MSG = "ye_msg";
var K_GM = "ye_gm";
var HB_KEY = "ye_heartbeat";
var LOOP_KEY = "ye_loop_id";

// Renkler (ARGB int)
var C_GOLD = 0xFFFFD43B | 0;
var C_PANEL = 0xF20D0E13 | 0;
var C_HEAD_A = 0xFF4A3900 | 0;
var C_HEAD_B = 0xFF14110A | 0;
var C_LINE = 0xAAFFD43B | 0;

var PANEL_W = 300;
var PANEL_H = 284;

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
            p.send("§e§l[SARI GÖZLER] §fBu gücü kullanma yetkin yok.");
            return;
        }

        ensureLoop(c);
        openMenu(c);
    } catch (err) {
        report(c, "main", err);
    }
}

// Giriş / sunucu başlangıcı tetikleyicisi için
function yeBoot(c) {
    try {
        ensureLoop(c);
    } catch (err) {
        report(c, "boot", err);
    }
}

// ---------------------------------------------------------------------
//  GUI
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

// Piksel göz çizimi (graphics bileşeni için)
function eyeArt(g, ox, oy, s) {
    var rows = [
        "....BBBBB....",
        "..BBWWWWWBB..",
        ".BWWWYYYWWWB.",
        "BWWWYYKYYWWWB",
        ".BWWWYYYWWWB.",
        "..BBWWWWWBB..",
        "....BBBBB...."
    ];
    var pal = { B: 0xFF7A5A00 | 0, W: 0xFFFFF1A8 | 0, Y: 0xFFFFC400 | 0, K: 0xFF000000 | 0 };

    for (var r = 0; r < rows.length; r++) {
        var row = rows[r];
        var x = 0;

        while (x < row.length) {
            var ch = row.charAt(x);

            if (ch === ".") {
                x++;
                continue;
            }

            var x2 = x;

            while (x2 < row.length && row.charAt(x2) === ch) {
                x2++;
            }

            g.rect(ox + x * s, oy + r * s, (x2 - x) * s, s, pal[ch]);
            x = x2;
        }
    }
}

function openMenu(c) {
    var p = c.getSubject();
    var st = p.getStates();
    var on = isOn(p);
    var tab = String(st.getString(K_TAB));

    if (tab !== "set") {
        tab = "main";
    }

    var ui = mappet.createUI(c, "handleMenu").background();

    // --- Panel çizimi ---
    var g = ui.graphics();
    place(g, 0, 0, PANEL_W, PANEL_H);
    g.rect(0, 0, PANEL_W, PANEL_H, C_LINE);
    g.rect(2, 2, PANEL_W - 4, PANEL_H - 4, C_PANEL);
    g.gradient(2, 2, PANEL_W - 4, 44, C_HEAD_A, C_HEAD_B);
    g.rect(16, 74, PANEL_W - 32, 1, C_LINE);
    eyeArt(g, 20, 16, 2);
    eyeArt(g, PANEL_W - 20 - 26, 16, 2);

    // --- Başlık ---
    lbl(ui, "§e§lSARI GÖZLER", 0, -122, 200, 20);
    lbl(ui, "§7Baktığın her canlıyı felç et", 0, -106, 200, 12, 0x9FB4C7);

    // --- Sekmeler ---
    btn(ui, tab === "main" ? "§e§l» GÜÇ «" : "§7GÜÇ", "tabMain", -68, -82, 130, 18, tab === "main" ? 0x6B5200 : 0x23232B);
    btn(ui, tab === "set" ? "§e§l» AYARLAR «" : "§7AYARLAR", "tabSet", 68, -82, 130, 18, tab === "set" ? 0x6B5200 : 0x23232B);

    if (tab === "main") {
        buildMainTab(c, ui, p, on);
    } else {
        buildSettingsTab(ui, p);
    }

    // --- Durum mesajı + kapat ---
    var msg = String(st.getString(K_MSG));

    if (msg === "null" || msg === "undefined") {
        msg = "";
    }
    st.setString(K_MSG, "");

    var lm = lbl(ui, msg, 0, 114, 280, 12);
    lm.id("lblMsg");

    btn(ui, "§7Kapat", "btnClose", 0, 130, 110, 16, 0x23232B);

    p.openUI(ui, true);
}

function buildMainTab(c, ui, p, on) {
    var ls = lbl(ui, stateText(on), 0, -52, 280, 16, on ? 0xFFD43B : 0xFF6B6B);
    ls.id("lblState");

    lbl(ui, "§8Hareket, güç ve her işlev kilitlenir", 0, -36, 280, 12);

    var bOn = btn(ui, "§e§lGücü Aktif Et", "btnOn", 0, -12, 240, 26, 0x8C6B00, "Bakışınla canlıları dondurmaya başla");
    bOn.enabled(!on);

    var bOff = btn(ui, "§c§lGücü Kapat", "btnOff", 0, 20, 240, 26, 0x7A2222, "Gücü kapat, herkes normale dönsün");
    bOff.enabled(on);

    var bRel = btn(ui, "§bHepsini Serbest Bırak", "btnRelease", 0, 50, 240, 20, 0x1F4F6B, "Gücü açık tutarak dondurulanları çöz");
    bRel.enabled(on);

    lbl(ui, countText(c, p), 0, 72, 280, 12, 0x9FB4C7);
    lbl(ui, targetsText(c, p), 0, 86, 280, 12);
    lbl(ui, diagText(), 0, 100, 280, 12);
}

function buildSettingsTab(ui, p) {
    var S = ownerSettings(p);

    lbl(ui, "§7Bakış menzili (blok)", 0, -52, 280, 12, 0x9FB4C7);

    var tp = ui.trackpad(S.range);
    tp.id("tpRange");
    place(tp, 0, -34, 240, 20);
    tp.limit(5, 50, true);
    tp.tooltip("Ne kadar uzağa bakınca etki etsin");

    var t1 = ui.toggle("Nişan yardımı (yakın canlıyı yakala)", S.assist === 1);
    t1.id("tgAssist");
    place(t1, 0, -6, 240, 18);

    var t2 = ui.toggle("Sarı bakış ışını", S.beam === 1);
    t2.id("tgBeam");
    place(t2, 0, 16, 240, 18);

    var t3 = ui.toggle("Ses ve parçacık efektleri", S.fx === 1);
    t3.id("tgFx");
    place(t3, 0, 38, 240, 18);

    var t4 = ui.toggle("Gözlerde sarı parıltı", S.eyes === 1);
    t4.id("tgEyes");
    place(t4, 0, 60, 240, 18);

    lbl(ui, "§8Ayarlar sadece senin gücünü etkiler", 0, 90, 280, 12);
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

    var last = String(ctx.getLast());
    var st = p.getStates();

    if (last === "tabMain" || last === "tabSet") {
        st.setString(K_TAB, last === "tabSet" ? "set" : "main");
        openMenu(c);
        return;
    }

    if (last === "btnClose") {
        p.closeUI();
        return;
    }

    if (last === "btnOn") {
        if (!isAllowed(p)) {
            st.setString(K_MSG, "§cYetkin yok.");
        } else {
            enableEyes(c, p);
            st.setString(K_MSG, "§eSarı gözler açıldı!");
        }
        openMenu(c);
        return;
    }

    if (last === "btnOff") {
        disableEyes(c, p, true);
        st.setString(K_MSG, "§aGüç kapatıldı, herkes serbest.");
        openMenu(c);
        return;
    }

    if (last === "btnRelease") {
        releaseAll(c, p.getName(), true);
        st.setString(K_MSG, "§aDondurulanlar serbest bırakıldı.");
        openMenu(c);
        return;
    }

    // Ayarlar: trackpad (arayüzü yeniden çizme, sürüklemeyi bozmasın)
    if (last === "tpRange") {
        var v = Number(ctx.getData().getDouble("tpRange"));

        if (isNaN(v)) {
            return;
        }

        v = Math.max(5, Math.min(50, Math.round(v)));
        st.setNumber("ye_s_range", v);
        return;
    }

    // Ayarlar: anahtarlar
    var map = { tgAssist: "ye_s_assist", tgBeam: "ye_s_beam", tgFx: "ye_s_fx", tgEyes: "ye_s_eyes" };

    if (map[last] !== undefined) {
        var key = map[last];
        var cur = st.has(key) ? Number(st.getNumber(key)) : 1;

        st.setNumber(key, cur === 1 ? 0 : 1);
        openMenu(c);
    }
}

function stateText(on) {
    return on ? "§e§l● GÜÇ: AKTİF" : "§c§l● GÜÇ: KAPALI";
}

function countText(c, p) {
    return "§7Dondurulan: §e" + getTargets(c, p.getName()).length;
}

function targetsText(c, p) {
    var ids = getTargets(c, p.getName());
    var names = [];

    for (var i = 0; i < ids.length && names.length < 4; i++) {
        try {
            if (c.getServer().entityExists(ids[i])) {
                names.push(String(c.getServer().getEntity(ids[i]).getName()));
            }
        } catch (ex) {
        }
    }

    if (names.length === 0) {
        return "§8(kimse dondurulmadı)";
    }

    var more = ids.length - names.length;
    return "§f" + names.join("§7, §f") + (more > 0 ? " §7+" + more : "");
}

function diagText() {
    var hb = Number(mappet.get(HB_KEY));
    var alive = !isNaN(hb) && (new Date().getTime() - hb) < 2500;

    return "§8Döngü: " + (alive ? "§açalışıyor" : "§cdurdu");
}

// ---------------------------------------------------------------------
//  AÇ / KAPAT
// ---------------------------------------------------------------------
function enableEyes(c, p) {
    p.getStates().setNumber(K_ON, 1);
    ensureLoop(c);

    if (CFG.EFFECTS) {
        var pos = p.getPosition();
        var w = p.getWorld();

        sound(w, "minecraft:block.beacon.activate", pos.x, pos.y, pos.z, 1, 1.6);
        dust(w, pos.x, pos.y + p.getEyeHeight(), pos.z);

        try {
            p.sendTitleDurations(5, 25, 10);
            p.sendTitle("§e§lSARI GÖZLER");
            p.sendSubtitle("§6§lAKTİF");
        } catch (ex) {
        }
    }

    logAction("ON", p.getName());
}

function disableEyes(c, p, announce) {
    p.getStates().setNumber(K_ON, 0);
    releaseAll(c, p.getName(), true);

    if (CFG.EFFECTS && announce) {
        var pos = p.getPosition();

        sound(p.getWorld(), "minecraft:block.beacon.deactivate", pos.x, pos.y, pos.z, 1, 1.2);

        try {
            p.sendTitleDurations(5, 25, 10);
            p.sendTitle("§e§lSARI GÖZLER");
            p.sendSubtitle("§c§lKAPALI");
        } catch (ex) {
        }
    }

    logAction("OFF", p.getName());
}

// Acil durum: herkesi çöz, tüm güçleri kapat
function yeReset(c) {
    try {
        var players = c.getServer().getAllPlayers();
        var owners = getOwners(c);

        for (var i = 0; i < owners.length; i++) {
            releaseAll(c, owners[i], false);
        }
        setOwners(c, []);

        for (var j = 0; j < players.size(); j++) {
            var pl = players.get(j);

            pl.getStates().setNumber(K_ON, 0);

            if (isFrozenFlag(pl)) {
                releaseEntity(c, pl, true);
            }
        }
    } catch (err) {
        report(c, "reset", err);
    }
}

// ---------------------------------------------------------------------
//  KAYIT (kim kimi dondurdu) - sunucu state'inde
// ---------------------------------------------------------------------
function ownerKey(owner) {
    return "ye_t_" + String(owner).replace(/[^A-Za-z0-9_]/g, "_");
}

function splitList(text) {
    var raw = String(text);

    if (raw === "" || raw === "null" || raw === "undefined") {
        return [];
    }

    var parts = raw.split(",");
    var out = [];

    for (var i = 0; i < parts.length; i++) {
        if (parts[i]) {
            out.push(parts[i]);
        }
    }
    return out;
}

function getTargets(c, owner) {
    var gst = c.getServer().getStates();
    var key = ownerKey(owner);

    return gst.has(key) ? splitList(gst.getString(key)) : [];
}

function setTargets(c, owner, list) {
    c.getServer().getStates().setString(ownerKey(owner), list.join(","));
}

function getOwners(c) {
    var gst = c.getServer().getStates();
    return gst.has("ye_owners") ? splitList(gst.getString("ye_owners")) : [];
}

function setOwners(c, list) {
    c.getServer().getStates().setString("ye_owners", list.join(","));
}

// ---------------------------------------------------------------------
//  ANA DÖNGÜ
// ---------------------------------------------------------------------
function ensureLoop(c) {
    var now = new Date().getTime();
    var hb = Number(mappet.get(HB_KEY));

    if (!isNaN(hb) && hb > 0 && now - hb < 3000) {
        return; // zaten çalışıyor
    }

    var id = Number(mappet.get(LOOP_KEY));

    if (isNaN(id)) {
        id = 0;
    }
    id++;

    mappet.set(LOOP_KEY, String(id));
    mappet.set(HB_KEY, String(now));
    c.setValue("yeid", id);
    c.scheduleScript("yeLoop", CFG.TICK_INTERVAL);
}

function yeLoop(c) {
    // Eski/çift döngüyü bitir
    if (Number(c.getValue("yeid")) !== Number(mappet.get(LOOP_KEY))) {
        return;
    }

    var next = 20;

    try {
        var now = new Date().getTime();
        mappet.set(HB_KEY, String(now));

        var server = c.getServer();
        var players = server.getAllPlayers();
        var owners = getOwners(c);
        var active = {};
        var anyActive = false;

        for (var i = 0; i < players.size(); i++) {
            var pl = players.get(i);

            if (pl !== null && pl !== undefined && isOn(pl)) {
                active[pl.getName()] = pl;

                if (owners.indexOf(pl.getName()) < 0) {
                    owners.push(pl.getName());
                }
            }
        }

        var keep = [];

        for (var j = 0; j < owners.length; j++) {
            var name = owners[j];

            if (active[name] !== undefined && active[name].getHp() > 0) {
                keep.push(name);
                anyActive = true;

                try {
                    processOwner(c, active[name], now);
                } catch (perr) {
                    debugError(perr);
                }
            } else {
                // Sahibi çıktı / öldü / gücü kapattı -> hedefleri çöz
                releaseAll(c, name, false);
            }
        }

        setOwners(c, keep);

        if (due("ye_tm_heal", 1000, now)) {
            selfHeal(c, players, keep);
        }

        next = anyActive ? CFG.TICK_INTERVAL : 20;
    } catch (err) {
        debugError(err);
        next = 20;
    }

    try {
        c.scheduleScript("yeLoop", next);
    } catch (e2) {
    }
}

function processOwner(c, p, now) {
    var name = p.getName();
    var server = c.getServer();
    var S = ownerSettings(p);
    var targets = getTargets(c, name);
    var changed = false;
    var fx = CFG.EFFECTS && S.fx === 1;

    // 1) Yeni hedef
    if (targets.length < CFG.MAX_TARGETS) {
        var t = findGazeTarget(p, S, now);

        if (t !== null) {
            var uid = String(t.getUniqueId());

            if (targets.indexOf(uid) < 0) {
                freezeEntity(c, p, t, fx);
                targets.push(uid);
                changed = true;
            }
        }
    }

    // 2) Gözlerde parıltı
    if (fx && S.eyes === 1 && due("ye_tm_eye_" + name, 160, now)) {
        eyeParticles(p);
    }

    // 3) Hedefleri zorla
    var doEnforce = due("ye_tm_enf_" + name, CFG.ENFORCE_MS, now);
    var doAura = due("ye_tm_aura_" + name, 500, now);
    var alive = [];

    for (var i = 0; i < targets.length; i++) {
        var id = targets[i];

        if (!server.entityExists(id)) {
            changed = true;
            continue;
        }

        var e = server.getEntity(id);

        if (e === null || e === undefined || !e.isLivingBase() || e.getHp() <= 0) {
            changed = true;

            try {
                if (e !== null && e !== undefined) {
                    releaseEntity(c, e, false);
                }
            } catch (rx) {
            }
            continue;
        }

        alive.push(id);

        if (doEnforce) {
            enforce(c, e);
        }

        if (doAura && fx) {
            auraParticles(e);

            if (S.beam === 1) {
                beamParticles(p, e);
            }
        }
    }

    if (changed) {
        setTargets(c, name, alive);
    }
}

// Sahipsiz donuk oyuncuları çöz (çıkış/giriş, çökme, restart sonrası)
function selfHeal(c, players, owners) {
    var known = {};

    for (var i = 0; i < owners.length; i++) {
        var ids = getTargets(c, owners[i]);

        for (var k = 0; k < ids.length; k++) {
            known[ids[k]] = true;
        }
    }

    for (var j = 0; j < players.size(); j++) {
        var pl = players.get(j);

        if (pl === null || pl === undefined) {
            continue;
        }

        if (isFrozenFlag(pl) && known[String(pl.getUniqueId())] !== true) {
            releaseEntity(c, pl, true);
        }
    }
}

// ---------------------------------------------------------------------
//  HEDEF BULMA
// ---------------------------------------------------------------------
function findGazeTarget(p, S, now) {
    var ray = p.rayTrace(S.range);

    if (ray.isEntity()) {
        var direct = ray.getEntity();

        if (validTarget(p, direct)) {
            return direct;
        }
    }

    if (S.assist !== 1 || !due("ye_tm_assist_" + p.getName(), 100, now)) {
        return null;
    }

    var pos = p.getPosition();
    var eyeY = pos.y + p.getEyeHeight();
    var look = p.getLook();
    var maxT = S.range;

    // Arada blok varsa onun ötesine bakma
    if (ray.isBlock()) {
        var h = ray.getHitPosition();
        var bx = h.x - pos.x;
        var by = h.y - eyeY;
        var bz = h.z - pos.z;

        maxT = Math.sqrt(bx * bx + by * by + bz * bz);
    }

    var list = p.getWorld().getEntities(pos.x, eyeY, pos.z, Math.min(50, S.range));
    var best = null;
    var bestT = 1e9;
    var r2 = CFG.AIM_RADIUS * CFG.AIM_RADIUS;

    for (var i = 0; i < list.size(); i++) {
        var e = list.get(i);

        if (!validTarget(p, e)) {
            continue;
        }

        var ep = e.getPosition();
        var vx = ep.x - pos.x;
        var vy = (ep.y + e.getHeight() / 2) - eyeY;
        var vz = ep.z - pos.z;
        var t = vx * look.x + vy * look.y + vz * look.z;

        if (t <= 0 || t > maxT) {
            continue;
        }

        var perp2 = (vx * vx + vy * vy + vz * vz) - t * t;

        if (perp2 <= r2 && t < bestT) {
            bestT = t;
            best = e;
        }
    }

    return best;
}

function validTarget(owner, e) {
    if (e === null || e === undefined || !e.isLivingBase() || e.isSame(owner)) {
        return false;
    }

    if (String(e.getEntityId()) === "minecraft:armor_stand") {
        return false;
    }

    if (e.isPlayer()) {
        if (!CFG.AFFECT_PLAYERS || isExempt(e.getName())) {
            return false;
        }

        if (CFG.OWNERS_IMMUNE && isOn(e)) {
            return false;
        }

        try {
            if (Number(e.getGameMode()) === 3) {
                return false; // izleyici modu
            }
        } catch (ex) {
        }
    } else if (e.isNPC()) {
        if (!CFG.AFFECT_NPCS) {
            return false;
        }
    } else if (!CFG.AFFECT_MOBS) {
        return false;
    }

    return true;
}

// ---------------------------------------------------------------------
//  DONUK İŞARETİ (oyuncu/NPC: state, her canlı: entity data)
// ---------------------------------------------------------------------
function setFrozenFlag(e, on) {
    try {
        var st = e.getStates();

        if (st !== null && st !== undefined) {
            st.setNumber(K_FROZEN, on ? 1 : 0);
        }
    } catch (ex) {
    }

    try {
        e.getEntityData().setBoolean("ye_frozen", on);
    } catch (ex2) {
    }
}

function isFrozenFlag(e) {
    try {
        var st = e.getStates();

        if (st !== null && st !== undefined) {
            return st.has(K_FROZEN) && Number(st.getNumber(K_FROZEN)) === 1;
        }
    } catch (ex) {
    }

    try {
        return e.getEntityData().getBoolean("ye_frozen") === true;
    } catch (ex2) {
    }
    return false;
}

// ---------------------------------------------------------------------
//  DONDUR / ÇÖZ
// ---------------------------------------------------------------------
function freezeEntity(c, owner, e, fx) {
    var pos = e.getPosition();
    var w = e.getWorld();

    setFrozenFlag(e, true);

    try {
        var st = e.getStates();

        if (st !== null && st !== undefined) {
            st.setString(K_BY, owner.getName());
        }
    } catch (ex0) {
    }

    // Binitten indir
    try {
        e.dismount();
    } catch (ex1) {
    }

    // Konum + kamera kilidi
    try {
        e.lockPosition(pos.x, pos.y, pos.z);

        if (CFG.LOCK_LOOK) {
            var rot = e.getRotations();
            e.lockRotation(rot.y, rot.x, rot.z);
        }
    } catch (ex) {
    }

    if (e.isPlayer()) {
        lockGameMode(e);

        try {
            e.setWalkSpeed(0);
            e.setFlySpeed(0);
        } catch (ex3) {
        }

        if (fx) {
            try {
                e.sendTitleDurations(3, 30, 10);
                e.sendTitle("§e§lFELÇ OLDUN");
                e.sendSubtitle("§7Sarı gözler seni dondurdu");
            } catch (ex4) {
            }
        }
    } else {
        // NPC ve moblar: yapay zekayı kapat (eski durumu sakla)
        try {
            var data = e.getEntityData();

            data.setBoolean("ye_ai", e.isAIEnabled());
            e.setTarget(null);
            e.setAIEnabled(false);
        } catch (ex5) {
        }
    }

    applyFreezePotions(e);

    if (fx) {
        dust(w, pos.x, pos.y + 1, pos.z);
        burst(w, "crit", pos.x, pos.y + 1, pos.z, 25, 0.4, 0.8, 0.4, 0.2);
        sound(w, "minecraft:block.portal.trigger", pos.x, pos.y, pos.z, 0.4, 2.0);

        try {
            owner.sendActionBar("§e» §f" + e.getName() + " §edondu");
        } catch (ex6) {
        }
    }

    logAction("FREEZE", owner.getName() + " -> " + e.getName());
}

function lockGameMode(e) {
    if (!CFG.LOCK_GAMEMODE) {
        return;
    }

    try {
        var gm = Number(e.getGameMode());

        if (gm === 0 || gm === 1) {
            var st = e.getStates();

            if (!st.has(K_GM)) {
                st.setNumber(K_GM, gm);
            }
            e.setGameMode(2);
        }
    } catch (ex) {
    }
}

function releaseEntity(c, e, announce) {
    try {
        e.unlockPosition();
        e.unlockRotation();
    } catch (ex) {
    }

    removeFreezePotions(e);

    if (e.isPlayer()) {
        try {
            e.resetWalkSpeed();
            e.resetFlySpeed();
        } catch (ex2) {
        }

        try {
            var st = e.getStates();

            if (st.has(K_GM)) {
                e.setGameMode(Number(st.getNumber(K_GM)));
                st.reset(K_GM);
            }
        } catch (ex3) {
        }

        if (announce && CFG.EFFECTS) {
            try {
                e.sendActionBar("§aSerbest kaldın");
            } catch (ex4) {
            }
        }
    } else {
        try {
            var data = e.getEntityData();

            // Yapay zekayı sadece biz kapattıysak geri aç
            if (data.has("ye_ai") && data.getBoolean("ye_ai") === true) {
                e.setAIEnabled(true);
            }
            data.remove("ye_ai");
        } catch (ex5) {
        }
    }

    setFrozenFlag(e, false);

    if (CFG.EFFECTS && announce) {
        var pos = e.getPosition();
        burst(e.getWorld(), "cloud", pos.x, pos.y + 1, pos.z, 20, 0.3, 0.7, 0.3, 0.05);
    }
}

function releaseAll(c, ownerName, announce) {
    var ids = getTargets(c, ownerName);
    var server = c.getServer();

    for (var i = 0; i < ids.length; i++) {
        try {
            if (server.entityExists(ids[i])) {
                releaseEntity(c, server.getEntity(ids[i]), announce);
            }
        } catch (ex) {
        }
    }

    setTargets(c, ownerName, []);
}

// Kilidi doğrula, efektleri tazele, GUI'yi kapat
function enforce(c, e) {
    applyFreezePotions(e);

    try {
        if (!e.isPositionLocked()) {
            var pos = e.getPosition();
            e.lockPosition(pos.x, pos.y, pos.z);
        }
    } catch (ex) {
    }

    try {
        if (CFG.LOCK_LOOK && !e.isRotationLocked()) {
            var rot = e.getRotations();
            e.lockRotation(rot.y, rot.x, rot.z);
        }
    } catch (ex1) {
    }

    if (e.isPlayer()) {
        try {
            e.dismount();
            e.setWalkSpeed(0);
            e.setFlySpeed(0);
        } catch (ex2) {
        }

        lockGameMode(e);

        if (CFG.CLOSE_UI) {
            try {
                var ctx = e.getUIContext();

                if (ctx !== null && ctx !== undefined && !ctx.isClosed()) {
                    e.closeUI();
                }
            } catch (ex3) {
            }
        }
    } else {
        try {
            e.setTarget(null);
        } catch (ex4) {
        }
    }
}

function applyFreezePotions(e) {
    // [efekt, seviye]; süre kısa tutulur, döngü sürekli tazeler
    var list = [["slowness", 10], ["weakness", 20], ["mining_fatigue", 20]];

    if (e.isPlayer()) {
        list.push(["jump_boost", 128]);
    }

    for (var i = 0; i < list.length; i++) {
        try {
            var potion = mappet.getPotion(list[i][0]);

            if (potion !== null && potion !== undefined) {
                e.applyPotion(potion, 40, list[i][1], false);
            }
        } catch (ex) {
        }
    }
}

function removeFreezePotions(e) {
    var names = ["slowness", "weakness", "mining_fatigue", "jump_boost"];

    for (var i = 0; i < names.length; i++) {
        try {
            var potion = mappet.getPotion(names[i]);

            if (potion !== null && potion !== undefined) {
                e.removePotion(potion);
            }
        } catch (ex) {
        }
    }
}

// ---------------------------------------------------------------------
//  OLAY TABANLI KİLİT (güç scriptlerinin tetikleyicilerine bağla)
// ---------------------------------------------------------------------
// Donuk oyuncunun yaptığı olayı iptal eder
function onAction(c) {
    try {
        var p = c.getSubject();

        if (p !== null && p !== undefined && isFrozenFlag(p)) {
            c.cancel();
        }
    } catch (ex) {
    }
}

// Saldıran (object) donuksa iptal eder; olmadıysa subject'e de bakar
function onAttack(c) {
    try {
        var o = c.getObject();
        var s = c.getSubject();

        if ((o !== null && o !== undefined && isFrozenFlag(o)) || (s !== null && s !== undefined && s.isPlayer() && isFrozenFlag(s))) {
            c.cancel();
        }
    } catch (ex) {
    }
}

// ---------------------------------------------------------------------
//  EFEKTLER (Mappet API ile, komut kullanmadan)
// ---------------------------------------------------------------------
var PT_CACHE = {};

function ptype(name) {
    if (PT_CACHE[name] === undefined) {
        PT_CACHE[name] = mappet.getParticleType(name);
    }
    return PT_CACHE[name];
}

// Sarı toz (reddust, sayı 0 = renk modu: 1.0 / 0.85 / 0.0)
function dust(w, x, y, z) {
    try {
        w.spawnParticles(ptype("reddust"), true, x, y, z, 0, 1.0, 0.85, 0.0, 1.0);
    } catch (ex) {
    }
}

function burst(w, type, x, y, z, n, dx, dy, dz, speed) {
    try {
        w.spawnParticles(ptype(type), true, x, y, z, n, dx, dy, dz, speed);
    } catch (ex) {
    }
}

function sound(w, id, x, y, z, volume, pitch) {
    try {
        w.playSound(id, x, y, z, volume, pitch);
    } catch (ex) {
    }
}

function eyeParticles(p) {
    var pos = p.getPosition();
    var look = p.getLook();
    var len = Math.sqrt(look.x * look.x + look.z * look.z);

    if (len < 0.001) {
        return;
    }

    var lx = look.x / len;
    var lz = look.z / len;
    var sx = -lz;
    var sz = lx;
    var ey = pos.y + p.getEyeHeight() - 0.05;
    var fx = pos.x + lx * 0.3;
    var fz = pos.z + lz * 0.3;
    var w = p.getWorld();

    dust(w, fx + sx * 0.11, ey, fz + sz * 0.11);
    dust(w, fx - sx * 0.11, ey, fz - sz * 0.11);
}

function auraParticles(e) {
    var pos = e.getPosition();
    var h = e.getHeight();
    var w = e.getWorld();

    for (var i = 0; i < 3; i++) {
        var a = Math.random() * Math.PI * 2;
        dust(w, pos.x + Math.cos(a) * 0.55, pos.y + Math.random() * h, pos.z + Math.sin(a) * 0.55);
    }
}

function beamParticles(p, e) {
    var pos = p.getPosition();
    var ep = e.getPosition();
    var ey = pos.y + p.getEyeHeight();
    var ty = ep.y + e.getHeight() * 0.6;
    var w = p.getWorld();

    for (var k = 1; k <= 5; k++) {
        var f = k / 6;
        dust(w, pos.x + (ep.x - pos.x) * f, ey + (ty - ey) * f, pos.z + (ep.z - pos.z) * f);
    }
}

// ---------------------------------------------------------------------
//  YARDIMCILAR
// ---------------------------------------------------------------------
function isOn(p) {
    var st = p.getStates();
    return st.has(K_ON) && Number(st.getNumber(K_ON)) === 1;
}

function ownerSettings(p) {
    var st = p.getStates();

    function num(key, def) {
        return st.has(key) ? Number(st.getNumber(key)) : def;
    }

    var range = num("ye_s_range", CFG.RANGE);

    return {
        range: Math.max(5, Math.min(50, range)),
        assist: CFG.AIM_ASSIST ? num("ye_s_assist", 1) : 0,
        beam: num("ye_s_beam", 1),
        fx: num("ye_s_fx", 1),
        eyes: num("ye_s_eyes", 1)
    };
}

function isAllowed(p) {
    return listHas(CFG.ALLOWED_PLAYERS, p.getName(), true);
}

function isExempt(name) {
    return listHas(CFG.EXEMPT_PLAYERS, name, false);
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

// Zaman sınırlayıcı: key için son çalışmadan beri ms geçtiyse true
function due(key, ms, now) {
    var last = Number(mappet.get(key));

    if (!isNaN(last) && now - last < ms) {
        return false;
    }

    mappet.set(key, String(now));
    return true;
}

function logAction(type, text) {
    if (!CFG.LOG) {
        return;
    }

    try {
        mappet.getLogger().info("[SariGozler] " + type + ": " + text);
    } catch (ex) {
    }
}

function debugError(err) {
    if (!CFG.LOG) {
        return;
    }

    try {
        mappet.getLogger().warning("[SariGozler] HATA: " + err);
    } catch (ex) {
    }
}

// Hata olursa sebebini ve satırı sohbette göster
function report(c, where, err) {
    debugError(err);

    try {
        var line = (err && err.lineNumber !== undefined) ? " (satır " + err.lineNumber + ")" : "";

        c.getSubject().send("§c[Sarı Gözler hatası @" + where + "] §f" + String(err && err.message ? err.message : err) + line);
    } catch (e2) {
    }
}