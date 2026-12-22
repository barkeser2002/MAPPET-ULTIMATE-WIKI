// =====================================================================
//  DOOM İSKELET ÇEKME v4 — GAMEMODE 3 FIRLATMA & AKICI KOL ANİMASYONU
// =====================================================================
//  KULLANIM : Bir oyuncuya (veya canlıya) bakarak main çalıştır.
//  AKIŞ     :
//    1) Hedef OyuncuAdi'e dönüp kitlenir, OyuncuAdi tam önüne TP olur
//    2) OyuncuAdi sağ elini havaya kaldırıp yeşil enerji toplar
//    3) Sağ eli gövdeye sokulur ve sağa çekilip iskelet çıkarılır
//    4) Hedef tutulup SOL ele alınır, sol el SOLA götürülür ve hedef fırlatılır
//    5) Fırlatıldığı an hedef (oyuncuysa) gamemode 3 geçer ve yere (-90°) düşer;
//       SAĞ elle iskelet karşıya fırlatılır ve yok olur
//    6) OyuncuAdi normale döner, hedef süresi bitince eski gamemode'una döner
// =====================================================================

var CONFIG = {
    sahip:             "OyuncuAdi",
    menzil:            35,
    onMesafe:          1.15,
    enerjiSure:        26,        // 1. el havada enerji toplama (tick)
    saplamaSure:       9,         // 2. elini gövdeye sokma (tick)
    cikarmaSure:       16,        // 3. sağa çekip iskeleti çıkarma (tick)
    solTutGoturSure:   14,        // 4a. hedefi sol ele alıp sola götürme (tick)
    solFirlatSure:     8,         // 4b. hedefi sola fırlatma & gamemode 3 (tick)
    iskeletFirlatSure: 15,        // 5. sağ elle iskeleti karşıya fırlatma (tick)
    bayginSure:        90,        // 6. hedefin yerde baygın kalma süresi (tick)
    solFirlatGucu:     2.4,       // hedefi sola fırlatma yatay gücü
    solFirlatYuk:      0.45,      // sola fırlatmada hafif yukarı ivme
    iskeletMesafe:     7.5,       // iskeletin karşıya fırlatılma mesafesi
    iskeletBoyut:      64,
    boyut:             64
};

var ISKELET_SNBT = '{Name:"minecraft:skeleton",Scale:1.0f,ForcedSettings:0b,EntityData:{PersistenceRequired:0b,AbsorptionAmount:0.0f,UpdateBlocked:0b}}';
var BAYGIN_SNBT  = '{Pose:"sleeping",Name:"blockbuster.fred",ForcedSettings:0b}';

var YESIL = [
    [0.04, 1.00, 0.22],
    [0.02, 0.88, 0.18],
    [0.25, 1.00, 0.45],
    [0.01, 0.68, 0.14],
    [0.55, 1.00, 0.62]
];

var SES = {
    tp:       "minecraft:entity.endermen.teleport",
    kilit:    "minecraft:block.anvil.place",
    enerji:   "minecraft:block.beacon.ambient",
    hazir:    "minecraft:entity.evocation_illager.prepare_summon",
    sapla:    "minecraft:entity.player.attack.crit",
    cikarma:  "minecraft:entity.wither.break_block",
    dusme:    "minecraft:block.stone.fall",
    firlat:   "minecraft:entity.player.attack.sweep",
    patlama:  "minecraft:entity.generic.explode",
    bas:      "minecraft:block.note.bass"
};

// =====================================================================
//  GENEL YARDIMCILAR, GAMEMODE & PARTİKÜL
// =====================================================================
function nowMs() { return Number(new Date().getTime()); }
function pName(p) { return String(p.getName()); }
function sinirla(v, a, b) { return Math.max(a, Math.min(b, v)); }
function yumusat(t) { t = sinirla(t, 0, 1); return t * t * (3 - 2 * t); }
function easeIn(v) { v = sinirla(v, 0, 1); return v * v; }
function easeOut(v) { v = sinirla(v, 0, 1); return 1 - (1 - v) * (1 - v); }
function lerp(a, b, t) { return a + (b - a) * t; }
function snd(w, id, x, y, z, v, pt) { try { if (w) w.playSound(id, x, y, z, v, pt); } catch (e) {} }
function hata(p, msg) { try { p.send("§2[Doom] §a" + msg); } catch (e) {} }

