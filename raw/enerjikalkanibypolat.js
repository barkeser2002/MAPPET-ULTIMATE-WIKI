// =====================================================
//  ENERJİ KALKANI  (Mappet script - 1.12.2 Forge)
//  Scripti çalıştır -> kalkan AÇILIR
//  Tekrar çalıştır  -> kalkan KAPANIR
// =====================================================

var ISIM = "Source";        // Chat mesajında görünen isim
var SCRIPT_ADI = "enerjikalkanibypolat";        // Mappet'teki bu scriptin adı. Boşsa otomatik bulmaya çalışır,
                            // "zamanlama hatası" çıkarsa buraya yaz. Örn: "kalkan"
var R = 3;                  // Kalkanın yatay yarıçapı (blok) -> (2R+1) x (2R+1) alan
var ALT = 1;                // Oyuncunun kaç blok altına insin
var UST = 4;                // Oyuncunun kaç blok üstüne çıksın
var MESAJ_MENZIL = 15;      // Chat mesajını duyanların mesafesi

var BAR = "═══════════════════════════";

// ---------------------- YARDIMCILAR ----------------------
function simdi() { return new Date().getTime(); }
function kimlik(player) { return "" + player.getUniqueId(); }
function etiket(id) { return "ks_" + id.replace(/-/g, ""); }

var _cmdHata = 0;
function cmd(c, s) {
    try { c.executeCommand(s); }
    catch (e) {
        if (_cmdHata < 3) {
            _cmdHata++;
            try { c.getSubject().send("§c[cmd hata] " + e + " :: " + s.substring(0, 60)); } catch (e2) {}
        }
    }
}

// tellraw JSON üretici: [[yazi, renk, kalin?], ...]
function jt(parts) {
    var arr = [{ "text": "" }];
    for (var i = 0; i < parts.length; i++) {
        var o = { "text": parts[i][0], "color": parts[i][1] };
        if (parts[i][2]) o["bold"] = true;
        arr.push(o);
    }
    return JSON.stringify(arr);
}

function menzilSecici(pos) {
    return "@a[x=" + Math.floor(pos.x) + ",y=" + Math.floor(pos.y) + ",z=" + Math.floor(pos.z) +
           ",r=" + MESAJ_MENZIL + "]";
}

function sesCal(c, pos, ses, ses_pitch, ses_vol) {
    cmd(c, "playsound " + ses + " neutral " + menzilSecici(pos) + " " +
        pos.x.toFixed(1) + " " + pos.y.toFixed(1) + " " + pos.z.toFixed(1) + " " + ses_vol + " " + ses_pitch);
}

// ---------------------- ANA FONKSİYON (aç / kapat) ----------------------
function main(c) {
    try { _main(c); }
    catch (e) { c.getSubject().send("§c[kalkan hata] " + e + " (satir " + e.lineNumber + ")"); }
}

function _main(c) {
    var player = c.getSubject();
    var id = kimlik(player);
    var st = c.getServer().getStates();
    var t = simdi();

    var aktif = st.getNumber("kalkan_aktif_" + id) == 1;
    var canli = aktif && (t - st.getNumber("kalkan_son_" + id)) < 3000;

    if (canli) {
        kapat(c, player, id, st);
        return;
    }

    if (t - st.getNumber("kalkan_kapat_" + id) < 1500) {
        player.send("§7[kalkan] Kapanıyor, 1 saniye sonra tekrar dene.");
        return;
    }
    ac(c, player, id, st);
}

// ---------------------- AÇ ----------------------
function scriptAdiBul(c) {
    if (SCRIPT_ADI != "") return SCRIPT_ADI;
    try {
        var n = c.getScript();
        if (n != null && ("" + n) != "") return "" + n;
    } catch (e) {}
    return "";
}

function planla(c, ad) {
    if (ad == "") return false;
    try { c.scheduleScript(ad, "kalkanTick", 1); return true; } catch (e) {}
    return false;
}

