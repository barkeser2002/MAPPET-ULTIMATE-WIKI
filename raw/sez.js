// =====================================================================
//  CODE-MAN RP — SEZON FİNALİ: "KÜLLERİN ARASINDAN"  (Mappet 1.12.2)
// =====================================================================
//  Menü YOK. Karakter oluşturma YOK. Sadece sezon finali sinematiği.
//
//  TETİKLEYİCİLER (Mappet'te script fonksiyonu olarak bağla):
//   main     -> FİNALİ SUNUCUDAKİ HERKESE AYNI ANDA BAŞLATIR
//               (OyuncuAdi hariç: CONFIG.muaf listesindekiler izlemez)
//               "/mp script exec @a finale main" gibi herkese çalıştırsan
//               da, tek bir sefer çalışır; kilit sayesinde çift başlamaz.
//   herkes   -> main ile aynı (okunaklı bir takma ad)
//   deneme   -> Sadece çalıştıran kişide oynatır (OyuncuAdi dahil, test için)
//   iptal    -> Finali anında durdurur, herkesi eski yerine geri koyar
//   sifirla  -> Takılı kalmış finali kilidini temizler
//
//  HİKAYE: Aşağıdaki "HİKAYE" bölümlerinde tüm tellraw metinleri var,
//  istediğin satırı değiştirebilirsin.
// =====================================================================

var CONFIG = {
    muaf:         ["OyuncuAdi"],     // Bu oyuncularda ASLA çalışmaz (izlemezler)
    doomOyuncu:   "OyuncuAdi",       // God Emperor Doom'u canlandıran oyuncu
    merkez:       null,          // Örn: {x:0,y:70,z:0}. null = Doom'un / çalıştıranın konumu
    sahneYuk:     90,            // Evrenin ortasının zeminden yüksekliği
    cubuk:        64,            // Sinematik siyah bant kalınlığı
    muzik:        "minecraft:record.ward",
    muzikSes:     3.0,
    muzikHiz:     0.5,
    morphOlcek:   64,            // Oyuncu bedenleri (displayMorph ölçeği)
    doomOlcek:    96,            // Doom'un ölçeği
    doomMorph:    "",            // Boşsa Doom oyuncusunun kendi morph'u kullanılır
    atmosfer:     true,          // Fırtına + gece (bitince eski haline döner)
    sonundaKick:  true,          // Final sonunda herkesi sunucudan atar
    kickMesaj:    "§4§lSEZON FİNALİ §8- §cSezon sona erdi. Küllerin arasından yeniden görüşürüz!",
    kilitSureMs:  900000         // Takılı kalmış finali kilidi bu süre sonra düşer
};

var TAU = Math.PI * 2;

// =====================================================================
//  HİKAYE — KARAKTERLER
// =====================================================================
var KARAKTER = {
    hasan:  { ad: "Fenerci Hasan",    renk: "gray",         ital: true },
    cemal:  { ad: "Komiser Teknobex",    renk: "blue" },
    ayse:   { ad: "Dr. Ayşe",         renk: "green" },
    defne:  { ad: "Küçük Defne",      renk: "light_purple" },
    mikail: { ad: "Rahip Laixty",     renk: "gold" },
    orhan:  { ad: "Mühendis Orhan",   renk: "yellow" },
    doom:   { ad: "Dr.Doom", renk: "dark_green",   kalin: true, metin: "green" },
    kara:   { ad: "Dedektif Lizzy",    renk: "dark_aqua" },
    zehra:  { ad: "Kâhin LsLoo",      renk: "dark_purple" },
    lale:   { ad: "Müzisyen Lale",    renk: "light_purple" }
};

// =====================================================================
//  YARDIMCILAR
// =====================================================================
function nowMs() {
    try { return Number(java.lang.System.currentTimeMillis()); } catch (e) { return Date.now(); }
}
function pName(p) { try { return String(p.getName()); } catch (e) { return ""; } }
function lk(n) { return String(n).toLowerCase(); }
function sinirla(v, a, b) { return Math.max(a, Math.min(b, v)); }
function lerp(a, b, t) { return a + (b - a) * t; }
function rnd(a, b) { return a + Math.random() * (b - a); }
function easeIO(t) { t = sinirla(t, 0, 1); return t * t * (3 - 2 * t); }
function temizle(v) { return String(v === null || v === undefined ? "" : v).replace(/^\s+|\s+$/g, ""); }
function getStr(k) { try { var v = mappet.get(k); return (v === null || v === undefined) ? "" : String(v); } catch (e) { return ""; } }
function setStr(k, v) { try { mappet.set(k, String(v)); } catch (e) {} }

function runCmd(c, k) {
    if (!k) return;
    try { if (c && typeof c.executeCommand === "function") { c.executeCommand(k); return; } } catch (e1) {}
    try { if (c && typeof c.getServer === "function") { var s = c.getServer(); if (s && typeof s.executeCommand === "function") s.executeCommand(k); } } catch (e2) {}
}
function dunyaAl(c, p) {
    try { if (p && typeof p.getWorld === "function") { var pw = p.getWorld(); if (pw) return pw; } } catch (e1) {}
    try { if (c && typeof c.getWorld === "function") { var cw = c.getWorld(); if (cw) return cw; } } catch (e2) {}
    return null;
}
function oyuncuAl(ctx, ad) {
    try {
        if (ctx && typeof ctx.getServer === "function") {
            var srv = ctx.getServer();
            if (srv && typeof srv.getPlayer === "function" && ad) { var pl = srv.getPlayer(ad); if (pl) return pl; }
        }
    } catch (e2) {}
    try {
        if (ctx && typeof ctx.getSubject === "function") {
            var sb = ctx.getSubject();
            if (sb && pName(sb) === ad) return sb;
        }
    } catch (e1) {}
    return null;
}
function pozAl(p) {
    var x = 0, y = 64, z = 0;
    try { var q = p.getPosition(); if (q) { x = Number(q.x); y = Number(q.y); z = Number(q.z); } } catch (e) {}
    return { x: isNaN(x) ? 0 : x, y: isNaN(y) ? 64 : y, z: isNaN(z) ? 0 : z };
}
function yawAl(p) { try { var v = Number(p.getYaw()); if (!isNaN(v)) return v; } catch (e) {} return 0; }
function pitchAl(p) { try { var v = Number(p.getPitch()); if (!isNaN(v)) return v; } catch (e) {} return 0; }
function gameModeAl(p) { try { var g = Number(p.getGameMode()); if (!isNaN(g)) return g; } catch (e) {} return 0; }
function gameModeKoy(c, p, gm) {
    try { if (typeof p.setGameMode === "function") { p.setGameMode(gm); return; } } catch (e) {}
    var ad = pName(p);
    if (ad) runCmd(c, "gamemode " + gm + " " + ad);
}
function mesajGonder(p, m) {
    if (!p) return;
    try { p.send(m); return; } catch (e1) {}
    try { p.sendMessage(m); } catch (e2) {}
}
function iksir(e, ad, sure, seviye) {
    try { var pt = mappet.getPotion(ad); if (pt) e.applyPotion(pt, sure, seviye, false); } catch (ex) {}
}
function iksirKaldir(e, ad) {
    try { var pt = mappet.getPotion(ad); if (pt && e.hasPotion(pt)) e.removePotion(pt); } catch (ex) {}
}

