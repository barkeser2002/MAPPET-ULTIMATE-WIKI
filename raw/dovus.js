// =====================================================================
//  EZOIC — EPİK DÖVÜŞ ANİMASYONU  (Mappet 1.12.2 Script)
// =====================================================================
//  KULLANIM:
//   1) Bir oyuncuya BAK (veya item'in "Interact With Entity" olayına bağla)
//   2) Scripti çalıştır -> main
//
//  DÖVÜŞ SENARYOSU (~22 sn + bayılma):
//   1. Gerilim: iki taraf birbirini kolaçan eder
//   2. Hedef oyuncu Ezoic'e yumruk atar -> Ezoic kolunu yakalar, geri iter
//   3. Hedef uçan tekmeyle Ezoic'i yere serer
//   4. Hedef ezmeye gelir -> Ezoic yuvarlanıp kalkar (comeback)
//   5. Ezoic: karın yumruğu -> kroşe -> uppercut -> havada dönerek tekme
//   6. Hedef yere çakılır, kalkmaya çalışır
//   7. Ezoic şarj olur, yıldırımlı son yumruk -> K.O.
//   8. Hedef bayılır (yıldızlar), Ezoic kazanır
//
//  İPTAL: iptal fonksiyonunu çalıştır (herkes serbest kalır)
// =====================================================================

var CONFIG = {
    sahip:          "Ezoic",    // Sadece bu oyuncu başlatabilir ("" = herkes)
    menzil:         12,         // Hedef arama menzili
    bayilmaTick:    200,        // Hedef kaç tick bayılı kalsın (200 = 10 sn)
    gercekHasar:    0,          // Her vuruşta verilecek gerçek hasar (0 = yok)
    sesCarpani:     1.0,
    sarsinti:       true,       // Vuruşlarda ekran sarsıntısı
    konusma:        true,       // Dövüş sırasında repliklerle konuşsunlar
    yerPozAy:       -13.5,      // Yatma pozunda gövdeyi yere indirme (px)
    gerekliAlan:    0.45        // Boş alan oranı bunun altındaysa dövüş iptal
};

var TE = 440;   // Ezoic'in serbest kalma anı (tick)

var UZUV_SIRASI = ["anchor", "body", "head", "left_arm", "right_arm", "left_leg", "right_leg",
    "bodywear", "left_armwear", "right_armwear", "left_legwear", "right_legwear", "outer"];
var ALEX_P = {
    anchor: [0, 16, 0], body: [0, 8, 0], head: [0, 8, 0],
    left_arm: [5.5, -2, 0], right_arm: [-5.5, -2, 0], left_leg: [2, -12, 0], right_leg: [-2, -12, 0],
    bodywear: [0, -6, 0], left_armwear: [0, -4, 0], right_armwear: [0, -4, 0],
    left_legwear: [0, -6, 0], right_legwear: [0, -6, 0], outer: [0, 4, 0]
};
var PARAMETRELER = ["tb", "ay", "arx", "ary", "arz", "bx", "by", "bz", "hx", "hy", "hz",
    "rax", "ray", "raz", "lax", "lay", "laz", "rlx", "rly", "rlz", "llx", "lly", "llz"];

// =====================================================================
//  GENEL YARDIMCILAR
// =====================================================================
function nowMs() { try { return Number(java.lang.System.currentTimeMillis()); } catch (e) { return Date.now(); } }
function N(v) { return Number(v); }
function pName(p) { try { return String(p.getName()); } catch (e) { return ""; } }
function sinirla(v, a, b) { return Math.max(a, Math.min(b, v)); }
function lerp(a, b, t) { return a + (b - a) * t; }
function rnd(a, b) { return a + Math.random() * (b - a); }
function yumusat(t) { t = sinirla(t, 0, 1); return t * t * (3 - 2 * t); }
function hata(e) { try { mappet.getLogger().error("Dovus: " + e); } catch (x) {} }
function gs(s, k) { try { var v = s.getString(k); return (v === null || v === undefined) ? "" : String(v); } catch (e) { return ""; } }
function gn(s, k) { try { var v = Number(s.getNumber(k)); return isNaN(v) ? 0 : v; } catch (e) { return 0; } }

function runCmd(c, k) {
    if (!k) return;
    try { if (c && typeof c.executeCommand === "function") { c.executeCommand(k); return; } } catch (e1) {}
    try { if (c && typeof c.getServer === "function") { var s = c.getServer(); if (s && typeof s.executeCommand === "function") s.executeCommand(k); } } catch (e2) {}
}
function pos(e) { var q = e.getPosition(); return { x: N(q.x), y: N(q.y), z: N(q.z) }; }
function yawAl(p) { try { var v = N(p.getYaw()); if (!isNaN(v)) return v; } catch (e) {} return 0; }
function pitchAl(p) { try { var v = N(p.getPitch()); if (!isNaN(v)) return v; } catch (e) {} return 0; }

function oyuncuAl(ctx, ad) {
    try { var srv = ctx.getServer(); if (srv && ad) { var pl = srv.getPlayer(ad); if (pl) return pl; } } catch (e) {}
    try { var sb = ctx.getSubject(); if (sb && pName(sb) === ad) return sb; } catch (e2) {}
    return null;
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
function ses(S, id, x, y, z, v, pt) {
    if (!S.w || !id) return;
    try { S.w.playSound("minecraft:" + id, x, y, z, v * CONFIG.sesCarpani, pt); } catch (e) {}
}
function iksir(e, ad, sure, seviye) {
    try { var pt = mappet.getPotion(ad); if (pt) e.applyPotion(pt, sure, seviye, false); } catch (ex) {}
}
function iksirKaldir(e, ad) {
    try { var pt = mappet.getPotion(ad); if (pt && e.hasPotion(pt)) e.removePotion(pt); } catch (ex) {}
}

// halka / küre / çizgi parçacık şekilleri
function halkaY(w, n, cx, cy, cz, r, adet, a0) {
    for (var i = 0; i < adet; i++) { var a = a0 + i * 6.2832 / adet; fx(w, n, cx + Math.cos(a) * r, cy, cz + Math.sin(a) * r, 1, 0, 0, 0, 0); }
}
function halkaDik(w, n, cx, cy, cz, r, adet, nx, nz) {
    var l = Math.sqrt(nx * nx + nz * nz) || 1, rx = -nz / l, rz = nx / l;
    for (var i = 0; i < adet; i++) {
        var a = i * 6.2832 / adet;
        fx(w, n, cx + rx * Math.cos(a) * r, cy + Math.sin(a) * r, cz + rz * Math.cos(a) * r, 1, 0, 0, 0, 0);
    }
}
function kureFx(w, n, cx, cy, cz, r, adet) {
    for (var i = 0; i < adet; i++) {
        var u = rnd(-1, 1), a = rnd(0, 6.2832), s = Math.sqrt(1 - u * u);
        fx(w, n, cx + r * s * Math.cos(a), cy + r * u, cz + r * s * Math.sin(a), 1, 0, 0, 0, 0);
    }
}
function cizgi(w, n, x1, y1, z1, x2, y2, z2, adim) {
    var dx = x2 - x1, dy = y2 - y1, dz = z2 - z1, L = Math.sqrt(dx * dx + dy * dy + dz * dz);
    var k = Math.max(1, Math.min(50, Math.floor(L / adim)));
    for (var i = 0; i <= k; i++) { var f = i / k; fx(w, n, x1 + dx * f, y1 + dy * f, z1 + dz * f, 1, 0, 0, 0, 0); }
}
function catlak(S, cx, cy, cz, adet, uzun) {
    for (var k = 0; k < adet; k++) {
        var a = rnd(0, 6.2832), L = rnd(uzun * 0.4, uzun), steps = Math.floor(L / 0.5);
        for (var j = 1; j <= steps; j++) toz(S.w, cx + Math.cos(a) * j * 0.5 + rnd(-0.1, 0.1), cy + 0.05, cz + Math.sin(a) * j * 0.5 + rnd(-0.1, 0.1), 0.12, 0.1, 0.1, 1);
    }
}

// =====================================================================
//  CUSTOMPOSE ALTYAPISI  (dans / dodge scriptlerinden)
// =====================================================================
function eslestir(s, bas) {
    var d = 0, tirnak = false;
    for (var i = bas; i < s.length; i++) {
        var ch = s.charAt(i);
        if (tirnak) { if (ch === "\\") i++; else if (ch === "\"") tirnak = false; continue; }
        if (ch === "\"") { tirnak = true; continue; }
        if (ch === "{") d++; else if (ch === "}") { d--; if (d === 0) return i; }
    }
    return -1;
}
function ustSeviyeBol(g) {
    var out = [], d = 0, tirnak = false, bas = 0;
    for (var i = 0; i < g.length; i++) {
        var ch = g.charAt(i);
        if (tirnak) { if (ch === "\\") i++; else if (ch === "\"") tirnak = false; continue; }
        if (ch === "\"") { tirnak = true; continue; }
        if (ch === "[" || ch === "{") d++; else if (ch === "]" || ch === "}") d--;
        else if (ch === "," && d === 0) { out.push(g.substring(bas, i)); bas = i + 1; }
    }
    if (bas < g.length) out.push(g.substring(bas));
    return out;
}
function sayiDizisi(s) {
    var a = String(s).split(","), o = [];
    for (var i = 0; i < a.length; i++) o.push(parseFloat(String(a[i]).replace(/[fFdD\s]/g, "")));
    return o;
}
function uzuvAyristir(ad, govde) {
    var parcalar = ustSeviyeBol(govde), u = { ad: ad, p: null, r: null, s: null, ek: [] };
    for (var i = 0; i < parcalar.length; i++) {
        var pc = parcalar[i].replace(/^\s+|\s+$/g, ""), kolon = pc.indexOf(":");
        if (kolon < 0 || pc === "") continue;
        var an = pc.substring(0, kolon), dg = pc.substring(kolon + 1);
        if (an === "P" && dg.charAt(0) === "[") u.p = sayiDizisi(dg.substring(1, dg.length - 1));
        else if (an === "R" && dg.charAt(0) === "[") u.r = sayiDizisi(dg.substring(1, dg.length - 1));
        else if (an === "S" && dg.charAt(0) === "[") u.s = sayiDizisi(dg.substring(1, dg.length - 1));
        else u.ek.push(pc);
    }
    return u;
}
function poseAyir(snbt) {
    var ci = snbt.indexOf("CustomPose:{");
    if (ci < 0) return null;
    var ac = ci + "CustomPose:".length, kp = eslestir(snbt, ac);
    if (kp < 0) return null;
    var ic = snbt.substring(ac + 1, kp), sm = /Size:\[[^\]]*\]/.exec(ic);
    var sonuc = { once: snbt.substring(0, ci), sonra: snbt.substring(kp + 1), size: sm ? sm[0].substring(5) : "[0.6f,1.8f,0.6f]", limbler: [], virgul: false };
    var pi = ic.indexOf("Poses:{");
    if (pi < 0) return sonuc;
    var pac = pi + "Poses:".length, pkp = eslestir(ic, pac);
    if (pkp < 0) return sonuc;
    var pic = ic.substring(pac + 1, pkp), i = 0;
    while (i < pic.length) {
        var kolon = pic.indexOf(":", i);
        if (kolon < 0) break;
        var ad = pic.substring(i, kolon).replace(/^[\s,]+|\s+$/g, ""), acik = pic.indexOf("{", kolon);
        if (acik < 0) break;
        var kapa = eslestir(pic, acik);
        if (kapa < 0) break;
        sonuc.limbler.push(uzuvAyristir(ad, pic.substring(acik + 1, kapa)));
        i = kapa + 1;
    }
    return sonuc;
}
function varsayilanBaz(snbt) {
    var mm = /Name:"([^"]*)"/.exec(snbt), model = mm ? String(mm[1]).toLowerCase() : "";
    var armX = model.indexOf("steve") >= 0 ? 6 : 5.5, limbler = [];
    for (var i = 0; i < UZUV_SIRASI.length; i++) {
        var ad = UZUV_SIRASI[i], p = ALEX_P[ad].slice();
        if (ad === "left_arm") p[0] = armX;
        if (ad === "right_arm") p[0] = -armX;
        limbler.push({ ad: ad, p: p, r: null, s: null, ek: ad === "anchor" ? ["C:16777215"] : [] });
    }
    var icerik = snbt.length > 2 ? snbt.substring(1) : "}";
    return { once: "{", sonra: icerik, size: "[0.6f,1.8f,0.6f]", limbler: limbler, virgul: icerik.charAt(0) !== "}" };
}
function tabanHazirla(snbt) {
    var a = poseAyir(snbt);
    if (a === null || a.limbler.length === 0) return varsayilanBaz(snbt);
    return a;
}
function bosPoz() { var o = {}; for (var i = 0; i < PARAMETRELER.length; i++) o[PARAMETRELER[i]] = 0; o.tb = 1; return o; }
function pozKarisim(a, b, k) {
    var o = {};
    for (var i = 0; i < PARAMETRELER.length; i++) { var n = PARAMETRELER[i]; o[n] = a[n] + (b[n] - a[n]) * k; }
    return o;
}
function sayilar(a) {
    var s = [];
    for (var i = 0; i < a.length; i++) s.push((Math.round(a[i] * 4) / 4 + 0).toFixed(2) + "f");
    return s.join(",");
}
function uzuvDonusum(P) {
    return {
        anchor:    { x: P.arx,  y: P.ary,  z: P.arz,  sabit: false },
        body:      { x: P.bx,   y: P.by,   z: P.bz,   sabit: false },
        head:      { x: P.hx,   y: P.hy,   z: P.hz,   sabit: false },
        right_arm: { x: -P.rax, y: P.ray,  z: P.raz,  sabit: true },
        left_arm:  { x: -P.lax, y: P.lay,  z: -P.laz, sabit: true },
        right_leg: { x: -P.rlx, y: P.rly,  z: P.rlz,  sabit: true },
        left_leg:  { x: -P.llx, y: P.lly,  z: -P.llz, sabit: true }
    };
}
function nbtUret(baz, P) {
    var don = uzuvDonusum(P), parcalar = [];
    for (var i = 0; i < baz.limbler.length; i++) {
        var L = baz.limbler[i], dn = don[L.ad];
        var p = L.p !== null ? L.p.slice() : null, r = L.r !== null ? L.r.slice() : null, s = L.s !== null ? L.s.slice() : null, ek = L.ek.slice();
        if (dn !== undefined) {
            var br = L.r !== null ? L.r : [0, 0, 0];
            r = [br[0] * P.tb + dn.x, br[1] * P.tb + dn.y, br[2] * P.tb + dn.z];
            if (L.ad === "anchor" && p !== null) p[1] += P.ay;
            if (dn.sabit) {
                var varMi = false;
                for (var k = 0; k < ek.length; k++) if (ek[k].indexOf("F:") === 0) varMi = true;
                if (!varMi) ek.push("F:1b");
            }
        }
        var govde = [];
        if (p !== null) govde.push("P:[" + sayilar(p) + "]");
        if (r !== null) govde.push("R:[" + sayilar(r) + "]");
        if (s !== null) govde.push("S:[" + sayilar(s) + "]");
        for (var e = 0; e < ek.length; e++) govde.push(ek[e]);
        parcalar.push(L.ad + ":{" + govde.join(",") + "}");
    }
    return baz.once + "CustomPose:{Size:" + baz.size + ",Poses:{" + parcalar.join(",") + "}}" + (baz.virgul ? "," : "") + baz.sonra;
}
function morphMetni(p) {
    var m = null;
    try { m = p.getMorph(); } catch (e) {}
    if (!m) return null;
    var t = null;
    try { t = m.toNBT(); } catch (e1) {}
    if (!t) {
        try { var C = Java.type("net.minecraft.nbt.NBTTagCompound"); var tag = new C(); m.toNBT(tag); t = tag; } catch (e2) {}
    }
    if (!t) return null;
    var s = String(t);
    return s.charAt(0) === "{" ? s : null;
}
function morphUygula(p, snbt) {
    if (!p || !snbt) return false;
    try { p.setMorph(mappet.createMorph(snbt)); return true; } catch (e) { return false; }
}

