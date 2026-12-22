// =====================================================================
//  YEŞİL YUMRUK — ÖNÜNDE BELİRME & PÜSKÜRTME (Mappet 1.12.2)
// =====================================================================
//  KULLANIM : Bir oyuncuya (veya canlıya) bak ve main fonksiyonunu çalıştır
//             (Item / Tuş / Komut tetikleyicisi).
//  AKIŞ     : 1) Hedefin baktığı yönün 1 blok önüne geçersin
//             2) Animasyonlu yumruk + bol yeşil reddust particle çıkar
//             3) Hedef geriye püskürtülür ve 100 hasar alır
// =====================================================================

var CONFIG = {
    sahip:          "OyuncuAdi",   // boş "" bırakırsan herkes kullanabilir
    menzil:         35,        // hedef arama menzili
    onMesafe:       1.0,       // hedefin baktığı yönün kaç blok önünde belireceğin
    hasar:          100,       // yumrukta verilen hasar
    puskurtmeGucu:  2.4,       // geriye püskürtme yatay gücü
    puskurtmeYuk:   0.65,      // püskürtmede hafif yukarı ivme
    yumrukSure:     14,        // yumruk animasyonu süresi (tick)
    boyut:          64         // displayMorph ölçeği
};

var YESIL = [
    [0.04, 1.00, 0.22],
    [0.02, 0.88, 0.18],
    [0.25, 1.00, 0.45],
    [0.01, 0.68, 0.14],
    [0.55, 1.00, 0.62]
];

var SES = {
    isinlanma: "minecraft:entity.endermen.teleport",
    savur:     "minecraft:entity.player.attack.sweep",
    yumruk:    "minecraft:entity.generic.explode",
    kemik:     "minecraft:entity.player.hurt",
    bas:       "minecraft:block.note.bass"
};

// =====================================================================
//  GENEL YARDIMCILAR
// =====================================================================
function nowMs() { return Number(new Date().getTime()); }
function pName(p) { return String(p.getName()); }
function sinirla(v, a, b) { return Math.max(a, Math.min(b, v)); }
function yumusat(t) { t = sinirla(t, 0, 1); return t * t * (3 - 2 * t); }
function snd(w, id, x, y, z, v, pt) { try { w.playSound(id, x, y, z, v, pt); } catch (e) {} }
function hata(p, msg) { try { p.send("§c[Yeşil Yumruk] " + msg); } catch (e) {} }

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
            w.spawnParticles(t, true,
                x + (Math.random() - 0.5) * j,
                y + (Math.random() - 0.5) * j,
                z + (Math.random() - 0.5) * j,
                0, c[0], c[1], c[2], 1.0);
        } catch (e) {}
    }
}

function yesilHalka(w, cx, cy, cz, r, n, j) {
    for (var i = 0; i < n; i++) {
        var a = (i / n) * Math.PI * 2;
        yesil(w, cx + Math.cos(a) * r, cy, cz + Math.sin(a) * r, 2, j);
    }
}