function iksir(e, ad, sure, seviye) {
    try { var pt = mappet.getPotion(ad); if (pt && e) e.applyPotion(pt, sure, seviye, false); } catch (ex) {}
}
function iksirKaldir(e, ad) {
    try { var pt = mappet.getPotion(ad); if (pt && e && e.hasPotion(pt)) e.removePotion(pt); } catch (ex) {}
}

function gamemodeAl(ent) {
    try {
        if (!ent || !ent.isPlayer()) return null;
        if (ent.getGameMode) return Number(ent.getGameMode());
    } catch (e1) {}
    try {
        if (ent.getMinecraftEntity) {
            var mc = ent.getMinecraftEntity();
            if (mc && mc.interactionManager && mc.interactionManager.getGameType) {
                return Number(mc.interactionManager.getGameType().getID());
            }
        }
    } catch (e2) {}
    return 0;
}

function gamemodeAyarla(ctx, ent, modeId) {
    if (!ent) return;
    var isPl = false;
    try { isPl = Boolean(ent.isPlayer()); } catch (e0) {}
    if (!isPl) return;

    try {
        if (ent.setGameMode) {
            ent.setGameMode(modeId);
            return;
        }
    } catch (e1) {}

    try {
        var ad = String(ent.getName());
        if (ctx && ctx.getServer && ctx.getServer().executeCommand) {
            ctx.getServer().executeCommand("gamemode " + modeId + " " + ad);
        }
    } catch (e2) {}
}

var T_RED = null;
function tipRed() {
    if (!T_RED) {
        try { T_RED = mappet.getParticleType("reddust"); } catch (e) {}
    }
    return T_RED;
}