// =====================================================================
//  POZ KÜTÜPHANESİ  (rax/lax: kol öne-yukarı, rlx/llx: bacak öne, bx: öne eğil,
//                    arx: tüm gövde eğimi (-90 = sırtüstü), ay: kalça yüksekliği)
// =====================================================================
var POSE = {
    notr:        {},
    guard:       { ay: -1.6, bx: 7, hx: 7, by: -20, hy: 16, rax: 78, raz: -14, lax: 88, laz: -10, rlx: -16, llx: 16 },
    punchWind:   { ay: -2, bx: -6, hx: 4, by: -38, hy: 26, rax: -48, raz: 18, lax: 96, laz: -8, rlx: -24, llx: 20 },
    punchHit:    { ay: -2.6, bx: 16, hx: 8, by: 50, hy: -30, rax: 96, raz: -4, lax: 40, laz: -18, rlx: 24, llx: -14 },
    grab:        { ay: -2.2, bx: 10, hx: 6, by: -10, hy: 8, rax: 62, raz: -8, lax: 98, laz: -4, rlx: -20, llx: 22 },
    shoveOut:    { ay: -2.6, bx: 22, hx: 2, by: 10, rax: 98, raz: 10, lax: 98, laz: 10, rlx: -28, llx: 26 },
    staggerBack: { ay: -2, bx: -18, hx: -12, by: 22, hy: -14, rax: 40, raz: 40, lax: 55, laz: 48, rlx: 26, llx: -30 },
    beckon:      { ay: -1, bx: -2, hx: -2, by: -8, hy: 8, rax: 70, raz: -6, lax: 100, laz: -20, rlx: -10, llx: 12 },
    growl:       { ay: -3, bx: 14, hx: 18, rax: 40, raz: 30, lax: 40, laz: 30, rlx: 14, llx: -8 },
    sprint:      { arx: 26, ay: -1, bx: 8, hx: -6 },
    flyKick:     { arx: -42, ay: 0.5, bx: -8, hx: 12, rax: -30, raz: 30, lax: 62, laz: 24, rlx: 98, llx: -26 },
    land:        { ay: -4, bx: 14, hx: 8, rax: 40, raz: 30, lax: 40, laz: 30, rlx: 38, llx: 36 },
    flinch:      { ay: -1.8, bx: 12, hx: 10, rax: 100, raz: -22, lax: 104, laz: -24, rlx: -14, llx: 16 },
    kickRecoil:  { arx: -14, ay: -1, bx: -32, hx: -24, rax: -18, raz: 50, lax: -30, laz: 55, rlx: 18, llx: 26 },
    airBack:     { arx: -58, ay: -3, bx: -8, hx: -10, rax: 30, raz: 60, lax: 30, laz: 64, rlx: 20, llx: 26 },
    knockdown:   { arx: -88, ay: -13.5, hx: -8, rax: 10, raz: 22, lax: 4, laz: 26, rlz: 6, llz: 6, rlx: -4, llx: 6 },
    taunt:       { ay: -1, bx: -10, hx: -18, rax: -10, raz: 44, lax: -10, laz: 44, rlx: -6, llx: 8 },
    walkMenace:  { bx: 10, hx: 10, rax: 20, lax: 20 },
    walkCalm:    { bx: 4, hx: 2, rax: 6, lax: 6 },
    stompWind:   { ay: -0.5, bx: -14, hx: -6, rax: -20, raz: 34, lax: -20, laz: 34, rlx: 84, llx: -4 },
    stompHit:    { ay: -3.6, bx: 18, hx: 18, rax: 40, raz: 30, lax: 40, laz: 30, rlx: 26, llx: -14 },
    crouchPush:  { arx: -40, ay: -9, bx: 8, rax: 50, raz: 14, lax: 50, laz: 14, rlx: 30, llx: 34 },
    springUp:    { ay: 1.2, bx: -4, hx: -8, rax: 140, raz: 20, lax: 140, laz: 20, rlx: -20, llx: -12 },
    bodyBlow:    { ay: -3.2, bx: 26, hx: 6, by: 46, hy: -12, rax: 64, raz: -4, lax: 50, laz: -14, rlx: 24, llx: -16 },
    bodyHit:     { bx: 50, hx: 22, ay: -2, rax: 22, raz: -30, lax: 22, laz: -30, rlx: 16, llx: 16 },
    hookWind:    { ay: -2, by: -42, hy: 18, rax: 60, raz: 62, lax: 82, laz: -12, rlx: -22, llx: 22 },
    hookHit:     { ay: -2.6, bx: 14, by: 56, hy: -24, rax: 82, raz: -28, lax: 50, laz: -16, rlx: 22, llx: -18 },
    headSnap:    { bx: -6, by: 24, hy: -60, hz: -18, rax: 30, raz: 44, lax: 26, laz: 40, rlx: 10, llx: -12 },
    dazed:       { bx: 14, hx: 18, rax: 16, raz: 26, lax: 16, laz: 26, rlx: 8, llx: -6, ay: -1.5 },
    uppercutWind:{ ay: -4.8, bx: 18, hx: 6, by: -22, rax: -20, raz: -6, lax: 70, laz: -12, rlx: 34, llx: 36 },
    uppercutHit: { ay: 2, bx: -18, hx: -22, by: 26, rax: 165, raz: -6, lax: 40, laz: -20, rlx: -8, llx: 10 },
    launched:    { arx: -30, bx: -10, hx: -30, rax: 130, raz: 40, lax: 120, laz: 44, rlx: 30, llx: 14 },
    tumble:      { bx: -10, hx: -20, rax: 90, raz: 60, lax: 90, laz: 64, rlx: 30, llx: 24 },
    tumble2:     { bx: -10, hx: -20, rax: 90, raz: 60, lax: 90, laz: 64, rlx: 30, llx: 24 },
    spinKickWind:{ arx: 0, ay: 1.4, bx: 6, hx: 6, rax: 70, raz: 10, lax: 70, laz: 10, rlx: 50, llx: 10 },
    spinKick:    { ay: 1.4, bx: -12, hx: 8, rax: -30, raz: 40, lax: 40, laz: 40, rlx: 98, llx: -40 },
    halfUp:      { arx: -52, ay: -8, hx: -10, rax: 60, raz: 20, lax: 70, laz: 20, rlx: 10, llx: 10 },
    staggerStand:{ ay: -1.5, bx: 12, hx: 10, rax: 30, raz: 26, lax: 30, laz: 26, rlx: -10, llx: 12 },
    chargePunch: { ay: -3.6, bx: 10, hx: 4, by: -52, hy: 32, rax: -72, raz: 24, lax: 96, laz: -14, rlx: -26, llx: 28 },
    koPunch:     { ay: -3, bx: 28, hx: 8, by: 64, hy: -42, rax: 100, raz: -6, lax: 20, laz: -24, rlx: 30, llx: -18 },
    koHit:       { arx: -14, bx: -22, hx: -40, hy: -70, hz: -20, rax: 60, raz: 60, lax: 50, laz: 56, rlx: -8, llx: 14 },
    recover:     { ay: -1.6, bx: 8, hx: 4, by: 14, rax: 40, raz: 16, lax: 34, laz: 16, rlx: -8, llx: 8 },
    calm:        { bx: 2, hx: 0, rax: 4, lax: 4, raz: 8, laz: 8 },
    victory:     { ay: 0.6, bx: -6, hx: -12, rax: 170, raz: 6, lax: 8, laz: 8, rlx: -6, llx: 8 },
    knockout:    { arx: -88, ay: -13.5, hx: 6, hy: 24, rax: -4, raz: 10, lax: -4, laz: 12, rlz: 4, llz: 4 }
};