function yesilCizgi(w, ax, ay, az, bx, by, bz, adim, n, j) {
    var dx = bx - ax, dy = by - ay, dz = bz - az;
    var len = Math.sqrt(dx * dx + dy * dy + dz * dz);
    if (len < 0.05) return;
    var steps = Math.max(1, Math.floor(len / adim));
    for (var i = 0; i <= steps; i++) {
        var k = i / steps;
        yesil(w, ax + dx * k, ay + dy * k, az + dz * k, n, j);
    }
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

function yatayBakYon(h) {
    try {
        var look = h.getLook();
        var lx = Number(look.x), lz = Number(look.z);
        var len = Math.sqrt(lx * lx + lz * lz);
        if (len > 0.001) return { x: lx / len, z: lz / len };
    } catch (e) {}
    var yaw = 0;
    try { yaw = Number(h.getYaw()) * Math.PI / 180; } catch (e2) {}
    return { x: -Math.sin(yaw), z: Math.cos(yaw) };
}

function yawHesapla(dx, dz) {
    return Math.atan2(-dx, dz) * 180 / Math.PI;
}

// =====================================================================
//  CUSTOMPOSE MOTORU (Oyuncu yumruk animasyonu)
// =====================================================================
var K_POSE = "yy_pose";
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
function morphMetni(ent) {
    var m = null;
    try { m = ent.getMorph(); } catch (e) {}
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
function morphUygula(ent, snbt) {
    if (!ent || !snbt) return false;
    try { ent.setMorph(mappet.createMorph(snbt)); return true; } catch (e) { return false; }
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

function oyuncuPozOynat(c, ad, kfs, tick) {
    try {
        var pl0 = c.getServer().getPlayer(ad);
        if (!pl0) return;
        var base = morphMetni(pl0);
        if (base === null) return;
        var baz = tabanHazirla(base), token = nowMs(), f = 0;
        var all = [{ t: 0, o: {} }].concat(kfs, [{ t: 1, o: {} }]);
        pl0.getStates().setNumber(K_POSE + "_ptok", token);
        c.scheduleScript(1, function dongu(ctx) {
            var pl = ctx.getServer().getPlayer(ad);
            if (!pl || Number(pl.getStates().getNumber(K_POSE + "_ptok")) !== token) return;
            if (f >= tick) { morphUygula(pl, base); return; }
            var t = f / Math.max(1, tick - 1);
            morphUygula(pl, nbtUret(baz, seqPoz(all, t)));
            f++;
            ctx.scheduleScript(1, dongu);
        });
    } catch (e) {}
}

// =====================================================================
//  YUMRUK EFEKTİ + PÜSKÜRTME + 100 HASAR
// =====================================================================
function yumrukVePuskurt(c, p, h) {
    var w = c.getWorld();
    var ad = pName(p);

    var tp = h.getPosition();
    var hh = 1.8;
    try { hh = Number(h.getHeight()); } catch (e0) {}

    // Hedefin baktığı yönün tam 1 blok önü
    var bak = yatayBakYon(h);
    var onX = tp.x + bak.x * CONFIG.onMesafe;
    var onZ = tp.z + bak.z * CONFIG.onMesafe;
    var onY = yuzeyY(w, onX, onZ, tp.y);

    // Hedefe doğru bakan yaw açısı
    var toTargetX = tp.x - onX;
    var toTargetZ = tp.z - onZ;
    var bakYaw = yawHesapla(toTargetX, toTargetZ);

    // Oyuncuyu hedefin 1 blok önüne ışınla
    p.setPosition(onX, onY, onZ);
    p.setMotion(0, 0, 0);
    p.setFallDistance(0);
    try { p.setRotation(bakYaw, 0); } catch (e1) {}

    snd(w, SES.isinlanma, onX, onY + 1.0, onZ, 1.4, 1.15);
    yesil(w, onX, onY + 1.0, onZ, 45, 0.9);
    yesilHalka(w, onX, onY + 0.15, onZ, 1.15, 22, 0.08);

    // Oyuncu yumruk poz animasyonu
    var yumrukKfs = [
        { t: 0.22, o: { bx: -14, by: -18, rax: 105, ray: -25, raz: 15, lax: -25, hx: 8 } },
        { t: 0.55, o: { bx: 18,  by: 24,  rax: 82,  ray: 35,  raz: -10, lax: 22, ay: -0.25 } },
        { t: 0.85, o: { bx: 8,   by: 10,  rax: 45,  ray: 15,  lax: 10 } }
    ];
    oyuncuPozOynat(c, ad, yumrukKfs, CONFIG.yumrukSure);

    var t = 0;
    var vuruldu = false;
    var vurusTick = Math.max(4, Math.floor(CONFIG.yumrukSure * 0.55));

    c.scheduleScript(1, function dongu(ctx) {
        try {
            var ww = ctx.getWorld();
            var pl = ctx.getServer().getPlayer(ad);
            if (!pl) return;

            var pp = pl.getPosition();
            var hp = null;
            try { hp = h.getPosition(); } catch (e2) {}

            var elX = pp.x + bak.x * 0.85;
            var elY = pp.y + 1.18;
            var elZ = pp.z + bak.z * 0.85;

            if (t < vurusTick) {
                yesilCizgi(ww, pp.x, pp.y + 1.15, pp.z, elX, elY, elZ, 0.22, 4, 0.12);
                yesil(ww, elX, elY, elZ, 16, 0.35);
                if (t === 1) snd(ww, SES.savur, pp.x, pp.y + 1.0, pp.z, 1.5, 0.85);
            } else if (!vuruldu) {
                vuruldu = true;
                var hedefX = hp ? hp.x : (pp.x + bak.x * 1.4);
                var hedefY = hp ? (hp.y + hh * 0.55) : (pp.y + 1.0);
                var hedefZ = hp ? hp.z : (pp.z + bak.z * 1.4);

                yesilCizgi(ww, pp.x, pp.y + 1.15, pp.z, hedefX, hedefY, hedefZ, 0.18, 8, 0.18);
                yesil(ww, hedefX, hedefY, hedefZ, 130, 1.35);
                yesilHalka(ww, hedefX, hedefY, hedefZ, 1.3, 28, 0.14);
                yesilHalka(ww, hedefX, (hp ? hp.y : onY) + 0.15, hedefZ, 1.8, 30, 0.16);

                snd(ww, SES.yumruk, hedefX, hedefY, hedefZ, 2.2, 0.75);
                snd(ww, SES.kemik, hedefX, hedefY, hedefZ, 1.8, 0.8);
                snd(ww, SES.bas, hedefX, hedefY, hedefZ, 1.6, 0.55);

                try {
                    if (CONFIG.hasar > 0) h.damage(CONFIG.hasar);
                } catch (eDam) {}

                try {
                    h.addMotion(
                        bak.x * CONFIG.puskurtmeGucu,
                        CONFIG.puskurtmeYuk,
                        bak.z * CONFIG.puskurtmeGucu
                    );
                    h.setFallDistance(0);
                } catch (eMot) {}

                var izTick = 0;
                ctx.scheduleScript(1, function izDongu(cIz) {
                    try {
                        var hNow = h.getPosition();
                        yesil(ww, hNow.x, hNow.y + 0.7, hNow.z, 18, 0.75);
                    } catch (eIz) {}
                    izTick++;
                    if (izTick < 10) cIz.scheduleScript(1, izDongu);
                });
            } else if (t < CONFIG.yumrukSure + 6) {
                yesil(ww, elX, elY, elZ, 10, 0.45);
            }

            t++;
            if (t < CONFIG.yumrukSure + 6) {
                ctx.scheduleScript(1, dongu);
            } else {
                pl.getStates().setNumber("yy_aktif", 0);
            }
        } catch (err) {
            try {
                var plErr = ctx.getServer().getPlayer(ad);
                if (plErr) plErr.getStates().setNumber("yy_aktif", 0);
            } catch (eEnd) {}
        }
    });
}

// =====================================================================
//  ANA FONKSİYON
// =====================================================================
function main(c) {
    var p = c.getSubject();
    if (!p || !p.isPlayer()) return;
    if (CONFIG.sahip !== "" && pName(p) !== CONFIG.sahip) return;

    var s = p.getStates();
    if (Number(s.getNumber("yy_aktif")) === 1 && nowMs() - Number(s.getNumber("yy_hb")) < 2500) return;

    var w = c.getWorld();
    var h = hedefBul(w, p, CONFIG.menzil);
    if (!h) {
        hata(p, "Hedef bulunamadı! Bir oyuncuya bakarak çalıştır.");
        return;
    }

    s.setNumber("yy_aktif", 1);
    s.setNumber("yy_hb", nowMs());
    yumrukVePuskurt(c, p, h);
}