function ac(c, player, id, st) {
    player.send("§b[kalkan v4] açılıyor...");

    // Komut testi: parçacık komutunu doğrudan çalıştırıp dönüş değerini göster
    try {
        var p0 = player.getPosition();
        var r1 = c.executeCommand("particle happyVillager " + p0.x.toFixed(1) + " " + (p0.y + 1).toFixed(1) + " " +
                                  p0.z.toFixed(1) + " 1 1 1 0 60");
        var r2 = c.executeCommand("particle reddust " + p0.x.toFixed(1) + " " + (p0.y + 2).toFixed(1) + " " +
                                  p0.z.toFixed(1) + " 0.001 1 0.001 1 0");
        player.send("§b[test] particle dönüş: " + r1 + " / " + r2);
    } catch (e) { player.send("§c[test] komut hatası: " + e); }
    var ad = scriptAdiBul(c);
    st.setString("kalkan_script_" + id, ad);
    st.setNumber("kalkan_aktif_" + id, 1);
    st.setNumber("kalkan_son_" + id, simdi());
    st.setNumber("kalkan_say_" + id, 0);

    if (!planla(c, ad)) {
        st.setNumber("kalkan_aktif_" + id, 0);
        player.send("§c[kalkan] Zamanlama hatası: script adı bulunamadı veya scheduleScript yok.");
        player.send("§7Scriptin üstündeki §fSCRIPT_ADI§7 değişkenine Mappet'teki script adını yaz (örn. \"kalkan\").");
        var liste = [];
        try {
            var ms = c.getClass().getMethods();
            for (var i = 0; i < ms.length; i++) {
                var n = "" + ms[i].getName();
                if (/schedule|delay|script|tick/i.test(n) && liste.indexOf(n) < 0) liste.push(n);
            }
        } catch (e) {}
        player.send("§e[debug] c metotlari: " + liste.join(", "));
        return;
    }

    player.send("§7[kalkan] zamanlanan script: " + ad);
    cmd(c, "tag " + id + " add " + etiket(id));

    // Zamanlama sorununu ayırt etmek için ilk tick'i hemen elle çalıştır
    try { _tick(c, player, true); }
    catch (e) { player.send("§c[kalkan] ilk tick hatası: " + e + " (satir " + e.lineNumber + ")"); }

    // Hata ayıklama: scheduleScript imzalarını göster
    try {
        var ms = c.getClass().getMethods();
        var sg = [];
        for (var q = 0; q < ms.length; q++) {
            if (/schedule/i.test("" + ms[q].getName())) {
                var ps = ms[q].getParameterTypes();
                var ad2 = [];
                for (var z = 0; z < ps.length; z++) ad2.push("" + ps[z].getSimpleName());
                sg.push(ms[q].getName() + "(" + ad2.join(",") + ")");
            }
        }
        player.send("§8[debug] " + sg.join("  "));
    } catch (e) {}

    var pos = player.getPosition();
    var sel = menzilSecici(pos);
    var satirlar = [
        jt([[BAR, "dark_gray"]]),
        jt([["[", "dark_gray"], ["▓▒░", "dark_green"], ["] ", "dark_gray"],
            ["ENERJİ KALKANI", "green", true], [" // ", "dark_gray"], ["AKTİF", "green", true]]),
        jt([["> ", "dark_gray"], [ISIM, "green", true], [", ", "gray"],
            ["Enerji Kalkanını ", "gray"], ["Aktifleştirdi", "green"], [".", "gray"]]),
        jt([["> ", "dark_gray"], ["Kalkan Kırılamaz", "dark_green", true], [" | ", "dark_gray"],
            ["İçine Girilemez", "dark_green", true]]),
        jt([[BAR, "dark_gray"]])
    ];
    for (var k = 0; k < satirlar.length; k++) cmd(c, "tellraw " + sel + " " + satirlar[k]);
    sesCal(c, pos, "minecraft:block.beacon.activate", 1.4, 1);
}

// ---------------------- KAPAT ----------------------
function kapat(c, player, id, st) {
    st.setNumber("kalkan_aktif_" + id, 0);
    st.setNumber("kalkan_kapat_" + id, simdi());

    cmd(c, "tag " + id + " remove " + etiket(id));
    cmd(c, "effect " + id + " minecraft:resistance 0");

    var pos = player.getPosition();
    var sel = menzilSecici(pos);
    var satirlar = [
        jt([["[", "dark_gray"], ["░▒▓", "gray"], ["] ", "dark_gray"],
            ["ENERJİ KALKANI", "gray", true], [" // ", "dark_gray"], ["DEVRE DIŞI", "dark_gray", true]]),
        jt([["> ", "dark_gray"], [ISIM, "green", true], [", ", "gray"],
            ["Enerji Kalkanını ", "gray"], ["Devre Dışı Bıraktı", "dark_gray"], [".", "gray"]])
    ];
    for (var k = 0; k < satirlar.length; k++) cmd(c, "tellraw " + sel + " " + satirlar[k]);
    sesCal(c, pos, "minecraft:block.beacon.deactivate", 1.4, 1);
}

// ---------------------- TICK (her tick çalışır) ----------------------
function kalkanTick(c) {
    var player = c.getSubject();
    if (player == null) {
        cmd(c, 'tellraw @a {"text":"[kalkan] zamanlanmis cagrida oyuncu bulunamadi","color":"red"}');
        return;
    }
    try { _tick(c, player, false); }
    catch (e) {
        try { c.getServer().getStates().setNumber("kalkan_aktif_" + kimlik(player), 0); } catch (e2) {}
        player.send("§c[kalkan hata] " + e + " (satir " + e.lineNumber + ")");
    }
}