// Poza hareket veren küçük titreşim / yürüme modülatörleri
var MOD = {
    guard:        function (P, t) { var s = Math.sin(t * 0.3); P.ay += s * 0.25; P.bx += s * 0.8; },
    punchHit:     function (P, t) { P.rax += Math.sin(t * 3) * 2; P.bx += Math.sin(t * 3.4); },
    grab:         function (P, t) { var s = Math.sin(t * 2.6); P.lax += s * 2.5; P.bx += s * 1.5; },
    growl:        function (P, t) { P.bx += Math.sin(t * 2.2) * 1.5; P.hx += Math.sin(t * 2.0) * 2; P.rax += Math.sin(t * 2.4) * 3; },
    beckon:       function (P, t) { P.lax += Math.sin(t * 0.9) * 14; P.hx += Math.sin(t * 0.45) * 2; },
    sprint:       function (P, t) { var s = Math.sin(t * 1.6); P.rlx = 56 * s; P.llx = -56 * s; P.rax = -70 * s; P.lax = 70 * s; },
    walkMenace:   function (P, t) { var s = Math.sin(t * 0.45); P.rlx = 26 * s; P.llx = -26 * s; P.rax += -18 * s; P.lax += 18 * s; P.ay += Math.abs(s) * -0.4; },
    walkCalm:     function (P, t) { var s = Math.sin(t * 0.5); P.rlx = 24 * s; P.llx = -24 * s; P.rax += -12 * s; P.lax += 12 * s; },
    taunt:        function (P, t) { P.bx += Math.sin(t * 0.5) * 2; P.hx += Math.sin(t * 0.3) * 2; },
    stompHit:     function (P, t) { P.bx += Math.sin(t * 2.5) * 2; },
    tumble:       function (P, t) { P.arx = -(((t - 228) * 36) % 360); },
    tumble2:      function (P, t) { P.arx = -(((t - 349) * 42) % 360); },
    spinKick:     function (P, t) { P.llx += Math.sin(t) * 2; },
    halfUp:       function (P, t) { P.bx += Math.sin(t * 0.7) * 3; P.hx += Math.sin(t * 0.5) * 3; },
    staggerStand: function (P, t) { P.bx += Math.sin(t * 0.22) * 5; P.hx += Math.sin(t * 0.17) * 4; P.rax += Math.sin(t * 0.3) * 5; },
    chargePunch:  function (P, t) { P.bx += Math.sin(t * 2.8) * 2; P.rax += Math.sin(t * 3.1) * 4; P.ay += Math.sin(t * 2.2) * 0.3; },
    knockout:     function (P, t) { P.ay += Math.sin(t * 0.25) * 0.12; },
    knockdown:    function (P, t) { P.ay += Math.sin(t * 0.35) * 0.1; },
    victory:      function (P, t) { P.rax += Math.sin(t * 0.3) * 4; P.ay += Math.sin(t * 0.3) * 0.2; },
    dazed:        function (P, t) { P.bx += Math.sin(t * 0.6) * 3; P.hx += Math.sin(t * 0.5) * 3; }
};

function pozUret(ad, t) {
    var P = bosPoz(), d = POSE[ad] || POSE.notr;
    for (var k in d) P[k] = d[k];
    if (MOD[ad]) MOD[ad](P, t);
    return P;
}

// =====================================================================
//  ANAHTAR KARE SİSTEMİ
// =====================================================================
function KF(t, a, b, h, dy, pose, ez, arc) { return { t: t, a: a, b: b, h: h, dy: dy, pose: pose, ez: ez || "s", arc: arc || 0 }; }

function KEY_E(faint) {
    return [
        KF(0, -1.8, 0, 0, 0, "guard"), KF(24, -1.6, 0.3, 0, 0, "guard"), KF(40, -1.5, 0.2, 0, 0, "guard"), KF(48, -1.3, 0, 0, 0, "guard"),
        KF(51, -0.55, 0, 0, 0, "grab", "o"), KF(60, -0.55, 0, 0, 0, "grab"),
        KF(63, -0.45, 0, 0, 0, "shoveOut"), KF(69, -0.05, 0, 0, 0, "shoveOut", "o"),
        KF(77, -0.5, 0, 0, 0, "guard"), KF(84, -0.5, 0, 0, 0, "beckon"), KF(98, -0.6, 0, 0, 0, "beckon"),
        KF(104, -0.6, 0, 0, 0, "guard"), KF(110, -0.6, 0, 0, 0, "flinch"), KF(113, -0.6, 0, 0, 0, "flinch"),
        KF(114, -0.85, 0, 0.05, 0, "kickRecoil", "o"), KF(117, -0.9, 0, 0.1, 0, "kickRecoil"),
        KF(121, -2.1, 0, 0.85, 0, "airBack", "l"), KF(125, -3.4, 0, 0, 0, "knockdown", "l"),
        KF(172, -3.4, 0, 0, 0, "knockdown"), KF(176, -3.4, 1.1, 0, 0, "knockdown", "o"),
        KF(182, -3.4, 1.1, 0, 0, "crouchPush"), KF(186, -3.4, 1.0, 0.75, 0, "springUp", "o"),
        KF(190, -3.35, 0.9, 0, 0, "land", "i"), KF(196, -3.3, 0.8, 0, 0, "guard"), KF(200, -3.3, 0.8, 0, 0, "guard"),
        KF(203, -3.35, 0.05, 0, 0, "bodyBlow", "o"), KF(206, -3.35, 0.05, 0, 0, "bodyBlow"),
        KF(208, -3.3, 0.05, 0, 0, "hookWind"), KF(211, -3.2, 0.05, 0, 0, "hookWind"),
        KF(212, -3.0, 0.05, 0, 0, "hookHit", "o"), KF(214, -3.0, 0.05, 0, 0, "hookHit"),
        KF(216, -3.0, 0, 0, 0, "uppercutWind"), KF(221, -2.7, 0, 0, 0, "uppercutWind"),
        KF(222, -2.5, 0, 0.3, 0, "uppercutHit", "o"), KF(224, -2.4, 0, 0.6, 0, "uppercutHit"),
        KF(229, -1.95, 0, 2.3, 0, "spinKickWind", "o"), KF(234, -1.9, 0, 2.7, 360, "spinKick", "l"),
        KF(240, -1.4, 0, 0, 360, "land", "i"), KF(246, -1.3, 0, 0, 360, "guard"),
        KF(252, -1.2, 0, 0, 360, "walkCalm"), KF(306, 3.2, 0, 0, 360, "walkCalm", "l"),
        KF(310, 3.3, 0, 0, 360, "chargePunch"), KF(340, 3.3, 0, 0, 360, "chargePunch"),
        KF(342, 3.55, 0, 0, 360, "koPunch", "o"), KF(349, 3.55, 0, 0, 360, "koPunch"),
        KF(356, 3.55, 0, 0, 360, "recover"), KF(364, 3.55, 0, 0, 360, "recover"),
        KF(372, 3.5, 0, 0, 540, "calm"), KF(384, 3.2, 0, 0, 540, "victory"), KF(TE, 3.2, 0, 0, 540, "victory")
    ];
}
function KEY_T(faint) {
    var f = TE + faint;
    return [
        KF(0, 1.8, 0, 0, 0, "guard"), KF(24, 1.5, -0.3, 0, 0, "guard"), KF(40, 1.2, -0.2, 0, 0, "guard"),
        KF(47, 1.0, 0, 0, 0, "punchWind"), KF(50, 0.35, 0, 0, 0, "punchHit", "o"),
        KF(60, 0.4, 0, 0, 0, "punchHit"), KF(63, 0.45, 0, 0, 0, "punchHit"),
        KF(64, 0.8, 0, 0, 0, "staggerBack"), KF(71, 3.0, 0.2, 0.05, 0, "staggerBack", "o"),
        KF(77, 3.0, 0.2, 0, 0, "guard"), KF(84, 2.9, 0, 0, 0, "growl"), KF(98, 2.9, 0, 0, 0, "growl"),
        KF(100, 2.8, 0, 0, 0, "sprint"), KF(106, 1.5, 0, 0, 0, "sprint", "l"),
        KF(108, 1.3, 0, 0.45, 0, "flyKick", "o"), KF(114, 0.55, 0, 0.7, 0, "flyKick", "l"), KF(117, 0.55, 0, 0.7, 0, "flyKick"),
        KF(121, 0.25, 0, 0, 0, "land", "i"), KF(128, 0.2, 0, 0, 0, "taunt"), KF(140, 0.2, 0, 0, 0, "taunt"),
        KF(142, 0.1, 0, 0, 0, "walkMenace"), KF(165, -2.5, 0, 0, 0, "walkMenace", "l"),
        KF(168, -2.5, 0, 0, 0, "stompWind"), KF(172, -2.5, 0, 0, 0, "stompWind"),
        KF(174, -2.5, 0, 0, 0, "stompHit", "o"), KF(186, -2.5, 0, 0, 0, "stompHit"),
        KF(194, -2.5, 0, 0, 0, "guard"), KF(200, -2.5, 0, 0, 0, "guard"),
        KF(204, -2.5, 0, 0, 0, "bodyHit", "o"), KF(207, -2.2, 0, 0, 0, "bodyHit"), KF(211, -2.2, 0, 0, 0, "bodyHit"),
        KF(212, -2.2, 0, 0, 0, "headSnap", "o"), KF(216, -2.0, -0.35, 0, 0, "headSnap"),
        KF(220, -2.0, -0.3, 0, 0, "dazed"), KF(222, -2.0, -0.3, 0, 0, "dazed"),
        KF(223, -2.0, -0.3, 0.2, 0, "launched", "o"), KF(228, -1.8, -0.3, 2.4, 0, "launched", "o"),
        KF(232, -1.7, -0.3, 2.8, 0, "tumble"),
        KF(246, 4.4, 0, 0, 0, "knockdown", "l", 0.8),
        KF(250, 4.4, 0, 0, 0, "knockdown"), KF(262, 4.4, 0, 0, 0, "halfUp", "o"), KF(284, 4.4, 0, 0, 0, "halfUp"),
        KF(296, 4.4, 0, 0, 0, "staggerStand"), KF(342, 4.4, 0, 0, 0, "staggerStand"),
        KF(343, 4.4, 0, 0, 0, "koHit", "o"), KF(349, 4.5, 0, 0.1, 0, "koHit"),
        KF(354, 5.6, 0, 1.1, 0, "tumble2", "l"), KF(363, 7.0, 0, 0, 0, "knockdown", "l"),
        KF(364, 7.0, 0, 0, 0, "knockout"), KF(f, 7.0, 0, 0, 0, "knockout"),
        KF(f + 18, 7.0, 0, 0, 0, "halfUp", "o"), KF(f + 40, 7.0, 0, 0, 0, "dazed")
    ];
}

