// =====================================================================
//  YEŞİL KISKAÇ — ENERJİ ELİ (Mappet 1.12.2)
// =====================================================================
//  KULLANIM : Bir canlıya (oyuncuya) bak ve main fonksiyonunu çalıştır
//             (item / tuş / komut tetikleyicisi).
//  AKIŞ     : 1) Sağ kolun kalkıp hedefe uzanır, avucunda yeşil enerji toplanır
//             2) Elinden hedefin gövdesine yavaşça yeşil reddust akar
//             3) Gövde kavranır (kilitlenir, parmak halkası daralır)
//             4) Yeşil enerji ayaktan başa doğru yavaşça vücudu kaplar
//             5) Enerji içeri çöker, bir anda PATLAMA: bloklar etrafa dağılır
//             6) Hedef serbest kalır, kırılan bloklar geri gelir
//  PARTICLE : Sadece yeşil reddust.  POZ: morph'unun CustomPose uzuvları.
// =====================================================================

var CONFIG = {
    sahip:          "OyuncuAdi",   // boş "" bırakırsan herkes kullanabilir
    menzil:         30,        // hedef arama menzili
    kopmaMesafesi:  48,        // hedef bu kadar uzaklaşırsa işlem iptal olur
    hasar:          20,        // patlamada verilen hasar (0 = hasarsız)
    geriItme:       1.2,       // patlamada dışa itme gücü
    patlamaYaricap: 4.5,       // hasar / itme alanı
    kirmaYaricap:   2.6,       // kırılan blok alanı (restoreTick sonra geri gelir)
    restoreTick:    100,       // bloklar kaç tick sonra geri gelsin (100 = 5 sn)
    enkaz:          28,        // etrafa saçılan blok sayısı
    vanillaPatlama: false,     // true: ek olarak vanilla patlama parçacığı çıkar
    boyut:          64         // displayMorph parametresi (önceki scriptlerle aynı)
};

// Zamanlama (tick): 20 tick = 1 saniye
var T_KALDIR = 16;    // kol kalkar
var T_AKIS   = 40;    // yeşil akış hedefe ulaşır
var T_TUT    = 20;    // gövde kavranır
var T_SARMA  = 80;    // vücut yavaşça kaplanır
var T_SIKIS  = 10;    // enerji içeri çöker
var T1 = T_KALDIR;
var T2 = T1 + T_AKIS;
var T3 = T2 + T_TUT;
var T4 = T3 + T_SARMA;
var T5 = T4 + T_SIKIS;    // PATLAMA ANI
var T_SON = T5 + 18;      // kol poz animasyonunun toplam süresi

var YESIL = [
    [0.05, 1.0, 0.25], [0.02, 0.85, 0.20], [0.25, 1.0, 0.45],
    [0.02, 0.65, 0.15], [0.55, 1.0, 0.60]
];

var SES = {
    hazir:   "minecraft:entity.evocation_illager.prepare_summon",
    portal:  "minecraft:block.portal.ambient",
    tetik:   "minecraft:block.portal.trigger",
    bakis:   "minecraft:entity.endermen.stare",
    vizilti: "minecraft:block.beacon.activate",
    uğultu:  "minecraft:block.beacon.ambient",
    kavra:   "minecraft:block.anvil.place",
    bas:     "minecraft:block.note.bass",
    lanet:   "minecraft:entity.elder_guardian.curse",
    patla:   "minecraft:entity.generic.explode",
    kirBlok: "minecraft:entity.wither.break_block",
    cam:     "minecraft:block.glass.break",
    gok:     "minecraft:entity.lightning.thunder",
    tas:     "minecraft:block.stone.break"
};

// =====================================================================
//  GENEL YARDIMCILAR
// =====================================================================
function nowMs() { return Number(new Date().getTime()); }
function pName(p) { return String(p.getName()); }
function sinirla(v, a, b) { return Math.max(a, Math.min(b, v)); }
function yumusat(t) { t = sinirla(t, 0, 1); return t * t * (3 - 2 * t); }
function easeOut(v) { v = sinirla(v, 0, 1); return 1 - (1 - v) * (1 - v); }
function easeIn(v) { v = sinirla(v, 0, 1); return v * v; }
function lerp(a, b, t) { return a + (b - a) * t; }
function snd(w, id, x, y, z, v, pt) { try { w.playSound(id, x, y, z, v, pt); } catch (e) {} }
function fx(w, n, x, y, z, c, dx, dy, dz, s) {
    try { var t = mappet.getParticleType(n); if (t) w.spawnParticles(t, true, x, y, z, c, dx, dy, dz, s); } catch (e) {}
}
function hata(p, ad, e) { try { p.send("§c[Yeşil Kıskaç] " + ad + " hatası: " + e); } catch (x) {} }

function iksir(e, ad, sure, seviye) {
    try { var pt = mappet.getPotion(ad); if (pt) e.applyPotion(pt, sure, seviye, false); } catch (ex) {}
}
function iksirKaldir(e, ad) {
    try { var pt = mappet.getPotion(ad); if (pt && e.hasPotion(pt)) e.removePotion(pt); } catch (ex) {}
}
function norm3(x, y, z) {
    var l = Math.sqrt(x * x + y * y + z * z);
    if (l < 0.0001) return { x: 0, y: 0, z: 1 };
    return { x: x / l, y: y / l, z: z / l };
}