function fx(w, n, x, y, z, c, dx, dy, dz, s) {
    if (!w) return;
    try { var t = mappet.getParticleType(n); if (t) w.spawnParticles(t, true, x, y, z, c, dx, dy, dz, s); } catch (e) {}
}
function toz(w, x, y, z, r, g, b, n) {
    if (!w) return;
    try {
        var t = mappet.getParticleType("reddust");
        if (t) { for (var i = 0; i < n; i++) w.spawnParticles(t, true, x, y, z, 0, Math.max(r, 0.001), g, b, 1.0); }
    } catch (e) {}
}
function cizgi(w, x1, y1, z1, x2, y2, z2, adim, r, g, b) {
    var dx = x2 - x1, dy = y2 - y1, dz = z2 - z1;
    var L = Math.sqrt(dx * dx + dy * dy + dz * dz);
    var k = Math.max(1, Math.min(40, Math.floor(L / adim)));
    for (var i = 0; i <= k; i++) { var f = i / k; toz(w, x1 + dx * f, y1 + dy * f, z1 + dz * f, r, g, b, 1); }
}

function karistirMi() { return false; }

// =====================================================================
//  HERKESE GİDEN KOMUTLAR (selector tabanlı)
// =====================================================================
function muafMi(ad) {
    for (var i = 0; i < CONFIG.muaf.length; i++) if (lk(CONFIG.muaf[i]) === lk(ad)) return true;
    return false;
}
function selectorUret(test, testAd) {
    if (test) return "@a[name=" + testAd + "]";
    var f = [];
    for (var i = 0; i < CONFIG.muaf.length; i++) f.push("name=!" + CONFIG.muaf[i]);
    return f.length ? "@a[" + f.join(",") + "]" : "@a";
}
function tr(S, ctx, obj) { runCmd(ctx, "tellraw " + S.sel + " " + JSON.stringify(obj)); }

function konus(S, ctx, kim, metin) {
    var K = KARAKTER[kim];
    var ad = { text: K.ad, color: K.renk, bold: true };
    var m = { text: metin, color: K.metin || "white" };
    if (K.ital) m.italic = true;
    if (K.kalin) m.bold = true;
    tr(S, ctx, { text: "", extra: [{ text: "▌ ", color: "dark_red" }, ad, { text: " » ", color: "dark_gray" }, m] });
}
function ayrac(S, ctx, metin, renk) {
    tr(S, ctx, { text: "", extra: [{ text: "━━━━━━  ", color: "dark_red" }, { text: metin, color: renk || "red", bold: true }, { text: "  ━━━━━━", color: "dark_red" }] });
}
function sistem(S, ctx, metin) {
    tr(S, ctx, { text: "", extra: [{ text: "[Sezon Finali] ", color: "dark_red", bold: true }, { text: metin, color: "gray" }] });
}
function baslik(S, ctx, ust, alt, gi, kal, co) {
    runCmd(ctx, "title " + S.sel + " times " + gi + " " + kal + " " + co);
    runCmd(ctx, "title " + S.sel + " subtitle " + JSON.stringify({ text: alt }));
    runCmd(ctx, "title " + S.sel + " title " + JSON.stringify({ text: ust }));
}
function sesH(S, ctx, id, vol, pt, kat) {
    runCmd(ctx, "playsound " + id + " " + (kat || "master") + " " + S.sel + " ~ ~ ~ " + vol + " " + pt);
}
function muzikBaslat(S, ctx) {
    runCmd(ctx, "playsound " + CONFIG.muzik + " record " + S.sel + " ~ ~ ~ " + CONFIG.muzikSes + " " + CONFIG.muzikHiz);
}
function muzikDurdur(S, ctx) { runCmd(ctx, "stopsound " + S.sel + " record"); }

// Müzik kutusu (Defne'nin ninnisi)
var NINNI = [12, 16, 19, 16, 12, 16, 19, 16, 14, 17, 21, 17, 14, 17, 21, 17, 11, 15, 18, 15, 12, 16, 19, 12];
function muzikKutusu(S, ctx, t, aralik, yavas) {
    if (t % aralik !== 0) return;
    var i = Math.floor(t / aralik) % NINNI.length;
    var n = NINNI[i] - (yavas ? 5 : 0);
    sesH(S, ctx, "block.note.bell", 1.0, Math.pow(2, (n - 12) / 12), "record");
}

// =====================================================================
//  KAMERA SİSTEMİ
// =====================================================================
function bak(x, y, z, tx, ty, tz) {
    var dx = tx - x, dy = ty - y, dz = tz - z, hd = Math.sqrt(dx * dx + dz * dz);
    return { yaw: Math.atan2(-dx, dz) * 180 / Math.PI, pitch: -Math.atan2(dy, Math.max(hd, 0.0001)) * 180 / Math.PI };
}
function aciLerp(a, b, t) { var diff = ((b - a + 540) % 360) - 180; return a + diff * t; }

function kameraKoy(c, p, k, aniIsinla) {
    var ad = pName(p), cur = pozAl(p);
    var dx = k.x - cur.x, dy = k.y - cur.y, dz = k.z - cur.z;
    var mesafe = Math.sqrt(dx * dx + dy * dy + dz * dz);
    if (aniIsinla || mesafe > 6.0) {
        var moved = false;
        try { p.setPosition(k.x, k.y, k.z); moved = true; } catch (e) {}
        try { if (typeof p.setVelocity === "function") p.setVelocity(0, 0, 0); } catch (ev0) {}
        if (!moved && ad) runCmd(c, "tp " + ad + " " + k.x.toFixed(2) + " " + k.y.toFixed(2) + " " + k.z.toFixed(2) + " " + k.yaw.toFixed(1) + " " + k.pitch.toFixed(1));
    } else {
        try { if (typeof p.setVelocity === "function") p.setVelocity(dx * 0.65, dy * 0.65, dz * 0.65); } catch (ev) {}
        try { p.setPosition(lerp(cur.x, k.x, 0.45), lerp(cur.y, k.y, 0.45), lerp(cur.z, k.z, 0.45)); } catch (ep) {}
    }
    var ny = aciLerp(yawAl(p), k.yaw, 0.42), np = lerp(pitchAl(p), k.pitch, 0.42);
    try { p.setRotations(np, ny, ny); } catch (e2) { try { p.setRotation(ny, np); } catch (e3) {} }
}

function zeminY(w, x, z, yRef) {
    if (!w) return yRef;
    var bx = Math.floor(x), bz = Math.floor(z);
    for (var y = Math.floor(yRef) + 10; y > Math.floor(yRef) - 14; y--) {
        try {
            var blk = w.getBlock(bx, y, bz);
            if (blk && String(blk.getBlockId()) !== "minecraft:air") return y + 1;
        } catch (e) {}
    }
    return yRef;
}