function ease(f, tip) {
    if (tip === "l") return f;
    if (tip === "o") return 1 - (1 - f) * (1 - f);
    if (tip === "i") return f * f;
    return yumusat(f);
}

function kareHesapla(K, t) {
    var i = 0;
    while (i < K.length - 1 && K[i + 1].t <= t) i++;
    var A = K[i], B = K[Math.min(i + 1, K.length - 1)];
    var raw = (B.t === A.t) ? 1 : sinirla((t - A.t) / (B.t - A.t), 0, 1);
    var e = ease(raw, B.ez);
    var PA = pozUret(A.pose, t), PB = pozUret(B.pose, t);
    return {
        a: lerp(A.a, B.a, e), b: lerp(A.b, B.b, e),
        h: lerp(A.h, B.h, e) + B.arc * 4 * raw * (1 - raw),
        dy: lerp(A.dy, B.dy, e), P: pozKarisim(PA, PB, yumusat(raw)),
        pose: raw > 0.5 ? B.pose : A.pose
    };
}

// =====================================================================
//  ARENA & ZEMİN
// =====================================================================
function blokKati(w, x, y, z) {
    try {
        var b = w.getBlock(Math.floor(x), Math.floor(y), Math.floor(z));
        if (!b || b.isAir()) return false;
        try { return b.hasCollision(w, Math.floor(x), Math.floor(y), Math.floor(z)); } catch (e) { return true; }
    } catch (e2) { return false; }
}
function zeminBul(w, x, y, z) {
    for (var d = 3; d >= -4; d--) {
        if (blokKati(w, x, y + d - 1, z) && !blokKati(w, x, y + d, z)) return Math.floor(y) + d;
    }
    return y;
}
function alanOlc(w, O, u, y0) {
    var fB = 0, fF = 0, i;
    for (i = 0; i <= 9; i++) { if (blokKati(w, O.x + u.x * i, y0, O.z + u.z * i) || blokKati(w, O.x + u.x * i, y0 + 1, O.z + u.z * i)) break; fF = i; }
    for (i = 0; i <= 5; i++) { if (blokKati(w, O.x - u.x * i, y0, O.z - u.z * i) || blokKati(w, O.x - u.x * i, y0 + 1, O.z - u.z * i)) break; fB = i; }
    return { kF: Math.min(1, (fF + 0.5) / 8.5), kB: Math.min(1, (fB + 0.5) / 4.5) };
}

// =====================================================================
//  EFEKT YARDIMCILARI
// =====================================================================
function darbe(S, x, y, z, lvl, dx, dz) {
    var w = S.w;
    fx(w, "crit", x, y, z, 12 + lvl * 10, 0.35, 0.35, 0.35, 0.35 + lvl * 0.1);
    fx(w, "sweepAttack", x, y, z, 1, 0, 0, 0, 0);
    if (lvl >= 2) {
        fx(w, "magicCrit", x, y, z, 18, 0.5, 0.5, 0.5, 0.4);
        fx(w, "fireworksSpark", x, y, z, 10 + lvl * 6, 0.2, 0.2, 0.2, 0.3);
        fx(w, "damageIndicator", x, y, z, 3, 0.3, 0.3, 0.3, 0.1);
        halkaDik(w, "crit", x, y, z, 0.9, 18, dx, dz);
        fx(w, "largeexplode", x, y, z, 1, 0, 0, 0, 0);
    }
    if (lvl >= 3) {
        fx(w, "hugeexplosion", x, y, z, 1, 0, 0, 0, 0);
        halkaDik(w, "fireworksSpark", x, y, z, 1.7, 28, dx, dz);
        halkaY(w, "cloud", x, y - 0.8, z, 1.6, 20, 0);
        for (var q = 0; q < 14; q++) toz(w, x + rnd(-0.6, 0.6), y + rnd(-0.6, 0.6), z + rnd(-0.6, 0.6), 1.0, 0.95, 0.8, 1);
    }
    if (lvl >= 4) {
        for (var j = 0; j < 6; j++) fx(w, "hugeexplosion", x + rnd(-1.5, 1.5), y + rnd(-1, 1.5), z + rnd(-1.5, 1.5), 1, 0, 0, 0, 0);
        fx(w, "flame", x, y, z, 40, 0.8, 0.8, 0.8, 0.15);
        for (var h = 0; h < 36; h += 1.2) { fx(w, "endRod", x, y + h, z, 2, 0.15, 0, 0.15, 0.0); toz(w, x + rnd(-0.3, 0.3), y + h, z + rnd(-0.3, 0.3), 1.0, 1.0, 0.9, 1); }
    }
}
function yereVurus(S, x, y, z, lvl) {
    var w = S.w;
    fx(w, "explode", x, y + 0.2, z, 10 + lvl * 6, 0.8, 0.1, 0.8, 0.1);
    fx(w, "largesmoke", x, y + 0.3, z, 14 + lvl * 8, 1.0, 0.2, 1.0, 0.02);
    halkaY(w, "cloud", x, y + 0.15, z, 1.0 + lvl * 0.5, 24, 0);
    catlak(S, x, y, z, 4 + lvl * 2, 1.5 + lvl * 1.2);
    if (lvl >= 3) { fx(w, "hugeexplosion", x, y + 0.5, z, 1, 0, 0, 0, 0); fx(w, "lava", x, y + 0.3, z, 6, 0.6, 0.1, 0.6, 0); }
}
function sarsintiVer(S, tick, amp) { if (CONFIG.sarsinti) S.shake = { bit: S.t + tick, amp: amp }; }

function mesajHerkes(S, c, kim, metin, renk) {
    if (!CONFIG.konusma) return;
    var o = S.O;
    var obj = { text: "", extra: [{ text: kim, color: renk, bold: true }, { text: " » ", color: "dark_gray" }, { text: metin, color: "white" }] };
    runCmd(c, "tellraw @a[x=" + Math.floor(o.x) + ",y=" + Math.floor(o.y) + ",z=" + Math.floor(o.z) + ",r=40] " + JSON.stringify(obj));
}
function actionbar(S, c, metin) {
    runCmd(c, "title " + S.E.ad + " actionbar " + JSON.stringify({ text: metin }));
    runCmd(c, "title " + S.T.ad + " actionbar " + JSON.stringify({ text: metin }));
}
function baslik(S, c, ust, alt, gi, kal, co) {
    var ad = [S.E.ad, S.T.ad];
    for (var i = 0; i < 2; i++) {
        runCmd(c, "title " + ad[i] + " times " + gi + " " + kal + " " + co);
        runCmd(c, "title " + ad[i] + " subtitle " + JSON.stringify({ text: alt }));
        runCmd(c, "title " + ad[i] + " title " + JSON.stringify({ text: ust }));
    }
}
function hasarUygula(S, f) { if (CONFIG.gercekHasar > 0) { try { f.p.damage(CONFIG.gercekHasar); } catch (e) {} } }

// Vurulan kişi merkezi / yumruk noktası
function merkez(f) { return { x: f.pos.x, y: f.pos.y + (f.yatik ? 0.35 : 1.2), z: f.pos.z }; }
function yumruk(f, mesafe, yuk) { return { x: f.pos.x + f.fwd.x * mesafe, y: f.pos.y + yuk, z: f.pos.z + f.fwd.z * mesafe }; }
function ayak(f) { return { x: f.pos.x, y: f.pos.y, z: f.pos.z }; }
function yonE(S) { return { x: S.u.x, z: S.u.z }; }

