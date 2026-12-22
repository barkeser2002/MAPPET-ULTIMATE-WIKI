// =====================================================================
//  DEVASA YEŞİL TOP v3 — AĞIR TEMPO, İÇİ DOLU TOP, PATLAMA & 10SN GERİ
// =====================================================================
//  KULLANIM : Bir bloğa bakarak main çalıştır.
//  AKIŞ     :
//    1) OyuncuAdi yavaşça iki elini yukarı kaldırır ve 7-8 blok yükselir
//    2) İki elin üstünde İÇİ DOLU yeşil reddust TOP oluşur ve yavaşça büyür
//    3) Top ağır/tok bir şekilde bloğa fırlatılır -> alan patlar, bloklar dağılır
//    4) OyuncuAdi hariç alandakiler 1000 hasar alır
//    5) 10 saniye (200 tick) sonra dağılan bloklar geri gelir
// =====================================================================

var CONFIG = {
    sahip:            "OyuncuAdi",
    bakisMenzili:     45,
    kaldırmaSure:     52,        // iki el kaldırma, yükselme & top büyüme süresi (tick)
    kalkmaYukseklik:  7.5,       // 7-8 blok havaya kalkma
    baslangicTopR:    0.75,      // ilk oluşan top yarıçapı
    maxTopYaricap:    6.5,       // büyüyen içi dolu yeşil topun maksimum yarıçapı
    firlatmaSure:     20,        // topun bloğa uçuş süresi (tick)
    patlamaYaricapi:  7.0,       // patlama ve 1000 hasar yarıçapı
    hasarMiktari:     1000,      // OyuncuAdi hariç patlamadakilere hasar
    geriGelmeTick:    200,       // 10 saniye (200 tick) sonra blokları geri getir
    boyut:            64
};

var YESIL = [
    [0.04, 1.00, 0.22],
    [0.02, 0.88, 0.18],
    [0.25, 1.00, 0.45],
    [0.01, 0.68, 0.14],
    [0.55, 1.00, 0.62]
];

var SES = {
    enerji:  "minecraft:block.beacon.ambient",
    hazir:   "minecraft:entity.evocation_illager.prepare_summon",
    yuksel:  "minecraft:entity.enderdragon.flap",
    firlat:  "minecraft:entity.player.attack.sweep",
    patlama: "minecraft:entity.generic.explode",
    geri:    "minecraft:block.anvil.land",
    bas:     "minecraft:block.note.bass"
};

// =====================================================================
//  GENEL YARDIMCILAR & İÇİ DOLU 3D TOP
// =====================================================================
function nowMs() { return Number(new Date().getTime()); }
function pName(p) { return String(p.getName()); }
function sinirla(v, a, b) { return Math.max(a, Math.min(b, v)); }
function yumusat(t) { t = sinirla(t, 0, 1); return t * t * (3 - 2 * t); }
function easeIn(v) { v = sinirla(v, 0, 1); return v * v; }
function lerp(a, b, t) { return a + (b - a) * t; }
function snd(w, id, x, y, z, v, pt) { try { if (w) w.playSound(id, x, y, z, v, pt); } catch (e) {} }
function mesaj(p, msg) { try { p.send("§2[Yeşil Top] §a" + msg); } catch (e) {} }

var T_RED = null;
function tipRed() {
    if (!T_RED) {
        try { T_RED = mappet.getParticleType("reddust"); } catch (e) {}
    }
    return T_RED;
}

function yesilNokta(w, x, y, z, j) {
    var t = tipRed();
    if (!t || !w) return;
    var c = YESIL[Math.floor(Math.random() * YESIL.length)];
    try {
        w.spawnParticles(t, true,
            x + (Math.random() - 0.5) * j,
            y + (Math.random() - 0.5) * j,
            z + (Math.random() - 0.5) * j,
            0, c[0], c[1], c[2], 1.0);
    } catch (e) {}
}