function kare(sh, k) {
    var e = easeIO(k) * 0.65 + k * 0.35, x, y, z, yaw, pitch, la;
    if (sh.tip === "orbit") {
        var a = sh.a0 + sh.da * e;
        x = sh.cx + Math.cos(a) * sh.r; z = sh.cz + Math.sin(a) * sh.r; y = sh.cy + sh.h;
        la = bak(x, y, z, sh.cx, sh.cy, sh.cz); yaw = la.yaw; pitch = la.pitch;
    } else if (sh.tip === "pan") {
        x = sh.a[0]; y = sh.a[1]; z = sh.a[2]; yaw = sh.yaw0 + sh.dyaw * e; pitch = sh.pitch;
    } else {
        x = lerp(sh.a[0], sh.b[0], e); y = lerp(sh.a[1], sh.b[1], e); z = lerp(sh.a[2], sh.b[2], e);
        if (sh.hedef) { la = bak(x, y, z, sh.hedef[0], sh.hedef[1], sh.hedef[2]); yaw = la.yaw; pitch = la.pitch; }
        else {
            var dx = sh.b[0] - sh.a[0], dz = sh.b[2] - sh.a[2], dy = sh.b[1] - sh.a[1];
            yaw = Math.atan2(-dx, dz) * 180 / Math.PI;
            pitch = (sh.pitch !== undefined) ? sh.pitch : -Math.atan2(dy, Math.max(Math.sqrt(dx * dx + dz * dz), 0.001)) * 180 / Math.PI;
        }
    }
    return { x: x, y: y, z: z, yaw: yaw, pitch: sinirla(pitch, -90, 90) };
}
function orbitS(cx, cy, cz, r, h, a0, da, N) { return { N: N, sh: { tip: "orbit", cx: cx, cy: cy, cz: cz, r: r, h: h, a0: a0, da: da } }; }
function lineS(a, b, hedef, N) { return { N: N, sh: { tip: "line", a: a, b: b, hedef: hedef } }; }
function E(t, f) { return { t: t, f: f }; }

function kameraSec(sc, t) {
    var acc = 0;
    for (var i = 0; i < sc.shots.length; i++) {
        var s = sc.shots[i];
        if (t < acc + s.N || i === sc.shots.length - 1) return kare(s.sh, sinirla((t - acc) / Math.max(1, s.N - 1), 0, 1));
        acc += s.N;
    }
    return { x: 0, y: 80, z: 0, yaw: 0, pitch: 0 };
}

// =====================================================================
//  SİNEMATİK BANT
// =====================================================================
function barUI(c) {
    var ui = mappet.createUI(c, "barHandler");
    var H = CONFIG.cubuk;
    var ust = ui.graphics().id("ust");
    ust.rx(0.5, 0).ry(0, 0).wh(4000, H).anchor(0.5, 0);
    ust.rect(0, 0, 4000, H, 0xff000000);
    ust.rect(0, H - 2, 4000, 2, 0xff0e4a1a);
    var alt = ui.graphics().id("alt");
    alt.rx(0.5, 0).ry(1, 0).wh(4000, H).anchor(0.5, 1);
    alt.rect(0, 0, 4000, H, 0xff000000);
    alt.rect(0, 0, 4000, 2, 0xff0e4a1a);
    return ui;
}
function barHandler(c) { /* final atlanamaz */ }

// =====================================================================
//  SAHNE DEKORU — YAĞMUR, MAKİNE, BEDENLER, DOOM
// =====================================================================
function yagmur(S, w, yog) {
    var k = S.cam;
    for (var i = 0; i < yog; i++) fx(w, "dripWater", k.x + rnd(-16, 16), k.y + rnd(-2, 12), k.z + rnd(-16, 16), 1, 0, 0, 0, 0);
}

function halkaPos(S, i, n, r) {
    var a = (i / n) * TAU;
    return { x: Math.cos(a) * r, z: Math.sin(a) * r };
}

function cisimleriGoster(S, w) {
    if (S.cisim === "yok") return;
    var n = S.oyuncular.length, i;
    for (i = 0; i < n; i++) {
        var o = S.oyuncular[i];
        if (!o.morph) continue;
        var cx, cy, cz, r;
        if (S.cisim === "plaza") { cx = S.cx; cy = S.gy; cz = S.cz; r = S.r0; }
        else { cx = S.sx; cy = S.sy + Math.sin(S.tick * 0.05 + i) * 0.15; cz = S.sz; r = S.r2; }
        var hp = halkaPos(S, i, n, r), px = cx + hp.x, pz = cz + hp.z;
        var yaw = bak(px, cy, pz, cx, cy, cz).yaw;
        try { w.displayMorph(o.morph, 2, px, cy, pz, yaw, 0, CONFIG.morphOlcek, null); } catch (e) {}
        o.px = px; o.py = cy; o.pz = pz;
        if (S.tick % 8 === i % 8) toz(w, px, cy + 1.9, pz, 0.2, 1.0, 0.3, 2);
    }
}

function doomGoster(S, w) {
    if (!S.doom) return;
    var d = S.doom;
    if (S.doomMorph) { try { w.displayMorph(S.doomMorph, 2, d.x, d.y, d.z, d.yaw, 0, CONFIG.doomOlcek, null); } catch (e) {} }
    else { for (var j = 0; j < 8; j++) toz(w, d.x + rnd(-0.4, 0.4), d.y + j * 0.3, d.z + rnd(-0.4, 0.4), 0.2, 0.9, 0.3, 1); }
    if (S.tick % 2 === 0) {
        var a = S.tick * 0.2;
        toz(w, d.x + Math.cos(a) * 0.9, d.y + 1 + Math.sin(S.tick * 0.1) * 0.8, d.z + Math.sin(a) * 0.9, 0.2, 1.0, 0.35, 1);
        fx(w, "happyVillager", d.x + rnd(-1, 1), d.y + rnd(0, 2.4), d.z + rnd(-1, 1), 1, 0, 0, 0, 0);
    }
}

// Evrenin ortasındaki makine
function makineCiz(S, w) {
    var m = S.mak;
    if (!m.on) return;
    m.spin += m.hiz;
    var i, j, k, a, x, z, L = m.L, cy = S.sy + 7;
    var pc = 8, Rp = 10, H = 14 * L;
    for (i = 0; i < pc; i++) {
        a = (i / pc) * TAU; x = S.sx + Math.cos(a) * Rp; z = S.sz + Math.sin(a) * Rp;
        for (var y = 0; y <= H; y += 1.4) toz(w, x, S.sy + y, z, m.c[0], m.c[1], m.c[2], 1);
        if (L > 0.35) toz(w, x, S.sy + H + 0.5, z, 1.0, 0.85, 0.2, 2);
        if (L > 0.7 && S.tick % 3 === 0) cizgi(w, x, S.sy + H, z, S.sx, cy, S.sz, 1.6, 0.3, 1.0, 0.5);
    }
    if (L > 0.3) {
        var radii = [8, 6, 4];
        for (k = 0; k < 3; k++) {
            var tx = m.spin * (0.7 + k * 0.5) + k, ty = m.spin * (0.4 + k * 0.3), n = 26 + k * 4;
            for (j = 0; j < n; j++) {
                var b = (j / n) * TAU, x1 = radii[k] * Math.cos(b), z1 = radii[k] * Math.sin(b);
                var y2 = -z1 * Math.sin(tx), z2 = z1 * Math.cos(tx);
                var x3 = x1 * Math.cos(ty) + z2 * Math.sin(ty), z3 = -x1 * Math.sin(ty) + z2 * Math.cos(ty);
                toz(w, S.sx + x3, cy + y2, S.sz + z3, 1.0, 0.8 - k * 0.1, 0.15, 1);
            }
        }
    }
    if (L > 0.55) {
        var cr = m.coreR * (1 + Math.sin(S.tick * 0.3) * 0.06);
        for (j = 0; j < 16; j++) {
            var u = rnd(-1, 1), aa = rnd(0, TAU), s = Math.sqrt(1 - u * u);
            toz(w, S.sx + cr * s * Math.cos(aa), cy + cr * u, S.sz + cr * s * Math.sin(aa), m.k[0], m.k[1], m.k[2], 1);
        }
        fx(w, "endRod", S.sx, cy, S.sz, 2, cr * 0.4, cr * 0.4, cr * 0.4, 0.01);
    }
}