// =====================================================================
//  OLAYLAR (tek seferlik)
// =====================================================================
function olaylariKur() {
    var EV = [];
    function ev(t, f) { EV.push({ t: t, f: f }); }

    ev(0, function (S, c) {
        baslik(S, c, "§c§l⚔ DÖVÜŞ ⚔", "§7" + S.E.ad + " §8vs §7" + S.T.ad, 8, 40, 12);
        ses(S, "entity.wither.ambient", S.O.x, S.O.y, S.O.z, 0.9, 0.6);
        ses(S, "ambient.cave", S.O.x, S.O.y, S.O.z, 1, 0.7);
    });
    ev(30, function (S, c) { mesajHerkes(S, c, S.T.ad, "Bugün seni yeneceğim, " + S.E.ad + "!", "red"); ses(S, "entity.wolf.growl", S.T.pos.x, S.T.pos.y, S.T.pos.z, 0.8, 0.8); });
    ev(48, function (S, c) { var f = yumruk(S.T, 0.9, 1.3); ses(S, "entity.player.attack.sweep", f.x, f.y, f.z, 1, 0.8); });
    ev(50, function (S, c) {
        var a = yumruk(S.T, 0.9, 1.3), b = yumruk(S.E, 0.2, 1.4);
        cizgi(S.w, "sweepAttack", a.x - S.T.fwd.x * 0.8, a.y, a.z - S.T.fwd.z * 0.8, a.x, a.y, a.z, 0.4);
        ses(S, "entity.player.attack.sweep", a.x, a.y, a.z, 1, 1.0);
    });
    // Yakalama
    ev(51, function (S, c) {
        var m = { x: (S.E.pos.x + S.T.pos.x) / 2, y: S.E.pos.y + 1.3, z: (S.E.pos.z + S.T.pos.z) / 2 };
        darbe(S, m.x, m.y, m.z, 1, S.u.x, S.u.z);
        ses(S, "item.shield.block", m.x, m.y, m.z, 1.2, 0.9);
        ses(S, "entity.player.attack.nodamage", m.x, m.y, m.z, 1, 0.8);
        sarsintiVer(S, 4, 0.5);
    });
    ev(60, function (S, c) { mesajHerkes(S, c, S.E.ad, "Bu kadar mı?", "gold"); });
    // İtme
    ev(62, function (S, c) {
        var m = merkez(S.T);
        darbe(S, m.x, m.y, m.z, 2, S.u.x, S.u.z);
        ses(S, "entity.player.attack.knockback", m.x, m.y, m.z, 1.2, 0.9);
        ses(S, "entity.generic.explode", m.x, m.y, m.z, 0.5, 1.6);
        yereVurus(S, S.E.pos.x, S.E.pos.y, S.E.pos.z, 1);
        sarsintiVer(S, 5, 0.6);
        actionbar(S, c, "§e§l⚡ KARŞI İTME");
    });
    ev(77, function (S, c) { ses(S, "entity.wolf.growl", S.T.pos.x, S.T.pos.y, S.T.pos.z, 0.9, 0.6); });
    ev(84, function (S, c) { mesajHerkes(S, c, S.E.ad, "Gel bakalım.", "gold"); ses(S, "block.note.bell", S.E.pos.x, S.E.pos.y + 2, S.E.pos.z, 0.8, 0.5); });
    ev(96, function (S, c) { mesajHerkes(S, c, S.T.ad, "Pişman olacaksın!", "red"); });
    ev(100, function (S, c) { ses(S, "entity.enderdragon.flap", S.T.pos.x, S.T.pos.y, S.T.pos.z, 1, 1.5); });
    // Uçan tekme
    ev(108, function (S, c) {
        var f = ayak(S.T);
        yereVurus(S, f.x, f.y, f.z, 1);
        ses(S, "entity.player.attack.sweep", f.x, f.y + 1, f.z, 1.2, 0.7);
        ses(S, "entity.generic.small_fall", f.x, f.y, f.z, 1, 0.8);
    });
    ev(114, function (S, c) {
        var m = merkez(S.E);
        darbe(S, m.x, m.y, m.z, 3, S.u.x, S.u.z);
        ses(S, "entity.player.attack.knockback", m.x, m.y, m.z, 1.5, 0.8);
        ses(S, "entity.generic.explode", m.x, m.y, m.z, 1.0, 1.1);
        ses(S, "entity.player.attack.crit", m.x, m.y, m.z, 1.2, 0.7);
        ses(S, "entity.player.hurt", S.E.pos.x, S.E.pos.y, S.E.pos.z, 1, 0.8);
        sarsintiVer(S, 8, 1.0);
        hasarUygula(S, S.E);
        actionbar(S, c, "§c§l✦ DEVASA TEKME ✦");
    });
    ev(118, function (S, c) { var f = ayak(S.T); yereVurus(S, f.x, f.y, f.z, 1); ses(S, "entity.generic.small_fall", f.x, f.y, f.z, 1, 0.7); });
    ev(121, function (S, c) { ses(S, "item.elytra.flying", S.E.pos.x, S.E.pos.y + 1, S.E.pos.z, 0.8, 1.2); });
    ev(125, function (S, c) {
        var f = ayak(S.E);
        yereVurus(S, f.x, f.y, f.z, 2);
        ses(S, "entity.generic.big_fall", f.x, f.y, f.z, 1.3, 0.8);
        ses(S, "block.gravel.break", f.x, f.y, f.z, 1.2, 0.6);
        ses(S, "block.anvil.land", f.x, f.y, f.z, 0.8, 0.5);
        sarsintiVer(S, 8, 0.7);
    });
    ev(130, function (S, c) {
        mesajHerkes(S, c, S.T.ad, "Hepsi bu mu?", "red");
        ses(S, "entity.enderdragon.growl", S.T.pos.x, S.T.pos.y, S.T.pos.z, 0.7, 1.5);
    });
    ev(168, function (S, c) { ses(S, "entity.wither.ambient", S.T.pos.x, S.T.pos.y, S.T.pos.z, 1.0, 0.5); });
    // Ezme -> Ezoic yuvarlanır
    ev(174, function (S, c) {
        var hedef = { x: S.O.x, y: S.E.pos.y, z: S.O.z };
        var px = S.O.x + S.u.x * (-3.4 * S.kB), pz = S.O.z + S.u.z * (-3.4 * S.kB);
        yereVurus(S, px, S.E.pos.y, pz, 3);
        ses(S, "entity.generic.explode", px, S.E.pos.y, pz, 1.4, 0.7);
        ses(S, "block.stone.break", px, S.E.pos.y, pz, 1.5, 0.5);
        ses(S, "block.anvil.land", px, S.E.pos.y, pz, 1.2, 0.5);
        sarsintiVer(S, 10, 0.9);
        actionbar(S, c, "§4§l☠ EZME HAMLESİ ☠");
    });
    ev(186, function (S, c) {
        mesajHerkes(S, c, S.E.ad, "Bitti mi sandın?", "gold");
        ses(S, "entity.bat.takeoff", S.E.pos.x, S.E.pos.y, S.E.pos.z, 1.2, 0.7);
        ses(S, "entity.wither.spawn", S.E.pos.x, S.E.pos.y, S.E.pos.z, 0.5, 1.8);
    });
    ev(190, function (S, c) {
        var f = ayak(S.E);
        yereVurus(S, f.x, f.y, f.z, 2);
        ses(S, "block.anvil.land", f.x, f.y, f.z, 1.2, 1.4);
        ses(S, "entity.firework.large_blast", f.x, f.y, f.z, 1.2, 0.8);
        sarsintiVer(S, 6, 0.6);
        actionbar(S, c, "§c§l🔥 " + S.E.ad.toUpperCase() + " AYAĞA KALKTI 🔥");
    });
    ev(200, function (S, c) { ses(S, "entity.player.attack.sweep", S.E.pos.x, S.E.pos.y + 1, S.E.pos.z, 1, 1.4); });
    // Kombo 1: karına yumruk
    ev(204, function (S, c) {
        var m = merkez(S.T);
        darbe(S, m.x, m.y, m.z, 2, S.u.x, S.u.z);
        ses(S, "entity.player.attack.strong", m.x, m.y, m.z, 1.4, 0.9);
        ses(S, "entity.player.hurt", m.x, m.y, m.z, 1, 0.6);
        ses(S, "entity.generic.explode", m.x, m.y, m.z, 0.6, 1.5);
        sarsintiVer(S, 5, 0.6); hasarUygula(S, S.T);
        actionbar(S, c, "§e§lCOMBO x1");
    });
    // Kombo 2: kroşe
    ev(212, function (S, c) {
        var m = { x: S.T.pos.x, y: S.T.pos.y + 1.7, z: S.T.pos.z };
        darbe(S, m.x, m.y, m.z, 2, S.u.x, S.u.z);
        ses(S, "entity.player.attack.crit", m.x, m.y, m.z, 1.4, 0.8);
        ses(S, "entity.player.hurt", m.x, m.y, m.z, 1, 0.5);
        ses(S, "entity.generic.explode", m.x, m.y, m.z, 0.6, 1.3);
        sarsintiVer(S, 6, 0.7); hasarUygula(S, S.T);
        actionbar(S, c, "§6§lCOMBO x2");
    });
    ev(216, function (S, c) { ses(S, "entity.wither.shoot", S.E.pos.x, S.E.pos.y + 1, S.E.pos.z, 0.8, 0.5); });
    // Kombo 3: uppercut
    ev(222, function (S, c) {
        var m = { x: S.T.pos.x, y: S.T.pos.y + 1.6, z: S.T.pos.z };
        darbe(S, m.x, m.y, m.z, 3, S.u.x, S.u.z);
        for (var h = 0; h < 6; h += 0.7) fx(S.w, "crit", m.x, m.y + h, m.z, 4, 0.3, 0, 0.3, 0.2);
        ses(S, "entity.generic.explode", m.x, m.y, m.z, 1.3, 1.0);
        ses(S, "entity.firework.blast", m.x, m.y, m.z, 1.4, 0.8);
        ses(S, "entity.player.attack.knockback", m.x, m.y, m.z, 1.5, 0.7);
        ses(S, "entity.lightning.impact", m.x, m.y, m.z, 0.6, 1.4);
        sarsintiVer(S, 8, 1.0); hasarUygula(S, S.T);
        actionbar(S, c, "§c§lCOMBO x3 — UPPERCUT");
    });
    ev(229, function (S, c) {
        var f = ayak(S.E);
        yereVurus(S, f.x, f.y, f.z, 2);
        ses(S, "entity.bat.takeoff", f.x, f.y, f.z, 1.2, 0.6);
        ses(S, "entity.enderdragon.flap", f.x, f.y + 1, f.z, 1.2, 1.2);
    });
    ev(231, function (S, c) { ses(S, "entity.player.attack.sweep", S.E.pos.x, S.E.pos.y, S.E.pos.z, 1.4, 0.6); });
    // Kombo 4: havada dönerek tekme
    ev(234, function (S, c) {
        var m = merkez(S.T);
        darbe(S, m.x, m.y, m.z, 4, S.u.x, S.u.z);
        ses(S, "entity.generic.explode", m.x, m.y, m.z, 1.6, 0.8);
        ses(S, "entity.generic.explode", m.x, m.y, m.z, 1.2, 1.2);
        ses(S, "entity.firework.large_blast", m.x, m.y, m.z, 1.5, 0.7);
        ses(S, "entity.player.attack.knockback", m.x, m.y, m.z, 1.6, 0.6);
        ses(S, "entity.lightning.thunder", m.x, m.y, m.z, 1.0, 1.0);
        sarsintiVer(S, 10, 1.3); hasarUygula(S, S.T);
        actionbar(S, c, "§4§lCOMBO x4 — §c§lSPIN KICK");
    });
    ev(238, function (S, c) { ses(S, "item.elytra.flying", S.T.pos.x, S.T.pos.y + 1, S.T.pos.z, 1.0, 0.8); });
    ev(240, function (S, c) { var f = ayak(S.E); yereVurus(S, f.x, f.y, f.z, 1); ses(S, "block.anvil.land", f.x, f.y, f.z, 0.8, 0.8); });
    // Hedef çakılır
    ev(246, function (S, c) {
        var f = ayak(S.T);
        yereVurus(S, f.x, f.y, f.z, 4);
        ses(S, "entity.generic.big_fall", f.x, f.y, f.z, 1.6, 0.6);
        ses(S, "entity.generic.explode", f.x, f.y, f.z, 1.6, 0.6);
        ses(S, "block.stone.break", f.x, f.y, f.z, 1.6, 0.5);
        ses(S, "entity.lightning.impact", f.x, f.y, f.z, 1.2, 0.6);
        sarsintiVer(S, 12, 1.4);
    });
    ev(262, function (S, c) { ses(S, "entity.wolf.hurt", S.T.pos.x, S.T.pos.y, S.T.pos.z, 1, 0.6); });
    ev(270, function (S, c) { mesajHerkes(S, c, S.T.ad, "Bu... bitmedi...", "red"); ses(S, "entity.wither.ambient", S.T.pos.x, S.T.pos.y, S.T.pos.z, 0.8, 0.5); });
    ev(280, function (S, c) { ses(S, "entity.wolf.hurt", S.T.pos.x, S.T.pos.y, S.T.pos.z, 1, 0.5); });
    ev(300, function (S, c) { mesajHerkes(S, c, S.E.ad, "Evet. Şimdi bitti.", "gold"); ses(S, "block.note.bell", S.E.pos.x, S.E.pos.y + 2, S.E.pos.z, 1, 0.5); });
    // Şarj
    ev(310, function (S, c) { actionbar(S, c, "§c§l⚡ SON DARBE HAZIRLANIYOR ⚡"); ses(S, "entity.enderdragon.growl", S.E.pos.x, S.E.pos.y, S.E.pos.z, 1.0, 0.6); });
    ev(330, function (S, c) {
        var e = S.E.pos;
        for (var h = 0; h < 40; h += 1) { fx(S.w, "endRod", e.x, e.y + h, e.z, 2, 0.15, 0, 0.15, 0); toz(S.w, e.x + rnd(-0.3, 0.3), e.y + h, e.z + rnd(-0.3, 0.3), 1.0, 1.0, 1.0, 1); }
        ses(S, "entity.lightning.thunder", e.x, e.y, e.z, 1.5, 0.8);
        ses(S, "entity.lightning.impact", e.x, e.y, e.z, 1.2, 0.7);
        sarsintiVer(S, 8, 0.8);
    });
    // K.O.
    ev(343, function (S, c) {
        var m = { x: S.T.pos.x, y: S.T.pos.y + 1.7, z: S.T.pos.z };
        darbe(S, m.x, m.y, m.z, 4, S.u.x, S.u.z);
        for (var r = 1; r <= 3; r++) halkaDik(S.w, "fireworksSpark", m.x, m.y, m.z, r * 1.4, 30 + r * 8, S.u.x, S.u.z);
        yereVurus(S, S.T.pos.x, S.T.pos.y, S.T.pos.z, 3);
        ses(S, "entity.generic.explode", m.x, m.y, m.z, 2.0, 0.6);
        ses(S, "entity.generic.explode", m.x, m.y, m.z, 1.6, 0.9);
        ses(S, "entity.lightning.thunder", m.x, m.y, m.z, 2.0, 0.7);
        ses(S, "entity.firework.large_blast", m.x, m.y, m.z, 1.6, 0.6);
        ses(S, "entity.player.attack.knockback", m.x, m.y, m.z, 1.8, 0.5);
        ses(S, "entity.enderdragon.growl", m.x, m.y, m.z, 1.0, 0.8);
        sarsintiVer(S, 14, 1.8); hasarUygula(S, S.T);
        baslik(S, c, "§4§lK.O.", "", 0, 22, 10);
    });
    ev(363, function (S, c) {
        var f = ayak(S.T);
        yereVurus(S, f.x, f.y, f.z, 4);
        ses(S, "entity.generic.big_fall", f.x, f.y, f.z, 1.8, 0.5);
        ses(S, "entity.generic.explode", f.x, f.y, f.z, 1.6, 0.7);
        ses(S, "block.anvil.land", f.x, f.y, f.z, 1.2, 0.4);
        ses(S, "block.stone.break", f.x, f.y, f.z, 1.6, 0.4);
        ses(S, "entity.player.hurt", f.x, f.y, f.z, 1, 0.5);
        sarsintiVer(S, 14, 1.4);
        iksir(S.T.p, "blindness", 100, 0);
        iksir(S.T.p, "slowness", CONFIG.bayilmaTick + 100, 6);
    });
    ev(372, function (S, c) { ses(S, "entity.player.levelup", S.E.pos.x, S.E.pos.y, S.E.pos.z, 0.8, 0.6); });
    ev(384, function (S, c) {
        baslik(S, c, "§6§l" + S.E.ad.toUpperCase() + " KAZANDI", "§7" + S.T.ad + " bayıldı!", 10, 70, 25);
        ses(S, "item.totem.use", S.E.pos.x, S.E.pos.y, S.E.pos.z, 1.2, 1.0);
        ses(S, "entity.firework.large_blast", S.E.pos.x, S.E.pos.y, S.E.pos.z, 1.2, 1.0);
    });
    ev(TE, function (S, c) { actionbar(S, c, "§a§lDövüş sona erdi."); });
    return EV;
}