function _tick(c, player, ilk) {
    var id = kimlik(player);
    var st = c.getServer().getStates();
    if (st.getNumber("kalkan_aktif_" + id) != 1) return;   // kapatıldı -> döngü biter

    var sayac = st.getNumber("kalkan_say_" + id) + 1;
    st.setNumber("kalkan_say_" + id, sayac);
    if (!ilk && sayac == 2) player.send("§a[kalkan] zamanlanmış tick ÇALIŞIYOR, döngü aktif.");
    st.setNumber("kalkan_son_" + id, simdi());

    var pos = player.getPosition();
    var cx = Math.floor(pos.x), cy = Math.floor(pos.y), cz = Math.floor(pos.z);
    var tag = etiket(id);

    // --- Etiket (ölüp doğunca kaybolmasın) ve hasar bağışıklığı ---
    if (sayac % 20 == 1) cmd(c, "tag " + id + " add " + tag);
    if (sayac % 5 == 1) {
        // Direnç 100 = %100 hasar engeli (void ve /kill hariç)
        cmd(c, "effect " + id + " minecraft:resistance 2 100 true");
        cmd(c, "effect " + id + " minecraft:fire_resistance 2 0 true");
    }
    if (sayac % 80 == 1) sesCal(c, pos, "minecraft:block.beacon.ambient", 1.6, 0.5);

    // --- Giriş engeli: kalkan alanındaki herkesi dışarı it ---
    var y0 = cy - ALT;
    var dy = ALT + UST;
    var taban = "type=!item,type=!xp_orb,type=!painting,type=!item_frame,type=!armor_stand,tag=!" + tag;

    // Kenar şeritleri (içeri girmeye çalışanı anında geri atar)
    var sec = function (x, y, z, dx, dy2, dz) {
        return "@e[x=" + x + ",y=" + y + ",z=" + z + ",dx=" + dx + ",dy=" + dy2 + ",dz=" + dz + "," + taban + "]";
    };
    var it = function (secici, komut) {
        cmd(c, "execute " + secici + " ~ ~ ~ tp @s " + komut);
    };
    it(sec(cx + R - 1, y0, cz - R, 1, dy, 2 * R), "~3 ~ ~");     // doğu
    it(sec(cx - R - 1, y0, cz - R, 1, dy, 2 * R), "~-3 ~ ~");    // batı
    it(sec(cx - R, y0, cz + R - 1, 2 * R, dy, 1), "~ ~ ~3");     // güney
    it(sec(cx - R, y0, cz - R - 1, 2 * R, dy, 1), "~ ~ ~-3");    // kuzey

    // İç alan: içeride kalan/ışınlanan birini dışarı at
    if (sayac % 4 == 0) {
        var d = R + 2;
        it(sec(cx, y0, cz - R, R, dy, 2 * R), "~" + d + " ~ ~");
        it(sec(cx - R, y0, cz - R, R - 1, dy, 2 * R), "~-" + d + " ~ ~");
        it(sec(cx - R, y0, cz, 2 * R, dy, R), "~ ~ ~" + d);
        it(sec(cx - R, y0, cz - R, 2 * R, dy, R - 1), "~ ~ ~-" + d);
    }

    // --- Görsel: yeşil/gri enerji küpü ---
    var x0 = cx - R, x1 = cx + R + 1;
    var yA = cy - ALT, yB = cy + UST + 1;
    var z0 = cz - R, z1 = cz + R + 1;

    var nokta = function (x, y, z, renk) {
        cmd(c, "particle reddust " + x.toFixed(2) + " " + y.toFixed(2) + " " + z.toFixed(2) + " " + renk + " 1 0");
    };
    var YESIL = "0.001 1 0.001", KOYU = "0.001 0.6 0.2", GRI = "0.5 0.5 0.5";

    // Rastgele yüzey noktaları
    for (var i = 0; i < 6; i++) {
        var yuz = Math.floor(Math.random() * 6);
        var rx = x0 + Math.random() * (x1 - x0);
        var ry = yA + Math.random() * (yB - yA);
        var rz = z0 + Math.random() * (z1 - z0);
        var renk = (Math.random() < 0.3) ? GRI : ((Math.random() < 0.5) ? YESIL : KOYU);
        if (yuz == 0) nokta(x0, ry, rz, renk);
        else if (yuz == 1) nokta(x1, ry, rz, renk);
        else if (yuz == 2) nokta(rx, ry, z0, renk);
        else if (yuz == 3) nokta(rx, ry, z1, renk);
        else if (yuz == 4) nokta(rx, yA, rz, renk);
        else nokta(rx, yB, rz, renk);
    }

    // Yukarı-aşağı gezen tarama halkası
    if (sayac % 2 == 0) {
        var yy = yA + ((sayac * 0.1) % (yB - yA));
        var w = x1 - x0, h = z1 - z0;
        var cevre = 2 * (w + h);
        for (var k = 0; k < 12; k++) {
            var s = (k / 12) * cevre;
            var px, pz;
            if (s < w) { px = x0 + s; pz = z0; }
            else if (s < w + h) { px = x1; pz = z0 + (s - w); }
            else if (s < 2 * w + h) { px = x1 - (s - w - h); pz = z1; }
            else { px = x0; pz = z1 - (s - 2 * w - h); }
            nokta(px, yy, pz, YESIL);
        }
    }

    if (ilk) return;   // ilk elle çağrı: planlama ac() içinde yapıldı

    // Döngüyü sürdür
    var ad = "" + st.getString("kalkan_script_" + id);
    if (!planla(c, ad)) {
        st.setNumber("kalkan_aktif_" + id, 0);
        player.send("§c[kalkan] Zamanlama koptu, kalkan kapandı.");
    }
}