// =====================================================================
//  SAHNELER
// =====================================================================
function sahneleriKur(S) {
    var cx = S.cx, cz = S.cz, gy = S.gy, sx = S.sx, sy = S.sy, sz = S.sz, SC = [sx, sy + 7, sz];
    function P(r, a, y) { return [cx + Math.cos(a) * r, y, cz + Math.sin(a) * r]; }
    function Q(r, a, y) { return [sx + Math.cos(a) * r, y, sz + Math.sin(a) * r]; }
    var R0 = S.r0, R2 = S.r2, sc = [];

    // ---- 1. SON GÜN --------------------------------------------------
    sc.push({
        shots: [lineS(P(30, 0.5, gy + 16), P(18, 0.9, gy + 8), [cx, gy + 4, cz], 170), orbitS(cx, gy + 3, cz, 16, 5, 1.0, 1.0, 170)],
        olaylar: [
            E(0, function (S, c) { baslik(S, c, "§4§lSEZON FİNALİ", "§7Küllerin Arasından", 15, 70, 20); muzikBaslat(S, c); ayrac(S, c, "SEZON FİNALİ", "dark_red"); }),
            E(30, function (S, c) { konus(S, c, "hasan", "Üç yıl... Bu şehrin sokak lambalarını üç yıldır ben yakıyorum. Bu gece, ilk kez yakmaya gerek kalmadı."); }),
            E(120, function (S, c) { konus(S, c, "hasan", "Işıklar kendiliğinden yandı. Sanki şehir, son kez güzel görünmek istiyordu."); }),
            E(210, function (S, c) { konus(S, c, "hasan", "Meydanda herkes oradaydı. Gülüşler, kavgalar, küçük sırlar... Üç yılın bütün hatıraları aynı yağmurun altındaydı."); }),
            E(290, function (S, c) { konus(S, c, "hasan", "Kimse bilmiyordu. Bu, son akşamdı."); })
        ],
        her: function (S, c, t, w) { yagmur(S, w, 14); muzikKutusu(S, c, t, 12, false); }
    });

    // ---- 2. SON AKŞAM ------------------------------------------------
    sc.push({
        shots: [lineS(P(14, 2.0, gy + 3), P(14, 2.4, gy + 28), [cx, gy + 60, cz], 200), orbitS(cx, gy + 30, cz, 15, -8, 2.4, -0.8, 160)],
        olaylar: [
            E(20, function (S, c) { konus(S, c, "cemal", "(telsiz) Tüm birimler merkeze. Gökyüzünün rengi... yanlış. Tekrar ediyorum, gökyüzü yanlış."); sesH(S, c, "block.note.pling", 1, 0.6); }),
            E(80, function (S, c) { konus(S, c, "ayse", "Hastane dolu ama kimse yaralı değil, Teknobex. Hepsi pencereden gökyüzüne bakıyor. Hiçbiri gözünü kırpmıyor."); }),
            E(150, function (S, c) { konus(S, c, "defne", "Abi, müzik kutum kendi kendine çalmaya başladı. Ben çevirmedim, yemin ederim."); }),
            E(220, function (S, c) { konus(S, c, "mikail", "Kandilleri yakın. Bu gece hepimizin ışığa ihtiyacı var."); }),
            E(290, function (S, c) { konus(S, c, "cemal", "Ayşe... Defne'yi yanından ayırma. Ne olursa olsun."); }),
            E(330, function (S, c) { konus(S, c, "ayse", "Ayırmam. Söz."); })
        ],
        her: function (S, c, t, w) {
            yagmur(S, w, 10); muzikKutusu(S, c, t, 12, false);
            var p = t / 360;
            for (var i = 0; i < 2 + p * 10; i++) fx(w, "happyVillager", cx + rnd(-40, 40), gy + rnd(30, 70), cz + rnd(-40, 40), 1, 0, 0, 0, 0);
            if (t % 3 === 0) toz(w, cx + rnd(-30, 30), gy + rnd(40, 75), cz + rnd(-30, 30), 0.2, 1.0, 0.4, 3);
        }
    });

    // ---- 3. YARIK ----------------------------------------------------
    sc.push({
        shots: [lineS(P(10, 1.0, gy + 2), P(9, 1.4, gy + 3), [cx, gy + 78, cz], 260)],
        titre: function (t) { return t > 100 ? Math.min(0.5, (t - 100) * 0.004) : 0; },
        olaylar: [
            E(20, function (S, c) { konus(S, c, "hasan", "Gökyüzü bir kumaş gibi yırtıldı. Ardından yeşil bir ışık sızdı. Ve tüm şehir, aynı anda nefesini tuttu."); sesH(S, c, "entity.lightning.thunder", 1, 0.6); }),
            E(100, function (S, c) { konus(S, c, "doom", "Üç yıl boyunca küçük oyuncaklarımla oynadım."); sesH(S, c, "entity.wither.ambient", 1, 0.5); }),
            E(150, function (S, c) {
                baslik(S, c, "§2§lGOD EMPEROR DOOM", "§7Evrenin Efendisi", 10, 60, 20);
                sesH(S, c, "entity.wither.spawn", 1, 0.7); sesH(S, c, "entity.enderdragon.growl", 1, 0.6);
                konus(S, c, "doom", "Üç yıl boyunca sokaklarınızda gezdim, hikâyelerinizi dinledim.");
            }),
            E(215, function (S, c) { konus(S, c, "doom", "Şimdi perdeyi kapatma vakti."); sesH(S, c, "entity.lightning.thunder", 1, 0.5); })
        ],
        her: function (S, c, t, w) {
            yagur_(S, w);
            var rr = 2 + 12 * easeIO(t / 260), rc = [cx, gy + 78, cz], j, a;
            for (j = 0; j < 36; j++) { a = (j / 36) * TAU + t * 0.04; toz(w, rc[0] + Math.cos(a) * rr, rc[1] + Math.sin(a) * rr * 0.4, rc[2] + Math.sin(a) * rr, 0.2, 1.0, 0.4, 1); }
            fx(w, "endRod", rc[0], rc[1], rc[2], 4, rr * 0.3, rr * 0.2, rr * 0.3, 0.02);
            if (t % 22 === 0) {
                var bx = cx + rnd(-20, 20), bz = cz + rnd(-20, 20);
                for (var h = gy + 78; h > gy; h -= 1.8) fx(w, "endRod", bx + rnd(-0.4, 0.4), h, bz + rnd(-0.4, 0.4), 1, 0, 0, 0, 0);
                fx(w, "hugeexplosion", bx, gy + 1, bz, 1, 0, 0, 0, 0);
                sesH(S, c, "entity.lightning.thunder", 1, rnd(0.6, 1.0));
            }
        }
    });

    // ---- 4. BOYUN EĞİN (ele geçirme) ----------------------------------
    sc.push({
        shots: [orbitS(cx, gy + 2.5, cz, 11, 0.5, 0.0, 1.6, 190), lineS(P(9, 0.5, gy + 3), P(32, 1.0, gy + 24), [cx, gy + 4, cz], 190)],
        titre: function (t) { return (t > 60 && t < 90) ? 0.25 : 0; },
        olaylar: [
            E(0, function (S, c) { S.doom = { x: cx, y: gy + 30, z: cz, yaw: 0 }; S.cisim = "plaza"; S.kontrol = true; sesH(S, c, "item.elytra.flying", 1, 0.6); }),
            E(20, function (S, c) { konus(S, c, "doom", "Diz çökün."); sesH(S, c, "entity.enderdragon.growl", 1, 0.5); }),
            E(70, function (S, c) { konus(S, c, "cemal", "Ben... bu şehrin komiseriyim. Hiçbir... sahte tanrının... önünde... eğilmem!"); }),
            E(120, function (S, c) { konus(S, c, "doom", "Direniş bir sanrıdır, Komiser. Rozetin bile titriyor."); }),
            E(170, function (S, c) { konus(S, c, "cemal", "Ayşe... Defne'yi al... ve kaç..."); sesH(S, c, "entity.player.hurt", 1, 0.6); }),
            E(220, function (S, c) { konus(S, c, "ayse", "Teknobex! Teknobex, bana bak! Gözlerini kapatma!"); }),
            E(270, function (S, c) { konus(S, c, "hasan", "Komiser Teknobex o gece rozetini son kez düzeltti. Sonra yüzünde tuhaf bir huzurla yere yığıldı."); sesH(S, c, "block.note.bass", 1, 0.5); }),
            E(335, function (S, c) { konus(S, c, "doom", "Gelin... Hepiniz benimsiniz artık."); })
        ],
        her: function (S, c, t, w) {
            yagmur(S, w, 10);
            if (S.doom.y > gy + 3) S.doom.y = lerp(gy + 30, gy + 3, easeIO(t / 80));
            S.doom.yaw = t * 2;
            if (t % 5 === 0 && t > 40) {
                for (var i = 0; i < S.oyuncular.length; i++) { var o = S.oyuncular[i]; if (o.px !== undefined) cizgi(w, S.doom.x, S.doom.y + 2, S.doom.z, o.px, o.py + 1.5, o.pz, 1.5, 0.2, 1.0, 0.35); }
            }
            for (var j = 0; j < 4; j++) fx(w, "happyVillager", cx + rnd(-R0, R0), gy + rnd(0, 3), cz + rnd(-R0, R0), 1, 0, 0, 0, 0);
        }
    });

    // ---- 5. SESSİZLİK -------------------------------------------------
    sc.push({
        shots: [orbitS(cx, gy + 2, cz, R0 + 3, 1.2, 2.0, 1.4, 200)],
        titre: function (t) { return t > 150 ? 0.3 : 0; },
        olaylar: [
            E(20, function (S, c) { konus(S, c, "hasan", "Kimse çığlık atmadı. Yalnızca yağmurun sesi vardı."); }),
            E(80, function (S, c) { konus(S, c, "defne", "Abi... neden kimse konuşmuyor? Abi?"); sesH(S, c, "block.note.bell", 1, 0.7); }),
            E(130, function (S, c) { konus(S, c, "doom", "Evrenin ortasına, benim makinemin başına götürüyorum sizi."); }),
            E(150, function (S, c) {
                S.cisim = "sahne"; S.kontrol = false;
                sesH(S, c, "block.portal.travel", 1, 0.6); sesH(S, c, "entity.endermen.teleport", 1, 0.5);
            })
        ],
        her: function (S, c, t, w) {
            yagmur(S, w, 8);
            if (S.doom) S.doom.yaw = t * 2;
            if (t > 120) {
                var rr = (t - 120) * 0.8;
                for (var j = 0; j < 40; j++) { var a = (j / 40) * TAU + t * 0.2; toz(w, cx + Math.cos(a) * rr, gy + 0.4 + (t - 120) * 0.1, cz + Math.sin(a) * rr, 0.6, 1.0, 0.6, 1); }
            }
            if (t === 150) fx(w, "fireworksSpark", S.cam.x, S.cam.y, S.cam.z, 80, 6, 3, 6, 0.3);
        }
    });

    // ---- 6. EVRENİN ORTASI --------------------------------------------
    sc.push({
        shots: [lineS([sx + 60, sy + 22, sz + 60], [sx + 30, sy + 14, sz + 30], SC, 300)],
        olaylar: [
            E(0, function (S, c) {
                baslik(S, c, "§8§lEVRENİN ORTASI", "§7Zaman burada durdu", 15, 70, 20);
                S.doom = { x: sx, y: sy + 3, z: sz, yaw: 0 }; S.mak.on = true; S.mak.L = 0.0;
                sesH(S, c, "ambient.cave", 1, 0.5);
            }),
            E(20, function (S, c) { konus(S, c, "hasan", "Bildiğimiz hiçbir yerde değildik. Ne gece vardı, ne gündüz. Yalnızca sonsuz bir boşluk... ve ortasında Doom."); }),
            E(110, function (S, c) { konus(S, c, "doom", "Burası evrenin tam ortası. Zamanın başladığı ve bitmesi gereken yer."); }),
            E(190, function (S, c) { konus(S, c, "orhan", "Bu... bu bir makine mi? Hayır... Bu devasa bir tetik! Neyi tetikliyor bu?"); }),
            E(250, function (S, c) { konus(S, c, "doom", "Her şeyi, mühendis. Her şeyi."); sesH(S, c, "entity.wither.ambient", 1, 0.5); })
        ],
        her: function (S, c, t, w) {
            for (var i = 0; i < 8; i++) fx(w, "endRod", S.cam.x + rnd(-60, 60), S.cam.y + rnd(-40, 40), S.cam.z + rnd(-60, 60), 1, 0, 0, 0, 0);
            S.mak.L = sinirla((t - 60) / 240, 0, 1) * 0.45;
            S.doom.yaw = t * 1.5;
            if (t > 60 && t % 24 === 0) sesH(S, c, "block.piston.extend", 1, 0.6);
        }
    });

    // ---- 7. MAKİNE ----------------------------------------------------
    sc.push({
        shots: [orbitS(sx, sy + 7, sz, 26, 8, 0, 1.6, 190), lineS([sx + 22, sy + 2, sz], [sx + 22, sy + 30, sz], SC, 190)],
        titre: function (t) { return t % 40 < 4 ? 0.12 : 0; },
        olaylar: [
            E(0, function (S, c) { baslik(S, c, "§a§lMAKİNE", "§7Sonun mimarı", 10, 60, 20); }),
            E(30, function (S, c) { konus(S, c, "doom", "Üç yıl önce bir kıvılcım olarak başladım. Şimdi bir ateş denizi oldum."); }),
            E(110, function (S, c) { konus(S, c, "orhan", "Kızım... Ali Kerem... Eğer bir gün bunu görürsen, bu makineyi asla çalıştırma. Beni affet..."); sesH(S, c, "block.note.bell", 1, 0.6); }),
            E(200, function (S, c) { konus(S, c, "hasan", "Makine yükselirken, evrenin sessizliği de yükseldi."); }),
            E(280, function (S, c) { konus(S, c, "doom", "Mükemmel. Şimdi yakıtını bağlayalım."); })
        ],
        her: function (S, c, t, w) {
            S.mak.L = 0.45 + 0.55 * easeIO(t / 300);
            S.mak.coreR = 1.5 + 1.2 * easeIO(t / 380);
            S.doom.yaw = t * 1.5;
            if (t % 20 === 0) sesH(S, c, "block.anvil.use", 1, rnd(0.5, 0.8));
            if (t % 33 === 0) sesH(S, c, "block.piston.contract", 1, 0.5);
        }
    });

    // ---- 8. PRANGA ----------------------------------------------------
    sc.push({
        shots: [orbitS(sx, sy + 3, sz, R2 + 9, 2, 0.5, -1.2, 150), lineS(Q(R2 + 3, 1.0, sy + 1.5), Q(R2 - 4, 1.0, sy + 3), SC, 150)],
        olaylar: [
            E(0, function (S, c) { S.kontrol = true; }),
            E(20, function (S, c) { konus(S, c, "doom", "Her ruh bir damla yakıt. Her hatıra bir kıvılcım."); sesH(S, c, "block.beacon.activate", 1, 0.5); }),
            E(90, function (S, c) { konus(S, c, "ayse", "Korkma Defne. Gözlerini kapat... ben buradayım."); }),
            E(150, function (S, c) { konus(S, c, "defne", "Abi, müzik kutusu durdu... Ama ben şarkıyı hâlâ hatırlıyorum."); }),
            E(220, function (S, c) { konus(S, c, "hasan", "O an anladım: Bu makine yalnızca bedenleri değil, şarkıları da yutacaktı."); })
        ],
        her: function (S, c, t, w) {
            muzikKutusu(S, c, t, 16, true);
            S.doom.yaw = t * 1.5;
            for (var i = 0; i < S.oyuncular.length; i++) {
                var o = S.oyuncular[i];
                if (o.px === undefined) continue;
                if (t % 3 === 0) cizgi(w, o.px, o.py + 1.4, o.pz, sx, sy + 7, sz, 1.8, 0.1, 0.6, 0.25);
                var f = ((t * 0.035) + i * 0.137) % 1;
                toz(w, lerp(o.px, sx, f), lerp(o.py + 1.4, sy + 7, f), lerp(o.pz, sz, f), 0.5, 1.0, 0.6, 2);
            }
            S.mak.coreR = 2.7 + 0.8 * easeIO(t / 300);
        }
    });

    // ---- 9. VEDA ------------------------------------------------------
    sc.push({
        shots: [orbitS(sx, sy + 3, sz, R2 + 6, 3, 2.0, -0.9, 420)],
        olaylar: [
            E(20, function (S, c) { ayrac(S, c, "SON SÖZLER", "gray"); konus(S, c, "mikail", "Allah'ım', eğer bu son gecemizse... Bu şehri, bu insanları ve küçük kandillerini bağışla."); }),
            E(110, function (S, c) { konus(S, c, "ayse", "Sevgili şehir... Seninle çok güldüm, çok ağladım. Bir gün biri bu hastanede hâlâ ışıkların yandığını görürse, beni orada arasın."); }),
            E(210, function (S, c) { konus(S, c, "cemal", "(telsiz kaydı #1073) Eğer bunu duyan biri varsa... Biz buradaydık. Savaştık. Ve sevdik."); sesH(S, c, "block.note.pling", 1, 0.5); }),
            E(300, function (S, c) { konus(S, c, "defne", "Ben korkmuyorum. Çünkü hepiniz yanımdasınız."); }),
            E(370, function (S, c) { konus(S, c, "hasan", "Fener söndü... Fakat bu kez söndüren ben değildim."); sesH(S, c, "block.fire.extinguish", 1, 0.6); })
        ],
        her: function (S, c, t, w) {
            muzikKutusu(S, c, t, 20, true);
            S.doom.yaw = t * 1.0;
            for (var i = 0; i < 6; i++) fx(w, "snowshovel", S.cam.x + rnd(-10, 10), S.cam.y + rnd(0, 8), S.cam.z + rnd(-10, 10), 1, 0, -0.05, 0, 0.01);
            S.mak.coreR = 3.5 + 0.2 * Math.sin(t * 0.1);
        }
    });

    // ---- 10. TANRI GÜCÜ -----------------------------------------------
    sc.push({
        shots: [lineS([sx + 30, sy + 4, sz], [sx + 55, sy + 40, sz + 10], [sx, sy + 16, sz], 420)],
        titre: function (t) { return Math.min(0.35, t * 0.001); },
        olaylar: [
            E(0, function (S, c) { S.kontrol = false; }),
            E(30, function (S, c) { konus(S, c, "doom", "Binlerce tanrı tapınaklarında bana itaat etti. Onların gücünü yuttum, tapınaklarını küle çevirdim."); }),
            E(40, function (S, c) { baslik(S, c, "§e§lTANRI GÜCÜ", "§7Mutlak iradenin sonu", 10, 70, 20); sesH(S, c, "block.beacon.power_select", 1, 0.5); }),
            E(120, function (S, c) { konus(S, c, "doom", "Şimdi, bütün yenilmez gücüm... bu makineye akıyor."); sesH(S, c, "entity.enderdragon.growl", 1, 0.5); }),
            E(200, function (S, c) { konus(S, c, "orhan", "Hayır! Çekirdek taşacak! Bu güç bir evreni bile—"); }),
            E(250, function (S, c) { konus(S, c, "doom", "Evet, mühendis. Bir evreni bile."); }),
            E(330, function (S, c) { konus(S, c, "doom", "Üç yılın sonu. Perdeyi kapatıyorum."); sesH(S, c, "entity.lightning.thunder", 1, 0.5); })
        ],
        her: function (S, c, t, w) {
            var up = easeIO(t / 120), d = S.doom;
            d.y = lerp(sy + 3, sy + 17, up); d.yaw = t * 1.0;
            var i, a;
            for (i = 0; i < 8; i++) {
                a = (i / 8) * TAU;
                var gx = sx + Math.cos(a) * 28, gz = sz + Math.sin(a) * 28;
                if (t % 2 === 0) cizgi(w, gx, sy + 45, gz, d.x, d.y + 2, d.z, 2.2, 1.0, 0.85, 0.2);
            }
            if (t > 100) { cizgi(w, d.x, d.y + 1, d.z, sx, sy + 7, sz, 1.0, 0.9, 1.0, 0.7); fx(w, "endRod", d.x, d.y + 1, d.z, 4, 0.4, 0.4, 0.4, 0.05); }
            var rr = 3 + (t / 420) * 24;
            for (i = 0; i < 48; i++) { a = (i / 48) * TAU - t * 0.06; toz(w, sx + Math.cos(a) * rr, sy + 0.3, sz + Math.sin(a) * rr, 1.0, 0.85, 0.2, 1); }
            S.mak.coreR = 3.7 + 3.0 * easeIO(t / 420);
            S.mak.hiz = 0.03 + 0.05 * (t / 420);
            S.mak.k = [1.0, 1.0, 0.6];
            if (t % 40 === 0) sesH(S, c, "block.beacon.ambient", 1, 0.6);
        }
    });

    // ---- 11. SEZON BİTTİ (aşırı yüklenme) ------------------------------
    sc.push({
        shots: [orbitS(sx, sy + 7, sz, 22, 6, 0, 3.0, 300)],
        titre: function (t) { return 0.15 + t * 0.003; },
        olaylar: [
            E(20, function (S, c) { konus(S, c, "hasan", "Makine, uyuyan bir canavar gibi nefes aldı. Sonra bağırdı."); sesH(S, c, "entity.wither.spawn", 1, 0.5); }),
            E(100, function (S, c) { baslik(S, c, "§c§l3", "", 0, 22, 0); sesH(S, c, "block.note.pling", 1, 0.8); }),
            E(140, function (S, c) { baslik(S, c, "§c§l2", "", 0, 22, 0); sesH(S, c, "block.note.pling", 1, 1.0); }),
            E(180, function (S, c) { baslik(S, c, "§4§l1", "", 0, 22, 0); sesH(S, c, "block.note.pling", 1, 1.3); }),
            E(215, function (S, c) { konus(S, c, "doom", "Evren Yok Oldu..."); sesH(S, c, "entity.enderdragon.growl", 1, 0.5); }),
            E(230, function (S, c) { baslik(S, c, "§4§l0", "", 0, 50, 10); sesH(S, c, "entity.generic.explode", 1, 0.5); })
        ],
        her: function (S, c, t, w) {
            S.mak.hiz = 0.08 + t * 0.0015;
            S.mak.coreR = 6.7 + t * 0.015;
            S.mak.k = [1.0, 1.0, 1.0];
            var i, a, len;
            for (i = 0; i < 6; i++) {
                a = rnd(0, TAU); len = rnd(6, 30);
                var el = rnd(-1, 1);
                cizgi(w, sx, sy + 7, sz, sx + Math.cos(a) * len, sy + 7 + el * len * 0.5, sz + Math.sin(a) * len, 2.0, 0.7, 0.2, 1.0);
            }
            if (t % 18 === 0) fx(w, "fireworksSpark", sx, sy + 7, sz, 30, 6, 6, 6, 0.25);
            if (t % 30 === 0) sesH(S, c, "entity.lightning.thunder", 1, rnd(0.5, 0.9));
        }
    });

    // ---- 12. YIKIM ----------------------------------------------------
    sc.push({
        shots: [lineS([sx + 14, sy + 6, sz], [sx + 95, sy + 32, sz + 10], SC, 260)],
        titre: function (t) { return t < 200 ? 0.6 : 0.2; },
        olaylar: [
            E(10, function (S, c) { S.cisim = "yok"; sesH(S, c, "entity.generic.explode", 1, 0.5); sesH(S, c, "entity.lightning.thunder", 1, 0.5); }),
            E(60, function (S, c) { konus(S, c, "hasan", "Önce ışık geldi. Sonra ses. Sonra hiçbir şey."); }),
            E(120, function (S, c) {
                for (var i = 0; i < S.oyuncular.length; i++) { var pl = oyuncuAl(c, S.oyuncular[i].ad); if (pl) iksir(pl, "blindness", 1200, 0); }
            })
        ],
        her: function (S, c, t, w) {
            var R = t * 1.15, i;
            S.mak.L = Math.max(0, 1 - t / 60); S.mak.coreR = 7 + t * 0.4;
            if (t > 20) S.doom = null;
            for (i = 0; i < 90; i++) {
                var u = rnd(-1, 1), a = rnd(0, TAU), s = Math.sqrt(1 - u * u);
                var x = sx + R * s * Math.cos(a), y = sy + 7 + R * u, z = sz + R * s * Math.sin(a);
                if (i % 3 === 0) fx(w, "cloud", x, y, z, 1, 0, 0, 0, 0.05); else toz(w, x, y, z, 1.0, 0.95, 0.8, 1);
            }
            for (i = 0; i < 3; i++) fx(w, "hugeexplosion", sx + rnd(-R, R) * 0.6, sy + 7 + rnd(-R, R) * 0.6, sz + rnd(-R, R) * 0.6, 1, 0, 0, 0, 0);
            if (t % 10 === 0) sesH(S, c, "entity.generic.explode", 1, rnd(0.5, 0.8));
        }
    });

    // ---- 13. KÜLLERİN ARASINDAN (epilog) -------------------------------
    sc.push({
        shots: [lineS([sx, sy + 7, sz + 20], [sx, sy + 7, sz + 20], [sx, sy + 7, sz], 400)],
        olaylar: [
            E(0, function (S, c) { S.mak.on = false; muzikDurdur(S, c); }),
            E(20, function (S, c) { baslik(S, c, "§4§l3 YIL", "§7Bir şehir, bir hikâye", 15, 55, 20); }),
            E(100, function (S, c) { konus(S, c, "hasan", "Bazı hikâyeler biter. Ama bir fener, külleri bile aydınlatır."); }),
            E(170, function (S, c) { baslik(S, c, "§f§lSEZON SONA ERDİ", "§8Bizimle olduğunuz için teşekkürler", 15, 70, 25); }),
            E(230, function (S, c) { ayrac(S, c, "YENİ SEZON YAKINDA", "yellow"); sesH(S, c, "block.note.chime", 1, 1.0); }),
            E(250, function (S, c) { konus(S, c, "kara", "Her cinayetin bir sahibi vardır. Ben de bu sessizliğin sahibini bulacağım."); }),
            E(290, function (S, c) { konus(S, c, "zehra", "Bu sonu gördüm. Ama ardından gelenleri de gördüm. Hazır olun."); }),
            E(330, function (S, c) { konus(S, c, "lale", "Küllerin arasında bir müzik kutusu buldum... Hâlâ çalıyor."); sesH(S, c, "block.note.bell", 1, 1.0); }),
            E(350, function (S, c) { baslik(S, c, "§e§lYENİ SEZON", "§7Küllerin Arasından", 15, 60, 25); sesH(S, c, "item.totem.use", 1, 1.0); })
        ],
        her: function (S, c, t, w) {
            if (t > 230) muzikKutusu(S, c, t, 14, false);
        }
    });

    for (var i = 0; i < sc.length; i++) {
        var n = 0;
        for (var j = 0; j < sc[i].shots.length; j++) n += sc[i].shots[j].N;
        sc[i].N = n;
    }
    return sc;
}
function yagur_(S, w) { yagmur(S, w, 8); }