// =====================================================================
//  PENCERELER (süreklilik gerektiren efektler)  f(S, c, t)
// =====================================================================
function pencereleriKur() {
    var W = [];
    function pen(a, b, f) { W.push({ a: a, b: b, f: f }); }

    // Gerilim: nabız + toz halkası
    pen(0, 40, function (S, c, t) {
        if (t % 10 === 0) ses(S, "block.note.basedrum", S.O.x, S.O.y, S.O.z, 1.2, 0.5);
        if (t % 5 === 0) halkaY(S.w, "cloud", S.O.x, S.O.y + 0.1, S.O.z, 3 + Math.sin(t * 0.2) * 0.4, 14, t * 0.15);
        fx(S.w, "smoke", S.E.pos.x, S.E.pos.y + 0.1, S.E.pos.z, 1, 0.3, 0, 0.3, 0.01);
        fx(S.w, "smoke", S.T.pos.x, S.T.pos.y + 0.1, S.T.pos.z, 1, 0.3, 0, 0.3, 0.01);
    });
    // Hedef yumruk hazırlığı
    pen(42, 49, function (S, c, t) { var f = yumruk(S.T, 0.5, 1.3); fx(S.w, "crit", f.x, f.y, f.z, 2, 0.2, 0.2, 0.2, 0.05); });
    // Yumruk izi
    pen(49, 51, function (S, c, t) { var f = yumruk(S.T, 0.9, 1.3); fx(S.w, "sweepAttack", f.x, f.y, f.z, 1, 0, 0, 0, 0); fx(S.w, "crit", f.x, f.y, f.z, 4, 0.1, 0.1, 0.1, 0.1); });
    // Çekişme kıvılcımları
    pen(52, 61, function (S, c, t) {
        var m = { x: (S.E.pos.x + S.T.pos.x) / 2, y: S.E.pos.y + 1.3, z: (S.E.pos.z + S.T.pos.z) / 2 };
        fx(S.w, "crit", m.x, m.y, m.z, 3, 0.2, 0.2, 0.2, 0.15);
        if (t % 3 === 0) fx(S.w, "fireworksSpark", m.x, m.y, m.z, 2, 0.1, 0.1, 0.1, 0.1);
    });
    // Geri savrulma izi
    pen(63, 74, function (S, c, t) {
        var f = ayak(S.T);
        fx(S.w, "cloud", f.x, f.y + 0.1, f.z, 3, 0.25, 0.05, 0.25, 0.02);
        fx(S.w, "smoke", f.x, f.y + 0.2, f.z, 2, 0.2, 0.05, 0.2, 0.02);
        if (t % 3 === 0) ses(S, "block.gravel.step", f.x, f.y, f.z, 1, 0.6);
    });
    // Hedef koşu tozu
    pen(100, 108, function (S, c, t) {
        var f = ayak(S.T);
        fx(S.w, "cloud", f.x, f.y + 0.1, f.z, 3, 0.2, 0.05, 0.2, 0.02);
        if (t % 2 === 0) ses(S, "block.gravel.step", f.x, f.y, f.z, 0.9, 0.9);
        fx(S.w, "crit", f.x, f.y + 0.3, f.z, 1, 0.2, 0.1, 0.2, 0.05);
    });
    // Uçan tekme alev izi
    pen(108, 114, function (S, c, t) {
        var f = yumruk(S.T, 0.9, 0.9);
        fx(S.w, "flame", f.x, f.y, f.z, 4, 0.1, 0.1, 0.1, 0.02);
        fx(S.w, "sweepAttack", f.x, f.y, f.z, 1, 0, 0, 0, 0);
        fx(S.w, "crit", f.x, f.y, f.z, 4, 0.15, 0.15, 0.15, 0.1);
    });
    // Ezoic'in havadaki savrulma izi
    pen(115, 125, function (S, c, t) {
        var f = merkez(S.E);
        fx(S.w, "cloud", f.x, f.y, f.z, 3, 0.2, 0.2, 0.2, 0.02);
        fx(S.w, "crit", f.x, f.y, f.z, 4, 0.25, 0.25, 0.25, 0.15);
        fx(S.w, "smoke", f.x, f.y, f.z, 2, 0.2, 0.2, 0.2, 0.02);
    });
    // Yere çarpma tozu genişlemesi
    pen(125, 133, function (S, c, t) {
        var f = ayak(S.E), r = 0.6 + (t - 125) * 0.45;
        halkaY(S.w, "cloud", f.x, f.y + 0.12, f.z, r, 22, 0);
        halkaY(S.w, "smoke", f.x, f.y + 0.2, f.z, r * 0.7, 14, 1);
    });
    // Yürüyen tehdit: kalp atışı + adım
    pen(140, 168, function (S, c, t) {
        var f = ayak(S.T);
        if (t % 12 === 0) { ses(S, "block.stone.step", f.x, f.y, f.z, 1.2, 0.6); fx(S.w, "smoke", f.x, f.y + 0.1, f.z, 6, 0.3, 0.05, 0.3, 0.02); }
        if (t % 14 === 0) ses(S, "block.note.basedrum", S.O.x, S.O.y, S.O.z, 1.2, 0.5);
        fx(S.w, "largesmoke", f.x, f.y + 1.0, f.z, 1, 0.4, 0.5, 0.4, 0.01);
    });
    // Ezme hazırlığı: ayakta alev
    pen(168, 174, function (S, c, t) {
        var f = yumruk(S.T, 0.5, 0.3 + (t - 168) * 0.1);
        fx(S.w, "flame", f.x, f.y, f.z, 3, 0.1, 0.1, 0.1, 0.02);
        fx(S.w, "lava", f.x, f.y, f.z, 1, 0.1, 0.1, 0.1, 0);
    });
    // Ezoic yuvarlanma tozu
    pen(172, 177, function (S, c, t) { var f = ayak(S.E); fx(S.w, "cloud", f.x, f.y + 0.1, f.z, 4, 0.3, 0.05, 0.3, 0.03); });
    // Ezoic aurası: kalkış -> comeback
    pen(180, 205, function (S, c, t) {
        var f = ayak(S.E);
        for (var i = 0; i < 6; i++) {
            var a = t * 0.4 + i * 1.047, hh = ((t - 180) * 0.12 + i * 0.3) % 2.2;
            toz(S.w, f.x + Math.cos(a) * 0.9, f.y + hh, f.z + Math.sin(a) * 0.9, 1.0, 0.2, 0.1, 1);
        }
        fx(S.w, "enchantmenttable", f.x, f.y + 1.2, f.z, 3, 0.5, 0.6, 0.5, 0.4);
        if (t === 186) halkaY(S.w, "fireworksSpark", f.x, f.y + 0.2, f.z, 1.4, 24, 0);
    });
    // Dash izi
    pen(200, 204, function (S, c, t) { var f = ayak(S.E); fx(S.w, "cloud", f.x, f.y + 0.1, f.z, 3, 0.2, 0.05, 0.2, 0.02); fx(S.w, "sweepAttack", f.x, f.y + 1, f.z, 1, 0, 0, 0, 0); });
    // Uppercut yükü
    pen(214, 222, function (S, c, t) {
        var f = yumruk(S.E, 0.5, 0.4);
        for (var i = 0; i < 3; i++) toz(S.w, f.x + rnd(-0.5, 0.5), f.y + rnd(-0.4, 0.4), f.z + rnd(-0.5, 0.5), 1.0, 0.3, 0.1, 1);
        fx(S.w, "flame", f.x, f.y, f.z, 2, 0.1, 0.1, 0.1, 0.02);
    });
    // Havaya fırlayan hedef izi
    pen(222, 234, function (S, c, t) {
        var f = merkez(S.T);
        fx(S.w, "crit", f.x, f.y, f.z, 5, 0.3, 0.3, 0.3, 0.2);
        fx(S.w, "cloud", f.x, f.y, f.z, 3, 0.2, 0.2, 0.2, 0.02);
        fx(S.w, "flame", f.x, f.y, f.z, 2, 0.2, 0.2, 0.2, 0.02);
        if (t % 3 === 0) halkaY(S.w, "crit", f.x, f.y, f.z, 0.7, 10, t);
    });
    // Ezoic'in spin kick dönüş izi
    pen(229, 236, function (S, c, t) {
        var f = merkez(S.E);
        halkaY(S.w, "sweepAttack", f.x, f.y, f.z, 1.2, 4, t * 1.3);
        halkaY(S.w, "crit", f.x, f.y, f.z, 1.4, 14, t * 0.9);
        toz(S.w, f.x, f.y, f.z, 1.0, 0.3, 0.1, 2);
    });
    // Spin kick şok küresi
    pen(234, 243, function (S, c, t) {
        var f = merkez(S.T), r = 1 + (t - 234) * 0.7;
        kureFx(S.w, "cloud", S.O.x + S.u.x * -1.8 * S.kB, S.E.pos.y + 2.6, S.O.z + S.u.z * -1.8 * S.kB, r, 36);
        kureFx(S.w, "explode", S.O.x + S.u.x * -1.8 * S.kB, S.E.pos.y + 2.6, S.O.z + S.u.z * -1.8 * S.kB, r * 0.8, 6);
    });
    // Yere çakılan hedefin savrulma izi
    pen(236, 246, function (S, c, t) {
        var f = merkez(S.T);
        fx(S.w, "largesmoke", f.x, f.y, f.z, 4, 0.3, 0.3, 0.3, 0.03);
        fx(S.w, "crit", f.x, f.y, f.z, 6, 0.4, 0.4, 0.4, 0.2);
        fx(S.w, "flame", f.x, f.y, f.z, 3, 0.3, 0.3, 0.3, 0.03);
    });
    // Çakılma krateri genişlemesi
    pen(246, 257, function (S, c, t) {
        var f = ayak(S.T), r = 0.8 + (t - 246) * 0.6;
        halkaY(S.w, "cloud", f.x, f.y + 0.15, f.z, r, 30, 0);
        halkaY(S.w, "explode", f.x, f.y + 0.2, f.z, r * 0.8, 12, 0.5);
        halkaY(S.w, "largesmoke", f.x, f.y + 0.3, f.z, r * 0.6, 10, 1);
        if (t === 246) catlak(S, f.x, f.y, f.z, 10, 5);
    });
    // Ezoic yürüyüşü
    pen(252, 308, function (S, c, t) {
        var f = ayak(S.E);
        if (t % 14 === 0) { ses(S, "block.stone.step", f.x, f.y, f.z, 1.2, 0.6); fx(S.w, "smoke", f.x, f.y + 0.1, f.z, 5, 0.3, 0.05, 0.3, 0.02); }
        if (t % 18 === 0) ses(S, "block.note.basedrum", S.O.x, S.O.y, S.O.z, 1.1, 0.5);
        toz(S.w, f.x + rnd(-0.5, 0.5), f.y + rnd(0, 2), f.z + rnd(-0.5, 0.5), 0.9, 0.15, 0.1, 1);
    });
    // Son şarj: aura toplanır, yer çatlar
    pen(310, 342, function (S, c, t) {
        var f = ayak(S.E), k = (t - 310) / 32, fist = yumruk(S.E, 0.7, 1.3);
        for (var i = 0; i < 10; i++) {
            var a = rnd(0, 6.2832), r = (1 - k) * 5 + 0.4, hh = rnd(0, 2.4);
            toz(S.w, f.x + Math.cos(a) * r, f.y + hh, f.z + Math.sin(a) * r, 1.0, 0.2 + k * 0.7, 0.1 + k * 0.8, 1);
        }
        cizgi(S.w, "crit", f.x + rnd(-3, 3), f.y + 0.1, f.z + rnd(-3, 3), f.x, f.y + 0.1, f.z, 0.5);
        fx(S.w, "flame", fist.x, fist.y, fist.z, 2 + Math.floor(k * 6), 0.15, 0.15, 0.15, 0.03);
        fx(S.w, "enchantmenttable", f.x, f.y + 1.2, f.z, 4, 0.8, 0.8, 0.8, 0.5);
        halkaY(S.w, "smoke", f.x, f.y + 0.1, f.z, 1 + k * 4, 16, t * 0.2);
        if (t % 8 === 0) { ses(S, "block.note.pling", f.x, f.y + 1, f.z, 1.2, 0.5 + k * 1.5); catlak(S, f.x, f.y, f.z, 2, 2 + k * 5); }
        if (t % 12 === 0) ses(S, "entity.wither.ambient", f.x, f.y, f.z, 0.8, 0.5 + k * 0.5);
        if (t % 4 === 0) sarsintiVer(S, 3, 0.15 + k * 0.4);
    });
    // KO uçuşu
    pen(344, 363, function (S, c, t) {
        var f = merkez(S.T);
        fx(S.w, "largesmoke", f.x, f.y, f.z, 4, 0.3, 0.3, 0.3, 0.03);
        fx(S.w, "crit", f.x, f.y, f.z, 8, 0.4, 0.4, 0.4, 0.25);
        fx(S.w, "flame", f.x, f.y, f.z, 4, 0.3, 0.3, 0.3, 0.03);
        fx(S.w, "fireworksSpark", f.x, f.y, f.z, 4, 0.3, 0.3, 0.3, 0.2);
        if (t % 4 === 0) ses(S, "item.elytra.flying", f.x, f.y, f.z, 0.8, 1.0);
        if (t === 344) { fx(S.w, "hugeexplosion", f.x, f.y, f.z, 1, 0, 0, 0, 0); }
    });
    // KO sonrası şok halkaları
    pen(343, 356, function (S, c, t) {
        var f = ayak(S.E), r = 1 + (t - 343) * 1.2;
        halkaY(S.w, "fireworksSpark", S.E.pos.x + S.E.fwd.x * 0.6, S.E.pos.y + 0.2, S.E.pos.z + S.E.fwd.z * 0.6, r, 36, 0);
        halkaY(S.w, "cloud", S.E.pos.x + S.E.fwd.x * 0.6, S.E.pos.y + 0.3, S.E.pos.z + S.E.fwd.z * 0.6, r * 0.8, 28, 1);
    });
    // Bayılma yıldızları
    pen(366, 9999, function (S, c, t) {
        var h = S.T.pos;
        for (var i = 0; i < 4; i++) {
            var a = t * 0.18 + i * 1.5708;
            fx(S.w, "magicCrit", h.x + Math.cos(a) * 0.55, h.y + 0.55 + Math.sin(t * 0.1 + i) * 0.1, h.z + Math.sin(a) * 0.55, 1, 0, 0, 0, 0);
        }
        if (t % 20 === 0) fx(S.w, "note", h.x, h.y + 1.0, h.z, 1, 0.3, 0.2, 0.3, 1);
        if (t % 40 === 0 && t < TE + 190) ses(S, "entity.player.breath", h.x, h.y, h.z, 0.7, 0.6);
    });
    // Zafer: havai fişek
    pen(384, TE, function (S, c, t) {
        var e = S.E.pos;
        for (var i = 0; i < 4; i++) toz(S.w, e.x + Math.cos(t * 0.3 + i * 1.57) * 0.8, e.y + ((t * 0.1 + i) % 2.2), e.z + Math.sin(t * 0.3 + i * 1.57) * 0.8, 1.0, 0.8, 0.2, 1);
        if ((t - 384) % 9 === 0) {
            var bx = e.x + rnd(-3, 3), by = e.y + rnd(4, 8), bz = e.z + rnd(-3, 3);
            fx(S.w, "fireworksSpark", bx, by, bz, 40, 0.8, 0.8, 0.8, 0.25);
            kureFx(S.w, "totem", bx, by, bz, 1.2, 14);
            ses(S, "entity.firework.blast", bx, by, bz, 1.2, rnd(0.8, 1.2));
            ses(S, "entity.firework.twinkle", bx, by, bz, 1.0, rnd(0.9, 1.3));
        }
    });
    return W;
}