function yesil(w, x, y, z, n, j) {
    var t = tipRed();
    if (!t || !w) return;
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

function yesilKure(w, cx, cy, cz, r, n) {
    for (var i = 0; i < n; i++) {
        var th = Math.random() * Math.PI * 2;
        var ph = Math.acos(2 * Math.random() - 1);
        yesil(w,
            cx + r * Math.sin(ph) * Math.cos(th),
            cy + r * Math.cos(ph),
            cz + r * Math.sin(ph) * Math.sin(th),
            2, 0.05);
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

function yawHesapla(dx, dz) {
    return Math.atan2(-dx, dz) * 180 / Math.PI;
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

// =====================================================================
//  AKICI KOL & POZ ANİMASYONLARI
// =====================================================================

function doomPozu(faz, t) {
    var P = bosPoz();
    P.tb = 1;

    if (faz === "enerji") {
        // Sağ kol akıcı şekilde yukarı kalkar, dirsek/omuz doğal açıyla enerjiye odaklanır
        var k = yumusat(t);
        P.rax = lerp(0, 146, k);
        P.ray = lerp(0, 18, k);
        P.raz = lerp(0, 22, k);
        P.lax = lerp(0, 14, k);
        P.laz = lerp(0, -10, k);
        P.bx  = lerp(0, -3, k);
        P.hx  = lerp(0, -10, k);
    } else if (faz === "saplama") {
        // Kol ileri/gövdeye kararlı bir kavisle girer
        var ks = yumusat(easeIn(t));
        P.rax = lerp(146, 84, ks);
        P.ray = lerp(18, 8, ks);
        P.raz = lerp(22, 10, ks);
        P.lax = lerp(14, -12, ks);
        P.bx  = lerp(-3, 10, ks);
        P.by  = lerp(0, 8, ks);
        P.hx  = lerp(-10, 4, ks);
    } else if (faz === "sagCek") {
        // Sağ kol yatay düzlemde akıcı şekilde sağa açılır ve iskeleti çeker
        var kc = yumusat(t);
        var yay = Math.sin(kc * Math.PI) * 10;
        P.rax = lerp(84, 72, kc) + yay * 0.4;
        P.ray = lerp(8, 76, kc);
        P.raz = lerp(10, -28, kc);
        P.lax = lerp(-12, 18, kc);
        P.bx  = lerp(10, 4, kc);
        P.by  = lerp(8, 18, kc);
        P.hx  = lerp(4, -8, kc);
    } else if (faz === "solTutGotur") {
        // Sağ kol yerine dönerken sol kol akıcı şekilde hedefi kavrayıp sola taşır
        var kg = yumusat(t);
        P.rax = lerp(72, 0, kg);
        P.ray = lerp(76, 0, kg);
        P.raz = lerp(-28, 0, kg);
        P.lax = lerp(18, 82, kg);
        P.lay = lerp(0, -42, kg);
        P.laz = lerp(0, 18, kg);
        P.bx  = lerp(4, -6, kg);
        P.by  = lerp(18, -14, kg);
        P.hx  = lerp(-8, 5, kg);
    } else if (faz === "solFirlat") {
        // Sol kol keskin ama akıcı bir savurmayla hedefi sola fırlatır
        var kl = easeIn(t);
        P.lax = lerp(82, 112, kl);
        P.lay = lerp(-42, -68, kl);
        P.laz = lerp(18, 28, kl);
        P.bx  = lerp(-6, -12, kl);
        P.by  = lerp(-14, -22, kl);
        P.hx  = lerp(5, -6, kl);
    } else if (faz === "iskeletFirlat") {
        // Sol kol toparlanırken sağ kol akıcı şekilde iskeleti karşıya fırlatır
        var ki = easeIn(t);
        P.lax = lerp(112, 0, ki);
        P.lay = lerp(-68, 0, ki);
        P.laz = lerp(28, 0, ki);
        P.rax = lerp(0, 92, ki);
        P.ray = lerp(0, 14, ki);
        P.raz = lerp(0, 10, ki);
        P.bx  = lerp(-12, 14, ki);
        P.by  = lerp(-22, 8, ki);
        P.hx  = lerp(-6, 6, ki);
    }

    return P;
}

function bayginPozu(t) {
    var P = bosPoz();
    P.tb = 1;
    var k = easeOut(sinirla(t / 0.2, 0, 1));
    P.ay  = lerp(0, -2.0, k);
    P.bx  = lerp(0, -90, k);
    P.hx  = lerp(0, -20, k);
    P.rax = lerp(0, -40, k);
    P.raz = lerp(0, 25, k);
    P.lax = lerp(0, 40, k);
    P.laz = lerp(0, 25, k);
    P.rlx = lerp(0, 10, k);
    P.llx = lerp(0, -10, k);
    return P;
}

function bayginMorphUygula(h, hedefBase, t) {
    var P = bayginPozu(t);
    if (hedefBase) {
        var baz = tabanHazirla(hedefBase);
        if (morphUygula(h, nbtUret(baz, P))) return;
    }
    try {
        var sleepBaz = tabanHazirla(BAYGIN_SNBT);
        morphUygula(h, nbtUret(sleepBaz, P));
    } catch (e) {}
}

function iskeletMorfuOlustur() {
    try {
        return mappet.createMorph(ISKELET_SNBT);
    } catch (e) {
        try {
            return mappet.createMorph('{Name:"minecraft:skeleton"}');
        } catch (e2) {
            return null;
        }
    }
}

function iskeletGoster(w, morph, sure, x, y, z, yaw, pitch) {
    if (!morph || !w) return;
    try {
        w.displayMorph(morph, sure, x, y, z, yaw, pitch, CONFIG.iskeletBoyut, null);
    } catch (e) {}
}

// =====================================================================
//  ANA SAHNE
// =====================================================================
function iskeletCikarSahnesi(c, p, h) {
    var w = c.getWorld();
    var ad = pName(p);

    var hp0 = h.getPosition();
    var hh = 1.8;
    try { hh = Number(h.getHeight()); } catch (eH) {}

    var toDoomX = Number(p.getPosition().x) - Number(hp0.x);
    var toDoomZ = Number(p.getPosition().z) - Number(hp0.z);
    var hedefYaw = yawHesapla(toDoomX, toDoomZ);

    var radH = hedefYaw * Math.PI / 180;
    var bakX = -Math.sin(radH);
    var bakZ = Math.cos(radH);

    var doomX = Number(hp0.x) + bakX * CONFIG.onMesafe;
    var doomZ = Number(hp0.z) + bakZ * CONFIG.onMesafe;
    var doomY = yuzeyY(w, doomX, doomZ, Number(hp0.y));
    var doomYaw = yawHesapla(Number(hp0.x) - doomX, Number(hp0.z) - doomZ);

    var kilitPos = {
        x: Number(hp0.x),
        y: yuzeyY(w, Number(hp0.x), Number(hp0.z), Number(hp0.y)),
        z: Number(hp0.z),
        yaw: hedefYaw
    };

    var eskiGamemode = gamemodeAl(h);

    try {
        p.setPosition(doomX, doomY, doomZ);
        p.setMotion(0, 0, 0);
        p.setFallDistance(0);
        try { p.setRotation(doomYaw, 0); } catch (eR1) {}
    } catch (eP1) {}

    try {
        h.setPosition(kilitPos.x, kilitPos.y, kilitPos.z);
        h.setMotion(0, 0, 0);
        h.setFallDistance(0);
        try { h.setRotation(kilitPos.yaw, 0); } catch (eR2) {}
        iksir(h, "slowness", 240, 250);
    } catch (eP2) {}

    snd(w, SES.tp, doomX, doomY + 1.0, doomZ, 1.5, 1.0);
    snd(w, SES.kilit, kilitPos.x, kilitPos.y + 1.0, kilitPos.z, 1.4, 0.85);
    yesil(w, doomX, doomY + 1.0, doomZ, 55, 1.0);
    yesilHalka(w, kilitPos.x, kilitPos.y + 0.2, kilitPos.z, 1.35, 24, 0.12);

    var doomBase = morphMetni(p);
    var doomBaz = doomBase ? tabanHazirla(doomBase) : null;
    var hedefBase = morphMetni(h);
    var iskeletMorph = iskeletMorfuOlustur();

    var f = 0;
    var fEnerji        = CONFIG.enerjiSure;
    var fSaplama       = fEnerji + CONFIG.saplamaSure;
    var fCikarma       = fSaplama + CONFIG.cikarmaSure;
    var fSolTutGotur   = fCikarma + CONFIG.solTutGoturSure;
    var fSolFirlat     = fSolTutGotur + CONFIG.solFirlatSure;
    var fIskeletFirlat = fSolFirlat + CONFIG.iskeletFirlatSure;
    var fToplam        = fIskeletFirlat + CONFIG.bayginSure;

    var iskeletPos = { x: kilitPos.x, y: kilitPos.y + 1.0, z: kilitPos.z };
    var solFirlatildi = false;
    var bayginKonum = { x: kilitPos.x, y: kilitPos.y, z: kilitPos.z };
    var iskeletBaslangic = null;
    var iskeletYokOldu = false;

    c.scheduleScript(1, function dongu(ctx) {
        try {
            var ww = ctx.getWorld();
            var pl = ctx.getServer().getPlayer(ad);
            if (!pl) return;

            var pp = pl.getPosition();
            var yawRad = Number(pl.getYaw()) * Math.PI / 180;
            var ileriX = -Math.sin(yawRad), ileriZ = Math.cos(yawRad);
            var sagX   = -Math.cos(yawRad), sagZ   = -Math.sin(yawRad);
            var solX   = -sagX, solZ = -sagZ;

            // 1) SAĞ ELİ HAVAYA KALDIRIP ENERJİ TOPLAMA
            if (f < fEnerji) {
                try {
                    h.setPosition(kilitPos.x, kilitPos.y, kilitPos.z);
                    h.setMotion(0, 0, 0);
                    h.setFallDistance(0);
                } catch (eK1) {}

                var tE = sinirla(f / Math.max(1, fEnerji - 1), 0, 1);
                if (doomBaz) morphUygula(pl, nbtUret(doomBaz, doomPozu("enerji", tE)));

                var elX = Number(pp.x) + ileriX * 0.25 + sagX * 0.42;
                var elY = Number(pp.y) + lerp(1.3, 2.35, yumusat(tE));
                var elZ = Number(pp.z) + ileriZ * 0.25 + sagZ * 0.42;

                if (f === 0) snd(ww, SES.hazir, elX, elY, elZ, 1.5, 0.8);
                if (f % 5 === 0) snd(ww, SES.enerji, elX, elY, elZ, 1.1, 0.8 + tE * 0.6);

                var rToplam = lerp(1.6, 0.25, easeIn(tE));
                yesil(ww, elX, elY, elZ, 26, 0.55);
                yesilHalka(ww, elX, elY, elZ, rToplam, 24, 0.08);
                yesilKure(ww, elX, elY, elZ, lerp(1.2, 0.35, tE), 22);
            }
            // 2) ELİ GÖVDEYE SOKMA
            else if (f < fSaplama) {
                try {
                    h.setPosition(kilitPos.x, kilitPos.y, kilitPos.z);
                    h.setMotion(0, 0, 0);
                    h.setFallDistance(0);
                } catch (eK2) {}

                var tS = sinirla((f - fEnerji) / Math.max(1, fSaplama - 1), 0, 1);
                if (doomBaz) morphUygula(pl, nbtUret(doomBaz, doomPozu("saplama", tS)));

                var sapX = lerp(Number(pp.x) + sagX * 0.42, kilitPos.x, yumusat(tS));
                var sapY = lerp(Number(pp.y) + 2.2, kilitPos.y + hh * 0.55, yumusat(tS));
                var sapZ = lerp(Number(pp.z) + sagZ * 0.42, kilitPos.z, yumusat(tS));

                if (f === fEnerji) {
                    snd(ww, SES.sapla, kilitPos.x, kilitPos.y + 1.0, kilitPos.z, 2.0, 0.7);
                    snd(ww, SES.bas, kilitPos.x, kilitPos.y + 1.0, kilitPos.z, 1.6, 0.5);
                }

                yesilCizgi(ww, Number(pp.x) + sagX * 0.35, Number(pp.y) + 1.3, Number(pp.z) + sagZ * 0.35,
                           sapX, sapY, sapZ, 0.16, 5, 0.14);
                yesil(ww, sapX, sapY, sapZ, 45, 0.85);
            }
            // 3) SAĞA ÇEKİP İSKELETİ ÇIKARMA
            else if (f < fCikarma) {
                try {
                    h.setPosition(kilitPos.x, kilitPos.y, kilitPos.z);
                    h.setMotion(0, 0, 0);
                    h.setFallDistance(0);
                } catch (eK3) {}

                var tC = sinirla((f - fSaplama) / Math.max(1, fCikarma - 1), 0, 1);
                if (doomBaz) morphUygula(pl, nbtUret(doomBaz, doomPozu("sagCek", tC)));

                var cikX = lerp(kilitPos.x, kilitPos.x + sagX * 1.15, yumusat(tC));
                var cikY = lerp(kilitPos.y + hh * 0.5, kilitPos.y + 1.05, yumusat(tC));
                var cikZ = lerp(kilitPos.z, kilitPos.z + sagZ * 1.15, yumusat(tC));
                iskeletPos = { x: cikX, y: cikY, z: cikZ };

                if (f === fSaplama) {
                    snd(ww, SES.cikarma, kilitPos.x, kilitPos.y + 1.0, kilitPos.z, 2.2, 0.75);
                    snd(ww, SES.patlama, kilitPos.x, kilitPos.y + 1.0, kilitPos.z, 1.5, 0.9);
                    yesilKure(ww, kilitPos.x, kilitPos.y + hh * 0.55, kilitPos.z, 1.3, 55);
                }

                yesilCizgi(ww, kilitPos.x, kilitPos.y + hh * 0.55, kilitPos.z,
                           cikX, cikY, cikZ, 0.18, 6, 0.18);
                yesil(ww, cikX, cikY, cikZ, 40, 0.9);
                iskeletGoster(ww, iskeletMorph, 3, cikX, cikY - 0.8, cikZ, doomYaw + 20, 0);
            }
            // 4a) ADAMI TUTUP SOL ELE ALMA VE SOL ELİ SOLA GÖTÜRME
            else if (f < fSolTutGotur) {
                var tG = sinirla((f - fCikarma) / Math.max(1, fSolTutGotur - 1), 0, 1);
                if (doomBaz) morphUygula(pl, nbtUret(doomBaz, doomPozu("solTutGotur", tG)));

                var solGoturX = lerp(kilitPos.x, Number(pp.x) + ileriX * 0.85 + solX * 1.05, yumusat(tG));
                var solGoturY = lerp(kilitPos.y, yuzeyY(ww, Number(pp.x) + solX * 1.05, Number(pp.z) + solZ * 1.05, kilitPos.y), yumusat(tG));
                var solGoturZ = lerp(kilitPos.z, Number(pp.z) + ileriZ * 0.85 + solZ * 1.05, yumusat(tG));

                if (f === fCikarma) {
                    snd(ww, SES.kilit, solGoturX, solGoturY + 1.0, solGoturZ, 1.5, 1.05);
                }

                try {
                    h.setPosition(solGoturX, solGoturY, solGoturZ);
                    h.setMotion(0, 0, 0);
                    h.setFallDistance(0);
                } catch (eSG) {}

                var solElX = Number(pp.x) + ileriX * 0.85 + solX * lerp(0.35, 1.05, yumusat(tG));
                var solElY = Number(pp.y) + 1.22;
                var solElZ = Number(pp.z) + ileriZ * 0.85 + solZ * lerp(0.35, 1.05, yumusat(tG));
                yesilCizgi(ww, Number(pp.x) + solX * 0.35, Number(pp.y) + 1.22, Number(pp.z) + solZ * 0.35,
                           solElX, solElY, solElZ, 0.2, 4, 0.16);
                yesil(ww, solElX, solElY, solElZ, 22, 0.65);

                iskeletGoster(ww, iskeletMorph, 3, iskeletPos.x, iskeletPos.y - 0.8, iskeletPos.z, doomYaw + 20, 0);
            }
            // 4b) SOL EL İLE ADAMI SOLA FIRLATMA + FIRLATTIĞI GİBİ GAMEMODE 3
            else if (f < fSolFirlat) {
                var tL = sinirla((f - fSolTutGotur) / Math.max(1, fSolFirlat - 1), 0, 1);
                if (doomBaz) morphUygula(pl, nbtUret(doomBaz, doomPozu("solFirlat", tL)));

                if (!solFirlatildi) {
                    solFirlatildi = true;
                    iksirKaldir(h, "slowness");
                    gamemodeAyarla(ctx, h, 3);
                    snd(ww, SES.firlat, Number(pp.x) + solX, Number(pp.y) + 1.0, Number(pp.z) + solZ, 2.0, 0.85);
                    try {
                        h.addMotion(solX * CONFIG.solFirlatGucu, CONFIG.solFirlatYuk, solZ * CONFIG.solFirlatGucu);
                        h.setFallDistance(0);
                    } catch (eSF) {}
                }

                iskeletGoster(ww, iskeletMorph, 3, iskeletPos.x, iskeletPos.y - 0.8, iskeletPos.z, doomYaw + 20, 0);

                try {
                    var hNow = h.getPosition();
                    bayginKonum = {
                        x: Number(hNow.x),
                        y: yuzeyY(ww, Number(hNow.x), Number(hNow.z), Number(hNow.y)),
                        z: Number(hNow.z)
                    };
                    yesil(ww, Number(hNow.x), Number(hNow.y) + 0.6, Number(hNow.z), 18, 0.75);
                } catch (eHN) {}
            }
            // 5) SAĞ EL İLE İSKELETİ KARŞIYA FIRLATIP YOK ETME
            else if (f < fIskeletFirlat) {
                var tIF = sinirla((f - fSolFirlat) / Math.max(1, fIskeletFirlat - 1), 0, 1);
                if (doomBaz) morphUygula(pl, nbtUret(doomBaz, doomPozu("iskeletFirlat", tIF)));

                if (!iskeletBaslangic) {
                    iskeletBaslangic = { x: iskeletPos.x, y: iskeletPos.y, z: iskeletPos.z };
                    snd(ww, SES.firlat, iskeletBaslangic.x, iskeletBaslangic.y, iskeletBaslangic.z, 2.1, 0.8);
                }

                var karsiX = iskeletBaslangic.x + bakX * CONFIG.iskeletMesafe;
                var karsiZ = iskeletBaslangic.z + bakZ * CONFIG.iskeletMesafe;
                var karsiY = yuzeyY(ww, karsiX, karsiZ, iskeletBaslangic.y);

                var curIX = lerp(iskeletBaslangic.x, karsiX, yumusat(tIF));
                var curIY = lerp(iskeletBaslangic.y, karsiY + 0.35, yumusat(tIF)) + Math.sin(tIF * Math.PI) * 0.7;
                var curIZ = lerp(iskeletBaslangic.z, karsiZ, yumusat(tIF));

                yesilCizgi(ww, iskeletBaslangic.x, iskeletBaslangic.y, iskeletBaslangic.z,
                           curIX, curIY, curIZ, 0.25, 5, 0.22);
                yesil(ww, curIX, curIY + 0.5, curIZ, 32, 0.85);

                if (tIF < 0.88) {
                    iskeletGoster(ww, iskeletMorph, 2, curIX, curIY - 0.6, curIZ, doomYaw + tIF * 140, tIF * 55);
                } else if (!iskeletYokOldu) {
                    iskeletYokOldu = true;
                    snd(ww, SES.patlama, karsiX, karsiY + 0.4, karsiZ, 2.2, 0.7);
                    snd(ww, SES.bas, karsiX, karsiY + 0.4, karsiZ, 1.8, 0.55);
                    yesil(ww, karsiX, karsiY + 0.6, karsiZ, 110, 1.45);
                    yesilHalka(ww, karsiX, karsiY + 0.2, karsiZ, 1.9, 30, 0.16);
                    yesilKure(ww, karsiX, karsiY + 0.7, karsiZ, 1.6, 55);
                }
            }

            // Hedef sola fırlatıldıktan sonra yerde tam alçak (-90° yatık) baygın kalır
            if (f >= fSolFirlat && f < fToplam) {
                if (f === fSolFirlat) {
                    snd(ww, SES.dusme, bayginKonum.x, bayginKonum.y + 0.1, bayginKonum.z, 1.6, 0.75);
                    yesil(ww, bayginKonum.x, bayginKonum.y + 0.2, bayginKonum.z, 45, 0.9);
                }
                try {
                    h.setPosition(bayginKonum.x, bayginKonum.y, bayginKonum.z);
                    h.setMotion(0, 0, 0);
                    h.setFallDistance(0);
                    iksir(h, "slowness", 35, 250);
                    iksir(h, "blindness", 35, 1);
                } catch (eBay) {}

                var tBay = (f - fSolFirlat) / Math.max(1, CONFIG.solFirlatSure + CONFIG.iskeletFirlatSure + CONFIG.bayginSure);
                bayginMorphUygula(h, hedefBase, tBay);

                if (f % 8 === 0) {
                    yesil(ww, bayginKonum.x, bayginKonum.y + 0.15, bayginKonum.z, 8, 0.65);
                }
            }

            // OyuncuAdi sağ elle iskelet fırlatma bittikten sonra normal pozuna döner
            if (f >= fIskeletFirlat && doomBase) {
                morphUygula(pl, doomBase);
            }

            f++;
            if (f < fToplam) {
                ctx.scheduleScript(1, dongu);
            } else {
                if (doomBase) morphUygula(pl, doomBase);
                if (hedefBase) morphUygula(h, hedefBase);
                iksirKaldir(h, "slowness");
                iksirKaldir(h, "blindness");
                if (eskiGamemode !== null && eskiGamemode !== 3) gamemodeAyarla(ctx, h, eskiGamemode);
                pl.getStates().setNumber("doom_iskelet_aktif", 0);
            }
        } catch (err) {
            try {
                var plErr = ctx.getServer().getPlayer(ad);
                if (plErr) {
                    plErr.getStates().setNumber("doom_iskelet_aktif", 0);
                    if (doomBase) morphUygula(plErr, doomBase);
                }
                if (hedefBase) morphUygula(h, hedefBase);
                iksirKaldir(h, "slowness");
                iksirKaldir(h, "blindness");
                if (eskiGamemode !== null && eskiGamemode !== 3) gamemodeAyarla(ctx, h, eskiGamemode);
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
    if (Number(st.getNumber("doom_iskelet_aktif")) === 1 && nowMs() - Number(st.getNumber("doom_iskelet_hb")) < 9000) {
        return;
    }

    var w = c.getWorld();
    var h = hedefBul(w, p, CONFIG.menzil);
    if (!h) {
        hata(p, "Hedef bulunamadı! Bir oyuncuya bakarak çalıştır.");
        return;
    }

    st.setNumber("doom_iskelet_aktif", 1);
    st.setNumber("doom_iskelet_hb", nowMs());
    iskeletCikarSahnesi(c, p, h);
}