// İçi dolu 3D top: hem dış kabukta hem iç hacimde nokta üretir
function iciDoluTop(w, cx, cy, cz, r, kabukNokta, icNokta, jitter) {
    if (r <= 0.05 || !w) return;

    var goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (var i = 0; i < kabukNokta; i++) {
        var yNorm = 1 - (i / Math.max(1, kabukNokta - 1)) * 2;
        var radiusAtY = Math.sqrt(Math.max(0, 1 - yNorm * yNorm));
        var theta = goldenAngle * i;

        yesilNokta(w,
            cx + Math.cos(theta) * radiusAtY * r,
            cy + yNorm * r,
            cz + Math.sin(theta) * radiusAtY * r,
            jitter);
    }

    for (var j = 0; j < icNokta; j++) {
        var rad = r * Math.cbrt(Math.random());
        var th = Math.random() * Math.PI * 2;
        var ph = Math.acos(2 * Math.random() - 1);

        yesilNokta(w,
            cx + rad * Math.sin(ph) * Math.cos(th),
            cy + rad * Math.cos(ph),
            cz + rad * Math.sin(ph) * Math.sin(th),
            jitter);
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
    for (var y = Math.floor(y0) + 2; y >= Math.floor(y0) - 8; y--) {
        try {
            var b = w.getBlock(bx, y, bz).getBlockId();
            var ust = w.getBlock(bx, y + 1, bz).getBlockId();
            if (!gecirgen(b) && gecirgen(ust)) return y + 1;
        } catch (e) {}
    }
    return y0;
}

function yawHesapla(dx, dz) {
    return Math.atan2(-dx, dz) * 180 / Math.PI;
}

function bakilanBloguBul(w, p, maxDist) {
    var pos = p.getPosition();
    var look = p.getLook();
    var eyeX = Number(pos.x);
    var eyeY = Number(pos.y) + Number(p.getEyeHeight());
    var eyeZ = Number(pos.z);

    var lx = Number(look.x), ly = Number(look.y), lz = Number(look.z);
    var len = Math.sqrt(lx * lx + ly * ly + lz * lz);
    if (len < 0.0001) return null;
    lx /= len; ly /= len; lz /= len;

    var adim = 0.25;
    var toplamAdim = Math.floor(maxDist / adim);
    for (var i = 1; i <= toplamAdim; i++) {
        var d = i * adim;
        var x = eyeX + lx * d;
        var y = eyeY + ly * d;
        var z = eyeZ + lz * d;
        var bx = Math.floor(x), by = Math.floor(y), bz = Math.floor(z);
        try {
            var blk = w.getBlock(bx, by, bz);
            var id = String(blk.getBlockId());
            if (!gecirgen(id)) {
                return { x: bx + 0.5, y: by + 0.5, z: bz + 0.5, bx: bx, by: by, bz: bz };
            }
        } catch (e) {}
    }

    var sonX = eyeX + lx * Math.min(maxDist, 20);
    var sonZ = eyeZ + lz * Math.min(maxDist, 20);
    var sonY = yuzeyY(w, sonX, sonZ, eyeY);
    return {
        x: sonX, y: sonY, z: sonZ,
        bx: Math.floor(sonX), by: Math.floor(sonY), bz: Math.floor(sonZ)
    };
}

// =====================================================================
//  CUSTOMPOSE MOTORU
// =====================================================================
var UZUV_SIRASI = [
    "anchor", "body", "head",
    "left_arm", "right_arm",
    "left_leg", "right_leg",
    "bodywear", "left_armwear", "right_armwear",
    "left_legwear", "right_legwear", "outer"
];

var ALEX_P = {
    anchor: [0, 16, 0],
    body: [0, 8, 0],
    head: [0, 8, 0],
    left_arm: [5.5, -2, 0],
    right_arm: [-5.5, -2, 0],
    left_leg: [2, -12, 0],
    right_leg: [-2, -12, 0],
    bodywear: [0, -6, 0],
    left_armwear: [0, -4, 0],
    right_armwear: [0, -4, 0],
    left_legwear: [0, -6, 0],
    right_legwear: [0, -6, 0],
    outer: [0, 4, 0]
};

var PARAMETRELER = [
    "tb", "ay", "arx", "ary", "arz",
    "bx", "by", "bz", "hx", "hy", "hz",
    "rax", "ray", "raz", "lax", "lay", "laz",
    "rlx", "rly", "rlz", "llx", "lly", "llz"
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
    var parcalar = ustSeviyeBol(govde), u = { ad: ad, p: null, r: null, ek: [] };
    for (var i = 0; i < parcalar.length; i++) {
        var pc = parcalar[i].replace(/^\s+|\s+$/g, ""), kolon = pc.indexOf(":");
        if (kolon < 0 || pc === "") continue;
        var anahtar = pc.substring(0, kolon), deger = pc.substring(kolon + 1);
        if (anahtar === "P" && deger.charAt(0) === "[") u.p = sayiDizisi(deger.substring(1, deger.length - 1));
        else if (anahtar === "R" && deger.charAt(0) === "[") u.r = sayiDizisi(deger.substring(1, deger.length - 1));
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
        limbler.push({ ad: ad, p: p, r: null, ek: ad === "anchor" ? ["C:16777215"] : [] });
    }
    var icerik = snbt.length > 2 ? snbt.substring(1) : "}";
    return { once: "{", sonra: icerik, size: "[0.6f,1.8f,0.6f]", limbler: limbler, virgul: icerik.charAt(0) !== "}" };
}

function tabanHazirla(snbt) {
    var a = poseAyir(snbt);
    if (a === null || a.limbler.length === 0) return varsayilanBaz(snbt);
    return a;
}

function bosPoz() {
    var o = {};
    for (var i = 0; i < PARAMETRELER.length; i++) o[PARAMETRELER[i]] = 0;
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

function ikiElPozu(t, firlatmaModu) {
    var P = bosPoz();
    P.tb = 1;

    if (!firlatmaModu) {
        var k = yumusat(t);
        P.rax = lerp(0, 162, k);
        P.ray = lerp(0, 14, k);
        P.raz = lerp(0, 20, k);
        P.lax = lerp(0, 162, k);
        P.lay = lerp(0, -14, k);
        P.laz = lerp(0, 20, k);
        P.hx  = lerp(0, -18, k);
        P.bx  = lerp(0, -6, k);
    } else {
        var kf = easeIn(t);
        P.rax = lerp(162, 74, kf);
        P.lax = lerp(162, 74, kf);
        P.bx  = lerp(-6, 20, kf);
        P.by  = lerp(0, 10, kf);
        P.hx  = lerp(-18, 14, kf);
    }
    return P;
}

// =====================================================================
//  PATLAMA, BLOK DAĞITMA, 1000 HASAR & 10 SANİYE SONRA BLOK GERİ GETİRME
// =====================================================================
function blokKir(w, x, y, z) {
    try {
        if (w.setBlockWithNotify) {
            w.setBlockWithNotify(x, y, z, "minecraft:air", 0);
            return;
        }
    } catch (e1) {}

    try {
        w.setBlock(x, y, z, "minecraft:air", 0);
    } catch (e2) {}

    try {
        if (w.getMinecraftWorld) {
            var mcW = w.getMinecraftWorld();
            var BlockPos = Java.type("net.minecraft.util.math.BlockPos");
            var Blocks = Java.type("net.minecraft.init.Blocks");
            mcW.setBlockState(new BlockPos(x, y, z), Blocks.AIR.getDefaultState(), 3);
        }
    } catch (e3) {}
}

function blokKur(w, x, y, z, id, meta) {
    try {
        if (w.setBlockWithNotify) {
            w.setBlockWithNotify(x, y, z, id, meta);
            return;
        }
    } catch (e1) {}

    try {
        w.setBlock(x, y, z, id, meta);
    } catch (e2) {}

    try {
        if (w.getMinecraftWorld) {
            var mcW = w.getMinecraftWorld();
            var BlockPos = Java.type("net.minecraft.util.math.BlockPos");
            var Block = Java.type("net.minecraft.block.Block");
            var blk = Block.getBlockFromName(id);
            if (blk) {
                var state = blk.getStateFromMeta ? blk.getStateFromMeta(meta) : blk.getDefaultState();
                mcW.setBlockState(new BlockPos(x, y, z), state, 3);
            }
        }
    } catch (e3) {}
}

function patlatVeKaydet(w, cx, cy, cz, r, sahipAd) {
    var kayitliBloklar = [];
    var bx0 = Math.floor(cx), by0 = Math.floor(cy), bz0 = Math.floor(cz);
    var ir = Math.ceil(r);

    for (var dx = -ir; dx <= ir; dx++) {
        for (var dy = -ir; dy <= ir; dy++) {
            for (var dz = -ir; dz <= ir; dz++) {
                var dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
                if (dist > r) continue;

                var x = bx0 + dx, y = by0 + dy, z = bz0 + dz;
                if (y < 1 || y > 250) continue;

                try {
                    var blk = w.getBlock(x, y, z);
                    if (!blk) continue;
                    var bId = String(blk.getBlockId());
                    if (!bId || bId === "minecraft:air" || bId === "minecraft:bedrock") continue;

                    var meta = 0;
                    try { meta = Number(blk.getBlockMeta()); } catch (eM) { meta = 0; }

                    kayitliBloklar.push({ x: x, y: y, z: z, id: bId, meta: meta });
                    blokKir(w, x, y, z);
                } catch (eB) {}
            }
        }
    }

    // OyuncuAdi hariç alandaki tüm canlılara 1000 hasar ver
    try {
        var ents = w.getEntities(cx, cy, cz, r + 1.5);
        for (var i = 0; i < ents.size(); i++) {
            var e = ents.get(i);
            if (!e || !e.isLivingBase()) continue;
            if (e.isPlayer() && String(e.getName()) === sahipAd) continue;

            try {
                e.damage(CONFIG.hasarMiktari);
            } catch (eDam) {}
        }
    } catch (eEnt) {}

    // Görsel & ses patlama şovu (içi dolu patlama topu)
    snd(w, SES.patlama, cx, cy, cz, 2.5, 0.72);
    snd(w, SES.bas, cx, cy, cz, 2.0, 0.5);
    iciDoluTop(w, cx, cy + 0.5, cz, r * 0.85, 58, 36, 0.25);
    iciDoluTop(w, cx, cy + 0.5, cz, r * 0.45, 32, 20, 0.18);

    return kayitliBloklar;
}

function bloklariGeriGetir(ctx, bloklar) {
    if (!bloklar || bloklar.length === 0) return;
    ctx.scheduleScript(CONFIG.geriGelmeTick, function geriCtx(c2) {
        try {
            var ww = c2.getWorld();
            if (!ww) return;
            var ref = bloklar[0];
            snd(ww, SES.geri, ref.x + 0.5, ref.y + 0.5, ref.z + 0.5, 1.8, 0.9);
            for (var i = 0; i < bloklar.length; i++) {
                var b = bloklar[i];
                blokKur(ww, b.x, b.y, b.z, b.id, b.meta);
                if (i % 6 === 0) {
                    yesilNokta(ww, b.x + 0.5, b.y + 0.5, b.z + 0.5, 0.25);
                }
            }
        } catch (err) {}
    });
}

// =====================================================================
//  ANA SAHNE
// =====================================================================
function devasaTopSahnesi(c, p, hedef) {
    var w = c.getWorld();
    var ad = pName(p);

    var p0 = p.getPosition();
    var startX = Number(p0.x);
    var startY = Number(p0.y);
    var startZ = Number(p0.z);
    var zeminY = yuzeyY(w, startX, startZ, startY);
    var tepeY  = zeminY + CONFIG.kalkmaYukseklik;

    var bakYaw = yawHesapla(hedef.x - startX, hedef.z - startZ);
    try { p.setRotation(bakYaw, 0); } catch (eR) {}

    var baseMorph = morphMetni(p);
    var baz = baseMorph ? tabanHazirla(baseMorph) : null;

    var f = 0;
    var fBuyume = CONFIG.kaldırmaSure;
    var fToplam = fBuyume + CONFIG.firlatmaSure;
    var topBaslangic = null;
    var patladi = false;

    snd(w, SES.hazir, startX, zeminY + 2.0, startZ, 1.6, 0.85);
    snd(w, SES.yuksel, startX, zeminY + 1.5, startZ, 1.4, 0.95);

    c.scheduleScript(1, function dongu(ctx) {
        try {
            var ww = ctx.getWorld();
            var pl = ctx.getServer().getPlayer(ad);
            if (!pl) return;

            var curY;
            if (f < fBuyume) {
                var tB = sinirla(f / Math.max(1, fBuyume - 1), 0, 1);
                curY = lerp(zeminY, tepeY, yumusat(tB));

                try {
                    pl.setPosition(startX, curY, startZ);
                    pl.setMotion(0, 0, 0);
                    pl.setFallDistance(0);
                } catch (eP) {}

                if (baz) morphUygula(pl, nbtUret(baz, ikiElPozu(tB, false)));

                // İki elin üstünde içi dolu yeşil top oluşur ve ağır ağır büyür
                var rNow = lerp(CONFIG.baslangicTopR, CONFIG.maxTopYaricap, yumusat(tB));
                var topY = curY + 2.3 + rNow * 0.65;
                var kabukSayisi = Math.floor(lerp(28, 56, tB));
                var icSayisi = Math.floor(lerp(12, 30, tB));
                iciDoluTop(ww, startX, topY, startZ, rNow, kabukSayisi, icSayisi, 0.12);

                if (f % 8 === 0) {
                    snd(ww, SES.enerji, startX, topY, startZ, 1.2, 0.75 + tB * 0.5);
                }
            } else {
                // Fırlatma aşaması: içi dolu yeşil topu baktığın bloğa fırlat
                curY = tepeY;
                var tF = sinirla((f - fBuyume) / Math.max(1, CONFIG.firlatmaSure - 1), 0, 1);

                try {
                    pl.setPosition(startX, curY, startZ);
                    pl.setMotion(0, 0, 0);
                    pl.setFallDistance(0);
                } catch (ePF) {}

                if (baz) morphUygula(pl, nbtUret(baz, ikiElPozu(tF, true)));

                if (!topBaslangic) {
                    var rStart = CONFIG.maxTopYaricap;
                    topBaslangic = { x: startX, y: curY + 2.3 + rStart * 0.65, z: startZ };
                    snd(ww, SES.firlat, topBaslangic.x, topBaslangic.y, topBaslangic.z, 2.2, 0.75);
                }

                var fx = lerp(topBaslangic.x, hedef.x, easeIn(tF));
                var fy = lerp(topBaslangic.y, hedef.y + 0.5, easeIn(tF));
                var fz = lerp(topBaslangic.z, hedef.z, easeIn(tF));
                var rFly = lerp(CONFIG.maxTopYaricap, 2.4, easeIn(tF));

                iciDoluTop(ww, fx, fy, fz, rFly, 46, 24, 0.14);

                if (tF >= 0.95 && !patladi) {
                    patladi = true;
                    var kirilanlar = patlatVeKaydet(ww, hedef.x, hedef.y, hedef.z, CONFIG.patlamaYaricapi, CONFIG.sahip);
                    bloklariGeriGetir(ctx, kirilanlar);
                    mesaj(pl, "Top bloğa çarptı! Alan patladı (" + kirilanlar.length + " blok), 10 saniye sonra geri gelecek.");
                }
            }

            f++;
            if (f < fToplam) {
                ctx.scheduleScript(1, dongu);
            } else {
                if (baseMorph) morphUygula(pl, baseMorph);
                try { pl.setFallDistance(0); } catch (eFD) {}
                pl.getStates().setNumber("yesil_daire_aktif", 0);
            }
        } catch (err) {
            try {
                var plErr = ctx.getServer().getPlayer(ad);
                if (plErr) {
                    plErr.getStates().setNumber("yesil_daire_aktif", 0);
                    if (baseMorph) morphUygula(plErr, baseMorph);
                }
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

    var st = p.getStates();
    if (Number(st.getNumber("yesil_daire_aktif")) === 1 && nowMs() - Number(st.getNumber("yesil_daire_hb")) < 12000) {
        return;
    }

    var w = c.getWorld();
    var hedef = bakilanBloguBul(w, p, CONFIG.bakisMenzili);
    if (!hedef) {
        mesaj(p, "Bir bloğa bakarak çalıştır!");
        return;
    }

    st.setNumber("yesil_daire_aktif", 1);
    st.setNumber("yesil_daire_hb", nowMs());
    devasaTopSahnesi(c, p, hedef);
}