var EVENTS = olaylariKur();
var WINDOWS = pencereleriKur();

// =====================================================================
//  YÖNETMEN
// =====================================================================
function hedefBulOyuncu(c, p, w) {
    var hedef = null;
    try { var o = c.getObject(); if (o && o.isPlayer() && !o.isSame(p)) return o; } catch (e) {}
    var q = pos(p), h = 1.62;
    try { h = N(p.getEyeHeight()); } catch (e2) {}
    var gz = { x: q.x, y: q.y + h, z: q.z }, l = p.getLook(), best = 1e9;
    try {
        var L = w.getEntities(q.x, q.y, q.z, CONFIG.menzil);
        for (var i = 0; i < L.size(); i++) {
            var e = L.get(i);
            if (!e || !e.isPlayer() || e.isSame(p)) continue;
            var ep = pos(e), vx = ep.x - gz.x, vy = ep.y + 1.0 - gz.y, vz = ep.z - gz.z;
            var t = vx * N(l.x) + vy * N(l.y) + vz * N(l.z);
            if (t < 0.4 || t > CONFIG.menzil) continue;
            var px = vx - N(l.x) * t, py = vy - N(l.y) * t, pz = vz - N(l.z) * t;
            var perp = Math.sqrt(px * px + py * py + pz * pz);
            if (perp > 1.6 + t * 0.08) continue;
            var sc = perp + t * 0.02;
            if (sc < best) { best = sc; hedef = e; }
        }
    } catch (e3) {}
    return hedef;
}