// =====================================================================
//  YÖNETMEN
// =====================================================================
function herkesiAl(c, w) {
    var out = [], L = null, i;
    try { L = c.getServer().getAllPlayers(); } catch (e) {}
    if (!L) { try { L = w.getPlayers(); } catch (e2) {} }
    if (!L) return out;
    try {
        var n = (typeof L.size === "function") ? L.size() : L.length;
        for (i = 0; i < n; i++) out.push(typeof L.get === "function" ? L.get(i) : L[i]);
    } catch (e3) {}
    return out;
}

function geriDon(ctx, S, kickle) {
    var w = null;
    try { w = ctx.getWorld(); } catch (e0) {}
    for (var i = 0; i < S.oyuncular.length; i++) {
        var o = S.oyuncular[i], pl = oyuncuAl(ctx, o.ad);
        if (!pl) continue;
        iksirKaldir(pl, "blindness");
        gameModeKoy(ctx, pl, o.gm);
        try { if (typeof pl.setVelocity === "function") pl.setVelocity(0, 0, 0); } catch (e1) {}
        try { pl.setPosition(o.x, o.y, o.z); pl.setRotations(o.pitch, o.yaw, o.yaw); } catch (e2) {}
        try { pl.closeUI(); } catch (e3) {}
    }
    muzikDurdur(S, ctx);
    if (S.atmosfer) {
        runCmd(ctx, "weather clear");
        runCmd(ctx, "time set 1000");
        runCmd(ctx, "gamerule doDaylightCycle true");
    }
    setStr("final_tok", "0");
    if (kickle) {
        for (var k = 0; k < S.oyuncular.length; k++) runCmd(ctx, "kick " + S.oyuncular[k].ad + " " + CONFIG.kickMesaj);
    }
}