// ---- Yeşil reddust ----
var T_RED = null;
function tipRed() {
    if (!T_RED) { try { T_RED = mappet.getParticleType("reddust"); } catch (e) {} }
    return T_RED;
}
function yesil(w, x, y, z, n, j) {
    var t = tipRed();
    if (!t) return;
    for (var i = 0; i < n; i++) {
        var c = YESIL[Math.floor(Math.random() * YESIL.length)];
        try {
            w.spawnParticles(t, true, x + (Math.random() - 0.5) * j, y + (Math.random() - 0.5) * j,
                             z + (Math.random() - 0.5) * j, 0, c[0], c[1], c[2], 1.0);
        } catch (e) {}
    }
}
function yesilKure(w, cx, cy, cz, r, n) {
    for (var i = 0; i < n; i++) {
        var th = Math.random() * Math.PI * 2, ph = Math.acos(2 * Math.random() - 1);
        yesil(w, cx + r * Math.sin(ph) * Math.cos(th), cy + r * Math.cos(ph), cz + r * Math.sin(ph) * Math.sin(th), 1, 0.04);
    }
}
function yesilHalka(w, cx, cy, cz, r, n, j) {
    for (var i = 0; i < n; i++) {
        var a = (i / n) * Math.PI * 2;
        yesil(w, cx + Math.cos(a) * r, cy, cz + Math.sin(a) * r, 1, j);
    }
}

function goster(w, m, sure, x, y, z, yaw, pitch) {
    if (!m) return;
    try { w.displayMorph(m, sure, x, y, z, yaw, pitch, CONFIG.boyut, null); } catch (e) {}
}

function gecirgen(id) {
    id = String(id);
    return id === "minecraft:air" || id === "minecraft:tallgrass" || id === "minecraft:double_plant" ||
           id === "minecraft:yellow_flower" || id === "minecraft:red_flower" || id === "minecraft:snow_layer" ||
           id === "minecraft:vine" || id === "minecraft:deadbush" || id === "minecraft:sapling" ||
           id === "minecraft:fire" || id === "minecraft:torch" || id === "minecraft:carpet";
}
function yuzeyY(w, x, z, y0) {
    var bx = Math.floor(x), bz = Math.floor(z);
    for (var y = Math.floor(y0) + 2; y >= Math.floor(y0) - 6; y--) {
        try {
            var b = w.getBlock(bx, y, bz).getBlockId();
            var ust = w.getBlock(bx, y + 1, bz).getBlockId();
            if (!gecirgen(b) && gecirgen(ust)) return y + 1;
        } catch (e) {}
    }
    return y0;
}

// ---- Blok kırma (hepsi geri gelir) ----
function geriYukle(c, x, y, z, state) {
    c.scheduleScript(CONFIG.restoreTick, function (cc) {
        try {
            var ww = cc.getWorld();
            if (ww.getBlock(x, y, z).getBlockId() !== "minecraft:air") return;
            ww.setBlock(state, x, y, z);
        } catch (e) {}
    });
}
function patlat(c, cx, cy, cz, r) {
    var w = c.getWorld(), air = mappet.createBlockState("minecraft:air", 0), r2 = r * r;
    for (var x = Math.floor(cx - r); x <= Math.floor(cx + r); x++) {
        for (var y = Math.floor(cy - r); y <= Math.floor(cy + r); y++) {
            for (var z = Math.floor(cz - r); z <= Math.floor(cz + r); z++) {
                var dx = x + 0.5 - cx, dy = y + 0.5 - cy, dz = z + 0.5 - cz;
                if (dx * dx + dy * dy + dz * dz > r2) continue;
                try {
                    var bs = w.getBlock(x, y, z), id = bs.getBlockId();
                    if (id === "minecraft:air" || id === "minecraft:bedrock" || id === "minecraft:barrier") continue;
                    if (w.getTileEntity(x, y, z) !== null) continue;
                    w.setBlock(air, x, y, z);
                    geriYukle(c, x, y, z, bs);
                } catch (e) {}
            }
        }
    }
}

// ---- Hedef bulma (bakılan canlı) ----
function hedefBul(w, p, range) {
    var pos = p.getPosition(), look = p.getLook(), best = null, bestDot = 0.55;
    var ents = w.getEntities(pos.x, pos.y, pos.z, range);
    for (var i = 0; i < ents.size(); i++) {
        var e = ents.get(i);
        if (e.isSame(p) || !e.isLivingBase()) continue;
        var ep = e.getPosition();
        var dx = ep.x - pos.x, dy = ep.y + e.getHeight() / 2 - (pos.y + p.getEyeHeight()), dz = ep.z - pos.z;
        var len = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (len < 0.01 || len > range) continue;
        var dot = (dx / len) * look.x + (dy / len) * look.y + (dz / len) * look.z;
        if (dot > bestDot) { bestDot = dot; best = e; }
    }
    return best;
}