function dovusBitir(ctx, S, sebep) {
    var f, i, fl = [S.E, S.T];
    for (i = 0; i < 2; i++) {
        f = fl[i];
        var pl = oyuncuAl(ctx, f.ad);
        if (!pl) continue;
        if (f.base) morphUygula(pl, f.base);
        iksirKaldir(pl, "resistance"); iksirKaldir(pl, "slowness"); iksirKaldir(pl, "blindness");
        try { if (typeof pl.setVelocity === "function") pl.setVelocity(0, 0, 0); } catch (e) {}
        try { pl.getStates().setNumber("dv_aktif", 0); } catch (e2) {}
    }
    if (sebep) {
        var e1 = oyuncuAl(ctx, S.E.ad);
        if (e1) { try { e1.send(sebep); } catch (e3) {} }
    }
}

function dovusBaslat(c, p, t, w) {
    var pe = pos(p), tp = pos(t);
    var dx = tp.x - pe.x, dz = tp.z - pe.z, L = Math.sqrt(dx * dx + dz * dz);
    var u;
    if (L < 0.3) { var lk = p.getLook(); var ll = Math.sqrt(N(lk.x) * N(lk.x) + N(lk.z) * N(lk.z)) || 1; u = { x: N(lk.x) / ll, z: N(lk.z) / ll }; }
    else u = { x: dx / L, z: dz / L };
    var O = { x: (pe.x + tp.x) / 2, y: pe.y, z: (pe.z + tp.z) / 2 };
    var alan = alanOlc(w, O, u, Math.floor(pe.y));
    if (alan.kF < CONFIG.gerekliAlan || alan.kB < CONFIG.gerekliAlan) {
        try { p.send("§c[Dövüş] Burada yeterli boş alan yok. Daha açık bir yerde dene."); } catch (e) {}
        return;
    }
    var faint = Math.max(40, CONFIG.bayilmaTick);
    var bE = morphMetni(p), bT = morphMetni(t);
    var token = Math.floor(Math.random() * 900000) + 100000;

    var S = {
        w: w, O: O, u: u, s: { x: -u.z, z: u.x }, y0: pe.y, kF: alan.kF, kB: alan.kB, t: 0, shake: { bit: 0, amp: 0 }, tok: token, faint: faint,
        E: { p: p, ad: pName(p), base: bE, baz: bE ? tabanHazirla(bE) : null, K: KEY_E(faint), pos: pos(p), fwd: { x: u.x, z: u.z }, yatik: false },
        T: { p: t, ad: pName(t), base: bT, baz: bT ? tabanHazirla(bT) : null, K: KEY_T(faint), pos: pos(t), fwd: { x: -u.x, z: -u.z }, yatik: false }
    };
    S.E.pos.y = pe.y; S.T.pos.y = pe.y;
    var fl = [S.E, S.T], i;
    for (i = 0; i < 2; i++) {
        var st = fl[i].p.getStates();
        st.setNumber("dv_aktif", 1); st.setNumber("dv_tok", token);
        iksir(fl[i].p, "resistance", TE + faint + 140, 4);
    }
    try { p.send("§a[Dövüş] §fBaşlıyor: §e" + S.E.ad + " §7vs §c" + S.T.ad); } catch (e0) {}

    c.scheduleScript(1, function dongu(ctx) {
        try {
            var pe2 = oyuncuAl(ctx, S.E.ad), pt2 = oyuncuAl(ctx, S.T.ad);
            if (!pe2 || !pt2) { dovusBitir(ctx, S, "§c[Dövüş] Bir oyuncu bağlantısı koptu, dövüş iptal."); return; }
            if (gn(pe2.getStates(), "dv_tok") !== S.tok || gn(pt2.getStates(), "dv_tok") !== S.tok) { dovusBitir(ctx, S, "§e[Dövüş] İptal edildi."); return; }
            S.E.p = pe2; S.T.p = pt2;
            S.w = ctx.getWorld ? (ctx.getWorld() || S.w) : S.w;

            var t0 = S.t, bitis = TE + S.faint + 44;
            var eSerbest = t0 > TE;

            // Konumları hesapla
            var fr = {}, ids = ["E", "T"], k;
            for (k = 0; k < 2; k++) {
                var F = S[ids[k]];
                if (ids[k] === "E" && eSerbest) continue;
                var r = kareHesapla(F.K, t0), a = r.a * (r.a >= 0 ? S.kF : S.kB);
                var x = S.O.x + S.u.x * a + S.s.x * r.b, z = S.O.z + S.u.z * a + S.s.z * r.b;
                var gy = zeminBul(S.w, x, S.y0, z);
                fr[ids[k]] = { x: x, y: gy + r.h, z: z, r: r };
            }
            // Bakış yönleri
            var ep = fr.E ? fr.E : null, tp2 = fr.T;
            if (ep) {
                var dxe = tp2.x - ep.x, dze = tp2.z - ep.z;
                ep.yaw = Math.atan2(-dxe, dze) * 180 / Math.PI + ep.r.dy;
                tp2.yaw = Math.atan2(dxe, -dze) * 180 / Math.PI + tp2.r.dy;
            } else {
                tp2.yaw = Math.atan2(S.u.x, -S.u.z) * 180 / Math.PI + tp2.r.dy;
            }
            // Uygula
            var sk = (S.shake.bit > t0) ? S.shake.amp : 0;
            for (k = 0; k < 2; k++) {
                var Fk = S[ids[k]], d = fr[ids[k]];
                if (!d) continue;
                var pl = Fk.p;
                var jx = sk ? rnd(-sk, sk) * 0.05 : 0, jz = sk ? rnd(-sk, sk) * 0.05 : 0;
                try { pl.setPosition(d.x + jx, d.y, d.z + jz); } catch (e1) {}
                try { if (typeof pl.setVelocity === "function") pl.setVelocity(0, 0, 0); } catch (e2) {}
                try { pl.setFallDistance(0); } catch (e5) {}
                var yaw = d.yaw + (sk ? rnd(-sk, sk) * 2.2 : 0);
                var pit = (d.r.pose === "knockdown" || d.r.pose === "knockout") ? 10 : 6;
                pit += sk ? rnd(-sk, sk) * 1.6 : 0;
                try { pl.setRotations(pit, yaw, yaw); } catch (e3) { try { pl.setRotation(yaw, pit); } catch (e4) {} }
                Fk.pos = { x: d.x, y: d.y, z: d.z };
                var rad = d.yaw * Math.PI / 180;
                Fk.fwd = { x: -Math.sin(rad), z: Math.cos(rad) };
                Fk.yatik = (d.r.P.arx < -45 && d.r.P.ay < -7);
                if (Fk.baz) morphUygula(pl, nbtUret(Fk.baz, d.r.P));
            }

            // Olaylar
            var q;
            for (q = 0; q < EVENTS.length; q++) if (EVENTS[q].t === t0) { try { EVENTS[q].f(S, ctx); } catch (ee) { hata("ev" + EVENTS[q].t + ": " + ee); } }
            for (q = 0; q < WINDOWS.length; q++) if (t0 >= WINDOWS[q].a && t0 <= WINDOWS[q].b) { try { WINDOWS[q].f(S, ctx, t0); } catch (ew) { hata("pen" + WINDOWS[q].a + ": " + ew); } }

            // Ezoic serbest kalır
            if (t0 === TE + 1) {
                if (S.E.base) morphUygula(pe2, S.E.base);
                iksirKaldir(pe2, "resistance");
                try { pe2.getStates().setNumber("dv_aktif", 0); } catch (e6) {}
            }
            // Hedef uyanır
            if (t0 === TE + S.faint) {
                try { pt2.send("§e[Dövüş] Kendine geliyorsun..."); } catch (e7) {}
                ses(S, "entity.player.levelup", S.T.pos.x, S.T.pos.y, S.T.pos.z, 0.6, 0.7);
                iksirKaldir(pt2, "slowness");
            }

            S.t++;
            if (S.t > bitis) { dovusBitir(ctx, S, null); return; }
            ctx.scheduleScript(1, dongu);
        } catch (err) {
            hata("dongu: " + err);
            dovusBitir(ctx, S, "§c[Dövüş] Hata: " + err);
        }
    });
}

// =====================================================================
//  GİRİŞ NOKTALARI
// =====================================================================
function main(c) {
    var p = c.getSubject();
    if (!p || !p.isPlayer()) return;
    if (CONFIG.sahip !== "" && pName(p) !== CONFIG.sahip) {
        try { p.send("§c[Dövüş] Bu script sadece " + CONFIG.sahip + " için."); } catch (e) {}
        return;
    }
    if (gn(p.getStates(), "dv_aktif") === 1) { try { p.send("§c[Dövüş] Zaten bir dövüş sürüyor. Durdurmak için iptal çalıştır."); } catch (e1) {} return; }
    var w = c.getWorld();
    var hedef = hedefBulOyuncu(c, p, w);
    if (!hedef) { try { p.send("§c[Dövüş] Bir oyuncuya bakmalısın (menzil " + CONFIG.menzil + " blok)."); } catch (e2) {} return; }
    if (gn(hedef.getStates(), "dv_aktif") === 1) { try { p.send("§c[Dövüş] Hedef zaten bir dövüşte."); } catch (e3) {} return; }
    dovusBaslat(c, p, hedef, w);
}

function iptal(c) {
    var p = c.getSubject();
    if (!p) return;
    try { p.getStates().setNumber("dv_tok", 0); p.getStates().setNumber("dv_aktif", 0); } catch (e) {}
    try { p.send("§e[Dövüş] İptal komutu gönderildi, bir sonraki tick'te herkes serbest kalır."); } catch (e2) {}
    // Yakındaki oyuncuların da kilidini aç
    try {
        var q = pos(p), L = c.getWorld().getEntities(q.x, q.y, q.z, 40);
        for (var i = 0; i < L.size(); i++) { var e = L.get(i); if (e && e.isPlayer()) { e.getStates().setNumber("dv_tok", 0); e.getStates().setNumber("dv_aktif", 0); } }
    } catch (e3) {}
}