function finalBaslat(c, test) {
    var onceki = getStr("final_tok"), ts = Number(getStr("final_ts")) || 0;
    var sub = null;
    try { sub = c.getSubject(); } catch (e0) {}
    if (onceki && onceki !== "0" && (nowMs() - ts) < CONFIG.kilitSureMs) {
        if (sub && (!sub.isPlayer || sub.isPlayer()) && (muafMi(pName(sub)) || test)) mesajGonder(sub, "§c[Sezon Finali] Final zaten çalışıyor. Durdurmak için 'iptal', takılıysa 'sifirla' çalıştır.");
        return;
    }
    var w = c.getWorld();
    var tum = herkesiAl(c, w), hedef = [], i;
    if (test) { if (sub) hedef.push(sub); }
    else for (i = 0; i < tum.length; i++) if (!muafMi(pName(tum[i]))) hedef.push(tum[i]);
    if (hedef.length === 0) {
        if (sub) mesajGonder(sub, "§c[Sezon Finali] Finali izleyecek oyuncu bulunamadı.");
        return;
    }

    // Doom oyuncusu & merkez
    var doomP = null;
    try { doomP = c.getServer().getPlayer(CONFIG.doomOyuncu); } catch (e1) {}
    var cen = CONFIG.merkez;
    if (!cen) { var ref = doomP || sub || hedef[0]; cen = pozAl(ref); }
    var gy = zeminY(w, cen.x, cen.z, cen.y);

    var doomMorph = null;
    try { if (CONFIG.doomMorph) doomMorph = mappet.createMorph(CONFIG.doomMorph); } catch (e2) {}
    if (!doomMorph && doomP) { try { doomMorph = doomP.getMorph(); } catch (e3) {} }

    var tok = String(Math.floor(Math.random() * 900000) + 100000);
    var S = {
        tok: tok, sel: selectorUret(test, test && sub ? pName(sub) : ""), test: test,
        cx: cen.x, cz: cen.z, gy: gy, sx: cen.x, sz: cen.z, sy: Math.min(gy + CONFIG.sahneYuk, 190),
        r0: Math.max(6, hedef.length * 0.45), r2: Math.max(14, hedef.length * 0.5),
        oyuncular: [], si: 0, st: 0, tick: 0, spin: 0, cisim: "yok", kontrol: false,
        doom: null, doomMorph: doomMorph, atmosfer: CONFIG.atmosfer,
        mak: { on: false, L: 0, spin: 0, hiz: 0.03, coreR: 1.5, c: [0.25, 0.85, 0.35], k: [0.3, 1.0, 0.5] },
        cam: { x: cen.x, y: gy + 10, z: cen.z, yaw: 0, pitch: 0 }
    };

    for (i = 0; i < hedef.length; i++) {
        var p = hedef[i], po = pozAl(p), gm = gameModeAl(p), mo = null;
        if (gm === 3) gm = 0;
        try { mo = p.getMorph(); } catch (e4) {}
        S.oyuncular.push({ ad: pName(p), x: po.x, y: po.y, z: po.z, yaw: yawAl(p), pitch: pitchAl(p), gm: gm, morph: mo });
    }
    S.sahneler = sahneleriKur(S);

    setStr("final_tok", tok);
    setStr("final_ts", String(nowMs()));

    if (S.atmosfer) {
        runCmd(c, "weather thunder 100000");
        runCmd(c, "time set 18000");
        runCmd(c, "gamerule doDaylightCycle false");
    }
    for (i = 0; i < hedef.length; i++) {
        gameModeKoy(c, hedef[i], 3);
        try { hedef[i].openUI(barUI(c)); } catch (e5) {}
    }
    if (sub && (muafMi(pName(sub)) || test)) mesajGonder(sub, "§a[Sezon Finali] " + (test ? "Deneme" : S.oyuncular.length + " oyuncuda") + " başlatıldı. Durdurmak için 'iptal'.");

    c.scheduleScript(1, function dongu(ctx) {
        try {
            if (getStr("final_tok") !== S.tok) { geriDon(ctx, S, false); return; }
            var sc = S.sahneler[S.si];
            if (!sc) { geriDon(ctx, S, CONFIG.sonundaKick && !S.test); return; }
            var ww = ctx.getWorld();

            for (var e = 0; e < sc.olaylar.length; e++) if (sc.olaylar[e].t === S.st) { try { sc.olaylar[e].f(S, ctx); } catch (ee) {} }

            var cam = kameraSec(sc, S.st);
            var amp = sc.titre ? sc.titre(S.st) : 0;
            if (amp > 0) { cam.x += rnd(-amp, amp); cam.y += rnd(-amp, amp); cam.z += rnd(-amp, amp); cam.yaw += rnd(-amp, amp) * 3; cam.pitch += rnd(-amp, amp) * 2; }
            S.cam = cam;

            for (var i = 0; i < S.oyuncular.length; i++) {
                var pl = oyuncuAl(ctx, S.oyuncular[i].ad);
                if (pl) kameraKoy(ctx, pl, cam, S.tick === 0);
            }

            if (sc.her) { try { sc.her(S, ctx, S.st, ww); } catch (eh) {} }
            cisimleriGoster(S, ww);
            doomGoster(S, ww);
            makineCiz(S, ww);

            S.st++; S.tick++;
            if (S.st >= sc.N) { S.si++; S.st = 0; }
            ctx.scheduleScript(1, dongu);
        } catch (err) {
            try { runCmd(ctx, "tellraw " + S.sel + " " + JSON.stringify({ text: "[Sezon Finali] Hata: " + err, color: "red" })); } catch (x2) {}
            geriDon(ctx, S, false);
        }
    });
}

// =====================================================================
//  TETİKLEYİCİLER
// =====================================================================
function main(c) { finalBaslat(c, false); }
function herkes(c) { finalBaslat(c, false); }
function deneme(c) { finalBaslat(c, true); }

function iptal(c) {
    setStr("final_tok", "0");
    try {
        var s = c.getSubject();
        if (s) mesajGonder(s, "§e[Sezon Finali] İptal edildi. Oyuncular bir sonraki tick'te eski yerlerine döner.");
    } catch (e) {}
}
function sifirla(c) {
    setStr("final_tok", "0");
    setStr("final_ts", "0");
    try { var s = c.getSubject(); if (s) mesajGonder(s, "§e[Sezon Finali] Kilit sıfırlandı."); } catch (e) {}
}