// =====================================================================
//  CUSTOMPOSE MOTORU (gönderdiğin scriptlerden)
// =====================================================================
var K_POSE = "yt_pose";
var UZUV_SIRASI = [
    "anchor", "body", "head", "left_arm", "right_arm", "left_leg", "right_leg",
    "bodywear", "left_armwear", "right_armwear", "left_legwear", "right_legwear", "outer"
];
var ALEX_P = {
    anchor: [0, 16, 0], body: [0, 8, 0], head: [0, 8, 0],
    left_arm: [5.5, -2, 0], right_arm: [-5.5, -2, 0],
    left_leg: [2, -12, 0], right_leg: [-2, -12, 0],
    bodywear: [0, -6, 0], left_armwear: [0, -4, 0], right_armwear: [0, -4, 0],
    left_legwear: [0, -6, 0], right_legwear: [0, -6, 0], outer: [0, 4, 0]
};
var PARAMETRELER = [
    "tb", "ay", "arx", "ary", "arz", "bx", "by", "bz", "hx", "hy", "hz",
    "rax", "ray", "raz", "lax", "lay", "laz", "rlx", "rly", "rlz", "llx", "lly", "llz"
];

function eslestir(s, bas) {
    var d = 0, tirnak = false;
    for (var i = bas; i < s.length; i++) {
        var ch = s.charAt(i);
        if (tirnak) { if (ch === "\\") i++; else if (ch === "\"") tirnak = false; continue; }
        if (ch === "\"") { tirnak = true; continue; }
        if (ch === "{") d++;
        else if (ch === "}") { d--; if (d === 0) return i; }
    }
    return -1;
}
function ustSeviyeBol(g) {
    var out = [], d = 0, tirnak = false, bas = 0;
    for (var i = 0; i < g.length; i++) {
        var ch = g.charAt(i);
        if (tirnak) { if (ch === "\\") i++; else if (ch === "\"") tirnak = false; continue; }
        if (ch === "\"") { tirnak = true; continue; }
        if (ch === "[" || ch === "{") d++;
        else if (ch === "]" || ch === "}") d--;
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
        var anahtar = pc.substring(0, kolon), deger = pc.substring(kolon + 1);
        if (anahtar === "P" && deger.charAt(0) === "[") u.p = sayiDizisi(deger.substring(1, deger.length - 1));
        else if (anahtar === "R" && deger.charAt(0) === "[") u.r = sayiDizisi(deger.substring(1, deger.length - 1));
        else if (anahtar === "S" && deger.charAt(0) === "[") u.s = sayiDizisi(deger.substring(1, deger.length - 1));
        else u.ek.push(pc);
    }
    return u;
}
function poseAyir(snbt) {
    var ci = snbt.indexOf("CustomPose:{");
    if (ci < 0) return null;
    var ac = ci + "CustomPose:".length, kp = eslestir(snbt, ac);
    if (kp < 0) return null;
    var ic = snbt.substring(ac + 1, kp);
    var sm = /Size:\[[^\]]*\]/.exec(ic);
    var size = sm ? sm[0].substring(5) : "[0.6f,1.8f,0.6f]";
    var sonuc = { once: snbt.substring(0, ci), sonra: snbt.substring(kp + 1), size: size, limbler: [], virgul: false };
    var pi = ic.indexOf("Poses:{");
    if (pi < 0) return sonuc;
    var pac = pi + "Poses:".length, pkp = eslestir(ic, pac);
    if (pkp < 0) return sonuc;
    var pic = ic.substring(pac + 1, pkp), i = 0;
    while (i < pic.length) {
        var kolon = pic.indexOf(":", i);
        if (kolon < 0) break;
        var ad = pic.substring(i, kolon).replace(/^[\s,]+|\s+$/g, "");
        var acik = pic.indexOf("{", kolon);
        if (acik < 0) break;
        var kapa = eslestir(pic, acik);
        if (kapa < 0) break;
        sonuc.limbler.push(uzuvAyristir(ad, pic.substring(acik + 1, kapa)));
        i = kapa + 1;
    }
    return sonuc;
}
function varsayilanBaz(snbt) {
    var mm = /Name:"([^"]*)"/.exec(snbt);
    var model = mm ? String(mm[1]).toLowerCase() : "";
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
function bosPoz() { var o = {}; for (var i = 0; i < PARAMETRELER.length; i++) o[PARAMETRELER[i]] = 0; return o; }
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
        var p = L.p !== null ? L.p.slice() : null;
        var r = L.r !== null ? L.r.slice() : null;
        var s = L.s !== null ? L.s.slice() : null;
        var ek = L.ek.slice();
        if (dn !== undefined) {
            var br = L.r !== null ? L.r : [0, 0, 0];
            r = [br[0] * P.tb + dn.x, br[1] * P.tb + dn.y, br[2] * P.tb + dn.z];
            if (L.ad === "anchor" && p !== null) p[1] += P.ay;
            if (dn.sabit) {
                var varMi = false;
                for (var k = 0; k < ek.length; k++) { if (ek[k].indexOf("F:") === 0) varMi = true; }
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
    return baz.once + "CustomPose:{Size:" + baz.size + ",Poses:{" + parcalar.join(",") + "}}" +
           (baz.virgul ? "," : "") + baz.sonra;
}
function morphMetni(p) {
    var m = null;
    try { m = p.getMorph(); } catch (e) {}
    if (!m) return null;
    var t = null;
    try { t = m.toNBT(); } catch (e1) {}
    if (!t) {
        try {
            var C = Java.type("net.minecraft.nbt.NBTTagCompound"), tag = new C();
            m.toNBT(tag); t = tag;
        } catch (e2) {}
    }
    if (!t) return null;
    var s = String(t);
    return s.charAt(0) === "{" ? s : null;
}
function morphUygula(p, snbt) {
    if (!p || !snbt) return false;
    try { p.setMorph(mappet.createMorph(snbt)); return true; } catch (e) { return false; }
}

function poz(o) {
    var P = bosPoz();
    P.tb = 1;
    for (var k in o) { if (o.hasOwnProperty(k)) P[k] = o[k]; }
    return P;
}
function seqPoz(kfs, t) {
    if (t <= kfs[0].t) return poz(kfs[0].o);
    for (var i = 0; i < kfs.length - 1; i++) {
        var a = kfs[i], b = kfs[i + 1];
        if (t <= b.t) return pozKarisim(poz(a.o), poz(b.o), yumusat((t - a.t) / Math.max(0.0001, b.t - a.t)));
    }
    return poz(kfs[kfs.length - 1].o);
}
function poseCal(c, p, kfs, tick, mod) {
    try {
        var st = p.getStates();
        if (Number(st.getNumber(K_POSE)) === 1 && nowMs() - Number(st.getNumber(K_POSE + "_hb")) < 1500) return;
        var base = morphMetni(p);
        if (base === null) return;
        var baz = tabanHazirla(base), token = nowMs(), ad = pName(p), f = 0;
        var all = [{ t: 0, o: {} }].concat(kfs, [{ t: 1, o: {} }]);
        st.setNumber(K_POSE, 1);
        st.setNumber(K_POSE + "_tok", token);
        c.scheduleScript(1, function dongu(ctx) {
            var pl = ctx.getServer().getPlayer(ad);
            if (!pl) return;
            var ps = pl.getStates();
            if (Number(ps.getNumber(K_POSE + "_tok")) !== token) return;
            if (Number(ps.getNumber(K_POSE + "_iptal")) === token) {
                morphUygula(pl, base); ps.setNumber(K_POSE, 0); return;
            }
            ps.setNumber(K_POSE + "_hb", nowMs());
            if (f >= tick) { morphUygula(pl, base); ps.setNumber(K_POSE, 0); return; }
            var t = f / Math.max(1, tick - 1);
            var P = seqPoz(all, t);
            if (mod) mod(P, t);
            morphUygula(pl, nbtUret(baz, P));
            f++;
            ctx.scheduleScript(1, dongu);
        });
    } catch (e) {}
}
function poseDurdur(p) {
    try {
        var s = p.getStates();
        s.setNumber(K_POSE + "_iptal", Number(s.getNumber(K_POSE + "_tok")));
    } catch (e) {}
}

// =====================================================================
//  EL / OMUZ KONUMU
// =====================================================================
function omuzPoz(pl) {
    var pp = pl.getPosition(), yaw = Number(pl.getYaw()) * Math.PI / 180;
    var fx0 = -Math.sin(yaw), fz0 = Math.cos(yaw), rx = -fz0, rz = fx0;
    return { x: pp.x + rx * 0.38, y: pp.y + 1.38, z: pp.z + rz * 0.38, fx: fx0, fz: fz0 };
}
function elKonum(pl, B, ext) {
    var o = omuzPoz(pl), d = norm3(B.x - o.x, B.y - o.y, B.z - o.z), L = 0.5 + 0.6 * ext;
    var ex = o.x + d.x * L, ey = o.y + d.y * L, ez = o.z + d.z * L;
    var ax = o.x + o.fx * 0.1, ay = o.y - 0.55, az = o.z + o.fz * 0.1;
    var y = lerp(ay, ey, ext);
    if (ext < 1) y += Math.sin(ext * Math.PI) * 0.6;
    return { x: lerp(ax, ex, ext), y: y, z: lerp(az, ez, ext) };
}

// =====================================================================
//  EFEKT ÇİZİMLERİ
// =====================================================================
function akisCiz(w, A, B, f, t) {
    var dx = B.x - A.x, dy = B.y - A.y, dz = B.z - A.z, L = Math.sqrt(dx * dx + dy * dy + dz * dz);
    if (L < 0.3) return;
    var d = { x: dx / L, y: dy / L, z: dz / L };
    var ux = -d.z, uz = d.x, ul = Math.sqrt(ux * ux + uz * uz);
    if (ul < 0.001) { ux = 1; uz = 0; ul = 1; }
    ux /= ul; uz /= ul;
    var vx = d.y * uz, vy = d.z * ux - d.x * uz, vz = -d.y * ux;
    var uzun = L * f, ara = 0.42, akis = (t * 0.14) % ara;
    for (var s = akis; s <= uzun; s += ara) {
        var kk = s / L, ang = s * 1.7 - t * 0.35, rad = 0.07 + 0.15 * Math.sin(Math.PI * kk);
        var cx = A.x + d.x * s, cy = A.y + d.y * s, cz = A.z + d.z * s;
        var c1 = Math.cos(ang) * rad, s1 = Math.sin(ang) * rad;
        yesil(w, cx + ux * c1 + vx * s1, cy + vy * s1, cz + uz * c1 + vz * s1, 1, 0.02);
        yesil(w, cx - ux * c1 - vx * s1, cy - vy * s1, cz - uz * c1 - vz * s1, 1, 0.02);
        if (((s / ara) | 0) % 2 === 0) yesil(w, cx, cy, cz, 1, 0.03);
    }
    if (f < 1) {
        var hx = A.x + d.x * uzun, hy = A.y + d.y * uzun, hz = A.z + d.z * uzun;
        yesil(w, hx, hy, hz, 7, 0.28);
        yesil(w, hx, hy, hz, 3, 0.08);
    }
}

function profil(fr) {
    if (fr < 0.42) return 0.34;
    if (fr < 0.8) return 0.46;
    return 0.3;
}

function kavraCiz(w, L, hh, yon, gk, t) {
    var rr = lerp(1.35, 0.5, easeOut(gk)), cy = L.y + hh * 0.55;
    for (var i = 0; i < 18; i++) {
        var a = (i / 18) * Math.PI * 2 + t * 0.05;
        yesil(w, L.x + Math.cos(a) * rr, cy, L.z + Math.sin(a) * rr, 1, 0.03);
    }
    for (var f = 0; f < 4; f++) {
        var fa = yon + (f - 1.5) * 0.48;
        for (var k = -4; k <= 4; k++) {
            var rk = rr + 0.04 + (1 - easeOut(gk)) * 0.14 * Math.abs(k) * 0.4;
            yesil(w, L.x + Math.cos(fa) * rk, cy + k * 0.09, L.z + Math.sin(fa) * rk, 1, 0.0);
        }
    }
    for (var q = 0; q < 6; q++) {
        var ta = yon + Math.PI;
        yesil(w, L.x + Math.cos(ta) * (rr + 0.03), cy + 0.25 - q * 0.08, L.z + Math.sin(ta) * (rr + 0.03), 1, 0.0);
    }
}

function sarmaCiz(w, L, hh, cov, t, lift) {
    var covH = cov * hh * 1.05, taban = L.y + lift;
    for (var yy = 0.05; yy <= covH; yy += 0.25) {
        var r = profil(yy / hh) + 0.06;
        for (var k = 0; k < 6; k++) {
            var a = Math.random() * Math.PI * 2;
            yesil(w, L.x + Math.cos(a) * r, taban + yy, L.z + Math.sin(a) * r, 1, 0.04);
        }
    }
    for (var s = 0; s < 3; s++) {
        for (var y2 = 0; y2 <= covH; y2 += 0.1) {
            var a2 = t * 0.22 + y2 * 7 + s * 2.094, r2 = profil(y2 / hh) + 0.12;
            yesil(w, L.x + Math.cos(a2) * r2, taban + y2, L.z + Math.sin(a2) * r2, 1, 0.0);
        }
    }
    var kr = profil(covH / hh) + 0.1;
    for (var e = 0; e < 14; e++) {
        var ea = (e / 14) * Math.PI * 2 + t * 0.3;
        yesil(w, L.x + Math.cos(ea) * kr, taban + covH, L.z + Math.sin(ea) * kr, 1, 0.02);
    }
    for (var f = 0; f < 5; f++) {
        yesil(w, L.x + (Math.random() - 0.5) * 0.7, taban + Math.random() * covH, L.z + (Math.random() - 0.5) * 0.7, 1, 0.0);
    }
}

// =====================================================================
//  ENKAZ — etraftaki gerçek blokların kopyaları saçılır
// =====================================================================
function enkazBaslat(ctx, B) {
    var ww = ctx.getWorld(), ids = [], seen = {};
    for (var dx = -3; dx <= 3; dx++) {
        for (var dz = -3; dz <= 3; dz++) {
            try {
                var gy = yuzeyY(ww, B.x + dx, B.z + dz, B.y) - 1;
                var id = String(ww.getBlock(Math.floor(B.x + dx), gy, Math.floor(B.z + dz)).getBlockId());
                if (gecirgen(id) || id === "minecraft:bedrock" || id.indexOf("water") >= 0 || id.indexOf("lava") >= 0) continue;
                if (!seen[id]) { seen[id] = 1; ids.push(id); }
            } catch (e) {}
        }
    }
    ids = ids.slice(0, 8);
    ids.push("minecraft:emerald_block");
    ids.push("minecraft:slime");
    var mor = [];
    for (var i = 0; i < ids.length; i++) {
        try { mor.push(mappet.createMorph('{Name:"block",Block:"' + ids[i] + '"}')); } catch (e2) {}
    }
    if (mor.length === 0) return;
    var list = [];
    for (var k = 0; k < CONFIG.enkaz; k++) {
        var a = Math.random() * Math.PI * 2, sp = 0.35 + Math.random() * 0.8;
        list.push({ m: mor[Math.floor(Math.random() * mor.length)],
                    x: B.x + (Math.random() - 0.5) * 0.8, y: B.y + (Math.random() - 0.5) * 0.8, z: B.z + (Math.random() - 0.5) * 0.8,
                    vx: Math.cos(a) * sp, vy: 0.45 + Math.random() * 0.75, vz: Math.sin(a) * sp,
                    yaw: Math.random() * 360, dyaw: (Math.random() - 0.5) * 40,
                    pit: 0, dpit: (Math.random() - 0.5) * 30, hak: 55, bitti: false });
    }
    var t = 0;
    ctx.scheduleScript(1, function dongu(c2) {
        var w2 = c2.getWorld(), aktif = 0;
        for (var i2 = 0; i2 < list.length; i2++) {
            var d = list[i2];
            if (d.bitti) continue;
            aktif++;
            d.x += d.vx; d.y += d.vy; d.z += d.vz;
            d.vy -= 0.07; d.vx *= 0.985; d.vz *= 0.985;
            d.yaw += d.dyaw; d.pit += d.dpit; d.hak--;
            goster(w2, d.m, 2, d.x, d.y, d.z, d.yaw, d.pit);
            if (t % 2 === 0) yesil(w2, d.x, d.y + 0.4, d.z, 1, 0.15);
            var yer = false;
            if (d.vy < 0) {
                try { yer = !gecirgen(w2.getBlock(Math.floor(d.x), Math.floor(d.y - 0.1), Math.floor(d.z)).getBlockId()); } catch (e3) {}
            }
            if (yer || d.hak <= 0) {
                d.bitti = true;
                yesil(w2, d.x, d.y + 0.3, d.z, 8, 0.6);
                if (yer && i2 % 3 === 0) snd(w2, SES.tas, d.x, d.y, d.z, 0.7, 0.8 + Math.random() * 0.4);
            }
        }
        t++;
        if (aktif > 0 && t < 70) c2.scheduleScript(1, dongu);
    });
}

// =====================================================================
//  PATLAMA
// =====================================================================
function patlamaYap(ctx, pl, h, B, zeminY) {
    var ww = ctx.getWorld();
    snd(ww, SES.patla, B.x, B.y, B.z, 3.2, 0.6);
    snd(ww, SES.kirBlok, B.x, B.y, B.z, 2.4, 0.8);
    snd(ww, SES.cam, B.x, B.y, B.z, 2.2, 0.5);
    snd(ww, SES.gok, B.x, B.y, B.z, 2.0, 1.3);
    yesil(ww, B.x, B.y, B.z, 90, 0.5);
    yesilKure(ww, B.x, B.y, B.z, 1.0, 60);
    yesilKure(ww, B.x, B.y, B.z, 2.0, 60);
    if (CONFIG.vanillaPatlama) fx(ww, "hugeexplosion", B.x, B.y, B.z, 2, 0.4, 0.4, 0.4, 0.05);
    for (var i = 0; i < 24; i++) yesil(ww, B.x, zeminY + i * 0.4, B.z, 3, 0.5);
    for (var q = 0; q < 4; q++) yesilHalka(ww, B.x, zeminY + 0.2, B.z, 1.2 + q * 1.4, 22 + q * 6, 0.2);

    var ents = ww.getEntities(B.x, B.y, B.z, CONFIG.patlamaYaricap);
    for (var k = 0; k < ents.size(); k++) {
        var e = ents.get(k);
        if (e.isSame(pl) || !e.isLivingBase()) continue;
        var ep = e.getPosition(), dx = ep.x - B.x, dz = ep.z - B.z, d = Math.sqrt(dx * dx + dz * dz);
        if (d < 0.1) { var ra = Math.random() * Math.PI * 2; dx = Math.cos(ra); dz = Math.sin(ra); d = 1; }
        if (CONFIG.hasar > 0) e.damage(CONFIG.hasar);
        e.addMotion(dx / d * CONFIG.geriItme, 0.7, dz / d * CONFIG.geriItme);
        e.setFallDistance(0);
    }
    patlat(ctx, B.x, zeminY + 0.3, B.z, CONFIG.kirmaYaricap);
    enkazBaslat(ctx, B);
}

// =====================================================================
//  TEMİZLİK
// =====================================================================
function temizle(ctx, ad, h, token) {
    try { iksirKaldir(h, "slowness"); iksirKaldir(h, "weakness"); } catch (e) {}
    try { h.setFallDistance(0); } catch (e2) {}
    var pl = ctx.getServer().getPlayer(ad);
    if (pl) {
        var ps = pl.getStates();
        if (Number(ps.getNumber("yt_tok")) === token) ps.setNumber("yt_aktif", 0);
        poseDurdur(pl);
    }
}

// =====================================================================
//  ANA FONKSİYON
// =====================================================================
function main(c) {
    var p = c.getSubject();
    if (!p || !p.isPlayer()) return;
    if (CONFIG.sahip !== "" && pName(p) !== CONFIG.sahip) return;
    var s = p.getStates();
    if (Number(s.getNumber("yt_aktif")) === 1 && nowMs() - Number(s.getNumber("yt_hb")) < 3000) {
        p.send("§c[Yeşil Kıskaç] Güç zaten çalışıyor.");
        return;
    }
    var w = c.getWorld(), h = hedefBul(w, p, CONFIG.menzil);
    if (!h) { p.send("§c[Yeşil Kıskaç] Hedef bulunamadı! Bir oyuncuya bakarak çalıştır."); return; }
    baslat(c, p, h);
}

function baslat(c, p, h) {
    var w = c.getWorld(), adC = pName(p), s = p.getStates(), token = nowMs();
    s.setNumber("yt_aktif", 1); s.setNumber("yt_tok", token); s.setNumber("yt_hb", token);

    var tp0 = h.getPosition(), pp0 = p.getPosition(), hh = 1.8;
    try { hh = Number(h.getHeight()); } catch (e0) {}
    var dxs = tp0.x - pp0.x, dzs = tp0.z - pp0.z;
    var yukari = Math.atan2((tp0.y + hh * 0.5) - (pp0.y + 1.38), Math.sqrt(dxs * dxs + dzs * dzs)) * 180 / Math.PI;
    var aim = sinirla(90 + yukari, 45, 150);

    p.sendTitleDurations(5, 40, 15);
    p.sendTitle("§a§lYEŞİL KISKAÇ");
    p.sendSubtitle("§2Beden enerjiyle sarılıyor");

    var n = function (k) { return k / T_SON; };
    var kfs = [
        { t: n(6),      o: { rax: 70,  raz: 10, bx: -3, ay: -0.2 } },
        { t: n(11),     o: { rax: 155, raz: 14, bx: -6, hx: -5, lax: 12 } },
        { t: n(T1),     o: { rax: aim, raz: 5,  bx: 7,  by: 10, hx: 5, hy: 6, lax: -18, laz: 8, ay: -0.5, rlx: 8, llx: -6 } },
        { t: n(T2),     o: { rax: aim, raz: 4,  bx: 8,  by: 12, hx: 6, hy: 8, lax: -20, laz: 9, ay: -0.7, rlx: 10, llx: -8 } },
        { t: n(T4),     o: { rax: aim + 4, raz: 3, bx: 10, by: 14, hx: 8, hy: 10, lax: -24, laz: 10, ay: -1.1, rlx: 12, llx: -10 } },
        { t: n(T5 - 1), o: { rax: aim + 7, raz: 2, bx: 12, by: 14, hx: 8, ay: -1.5, rlx: 14, llx: -12 } },
        { t: n(T5 + 2), o: { rax: aim + 26, raz: 12, bx: -16, by: 4, hx: -10, ay: -2.2, lax: 30, laz: 20, rlx: -6, llx: 10 } },
        { t: n(T5 + 9), o: { rax: aim + 6, raz: 8, bx: -4, ay: -0.6, lax: 10 } }
    ];
    poseCal(c, p, kfs, T_SON, function (P, t) {
        var tick = t * T_SON, amp = sinirla((tick - T3) / T_SARMA, 0, 1) * 3;
        if (tick > T3 && tick < T5) {
            P.rax += Math.sin(tick * 1.7) * amp;
            P.raz += Math.cos(tick * 1.3) * amp * 0.6;
        }
    });

    var lock = null, lockLift = 0, blastB = null, zeminY = tp0.y, t = 0;
    var yon = Math.atan2(pp0.z - tp0.z, pp0.x - tp0.x);

    c.scheduleScript(1, function dongu(ctx) {
        try {
            var ww = ctx.getWorld();
            var pl = ctx.getServer().getPlayer(adC);
            var bitir = false, tpos = null;
            if (!pl || Number(pl.getStates().getNumber("yt_tok")) !== token) bitir = true;
            if (!bitir) { try { tpos = h.getPosition(); } catch (e0) { bitir = true; } }
            if (!bitir && t < T5) {
                try { if (h.getHp() <= 0) bitir = true; } catch (e1) {}
                if (!bitir) {
                    var pq = pl.getPosition(), ddx = tpos.x - pq.x, ddz = tpos.z - pq.z;
                    if (Math.sqrt(ddx * ddx + ddz * ddz) > CONFIG.kopmaMesafesi) bitir = true;
                }
            }
            if (bitir) {
                if (pl) yesil(ctx.getWorld(), (tpos ? tpos.x : pl.getPosition().x), (tpos ? tpos.y + 1 : pl.getPosition().y + 1), (tpos ? tpos.z : pl.getPosition().z), 20, 1.2);
                temizle(ctx, adC, h, token);
                return;
            }
            pl.getStates().setNumber("yt_hb", nowMs());

            var Bc;
            if (lock && t < T5) Bc = { x: lock.x, y: lock.y + lockLift + hh * 0.5, z: lock.z };
            else if (blastB) Bc = blastB;
            else Bc = { x: tpos.x, y: tpos.y + hh * 0.5, z: tpos.z };

            var pp = pl.getPosition();
            yon = Math.atan2(pp.z - Bc.z, pp.x - Bc.x);

            var ext = t < T1 ? easeOut(t / T1) : 1;
            var El = elKonum(pl, Bc, ext);
            if (t < T5 + 6) {
                yesil(ww, El.x, El.y, El.z, 2 + Math.floor(t / 28), 0.14);
                if (t < T1 + 10) {
                    var rg = 0.8 * (1 - ext * 0.6);
                    for (var g = 0; g < 3; g++) {
                        var dir = norm3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5);
                        yesil(ww, El.x + dir.x * rg, El.y + dir.y * rg, El.z + dir.z * rg, 1, 0.02);
                    }
                }
            }

            if (t === 0) { snd(ww, SES.hazir, El.x, El.y, El.z, 1.4, 0.7); }
            if (t === 8) { snd(ww, SES.portal, El.x, El.y, El.z, 1.2, 0.5); }

            if (t >= T1 && t < T5) {
                var f = t < T2 ? (t - T1) / T_AKIS : 1;
                akisCiz(ww, El, Bc, f, t);
                if (t === T1) { snd(ww, SES.bakis, El.x, El.y, El.z, 1.2, 0.5); snd(ww, SES.vizilti, El.x, El.y, El.z, 0.9, 1.6); }
                if (t % 14 === 0) snd(ww, SES.uğultu, El.x, El.y, El.z, 0.9, 0.6 + f * 0.4);
            }

            if (t === T2) {
                lock = { x: tpos.x, y: tpos.y, z: tpos.z };
                zeminY = tpos.y;
                iksir(h, "slowness", 30, 250); iksir(h, "weakness", 30, 4);
                snd(ww, SES.kavra, Bc.x, Bc.y, Bc.z, 1.6, 0.5);
                snd(ww, SES.bas, Bc.x, Bc.y, Bc.z, 1.5, 0.5);
                yesil(ww, Bc.x, Bc.y, Bc.z, 50, 0.9);
                yesilHalka(ww, Bc.x, Bc.y, Bc.z, 1.0, 26, 0.05);
            }

            if (lock && t < T5) {
                var cov = t >= T3 ? sinirla((t - T3) / T_SARMA, 0, 1) : 0;
                lockLift = t >= T3 ? easeOut(cov) * 0.45 : 0;
                var tr = (t >= T3 ? 0.015 + 0.05 * cov : 0.01);
                h.setPosition(lock.x + (Math.random() - 0.5) * tr * 2, lock.y + lockLift, lock.z + (Math.random() - 0.5) * tr * 2);
                h.setMotion(0, 0, 0);
                h.setFallDistance(0);
                if (t % 10 === 0) { iksir(h, "slowness", 30, 250); iksir(h, "weakness", 30, 4); }
                if (t % 2 === 0) yesilHalka(ww, lock.x, lock.y + 0.1, lock.z, 1.0 + Math.sin(t * 0.1) * 0.12, 12, 0.02);
            }

            if (t >= T2 && t < T3) {
                kavraCiz(ww, lock, hh, yon, (t - T2) / T_TUT, t);
                if (t === T2 + 10) snd(ww, SES.lanet, Bc.x, Bc.y, Bc.z, 0.7, 1.4);
            }

            if (t >= T3 && t < T4) {
                var cv = (t - T3) / T_SARMA;
                sarmaCiz(ww, lock, hh, cv, t, lockLift);
                var iv = Math.max(4, Math.round(lerp(14, 4, cv)));
                if ((t - T3) % iv === 0) {
                    snd(ww, SES.bas, Bc.x, Bc.y, Bc.z, 1.3, 0.5 + cv * 0.9);
                    yesilHalka(ww, Bc.x, Bc.y, Bc.z, 0.9, 16, 0.02);
                }
                if ((t - T3) % 20 === 0) snd(ww, SES.uğultu, Bc.x, Bc.y, Bc.z, 1.0, 0.6 + cv * 0.8);
                if (t === T3) snd(ww, SES.portal, Bc.x, Bc.y, Bc.z, 1.3, 0.5);
            }

            if (t >= T4 && t < T5) {
                var kk = (t - T4) / T_SIKIS, rs = lerp(2.6, 0.2, easeIn(kk));
                yesilKure(ww, Bc.x, Bc.y, Bc.z, rs, 40);
                yesilKure(ww, Bc.x, Bc.y, Bc.z, rs * 0.6, 24);
                sarmaCiz(ww, lock, hh, 1.0, t, lockLift);
                if (t === T4) snd(ww, SES.lanet, Bc.x, Bc.y, Bc.z, 1.6, 0.5);
                if (t === T5 - 4) snd(ww, SES.tetik, Bc.x, Bc.y, Bc.z, 1.5, 1.9);
            }

            if (t === T5) {
                blastB = { x: lock.x, y: lock.y + lockLift + hh * 0.5, z: lock.z };
                iksirKaldir(h, "slowness"); iksirKaldir(h, "weakness");
                patlamaYap(ctx, pl, h, blastB, zeminY);
                pl.sendTitleDurations(2, 20, 10);
                pl.sendTitle("§a§lPATLADI");
                var inis = 0;
                ctx.scheduleScript(1, function sf(c3) {
                    try { h.setFallDistance(0); } catch (e5) {}
                    inis++;
                    if (inis < 70) c3.scheduleScript(1, sf);
                });
            }
            if (t > T5 && t < T5 + 14) {
                var bt = t - T5, rb = 0.8 + bt * 0.9;
                yesilKure(ww, blastB.x, blastB.y, blastB.z, rb, 45);
                yesilHalka(ww, blastB.x, zeminY + 0.2, blastB.z, rb, 36, 0.12);
                if (bt % 3 === 0) snd(ww, SES.patla, blastB.x, blastB.y, blastB.z, 1.0, 0.8 + bt * 0.03);
            }

            t++;
            if (t < T_SON) ctx.scheduleScript(1, dongu);
            else temizle(ctx, adC, h, token);
        } catch (err) {
            hata(p, "Güç", err);
            try { temizle(ctx, adC, h, token); } catch (x) {}
        }
    });
}