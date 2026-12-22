// =====================================================================
//  YEŞİL YAKALAMA & FIRLATMA v2 — 1 BLOK YAKIN KİLİT + ORTA/HIZLI TEMPO
// =====================================================================
//  KULLANIM : Oyuncu hasar aldığında tetiklenen event'e bağla -> main
//  AKIŞ     :
//    - Hasar iptal edilir ("OyuncuAdi" hasar yemez)
//    - Sağ / Sol / Ön vuruşta:
//        1) Saldırgan vurduğu yöne (sağ/sol) göre OyuncuAdi'in 1 blok yakınına
//           gelip kitlenir ve vurduğu eli havada/uzanmış kalır
//        2) OyuncuAdi gövdesini hiç oynatmadan ORTA hızda ilgili kolunu
//           uzatıp saldırganın elini/kolunu tutar
//        3) Tutulan kol BİRAZ HIZLI savrulur ve saldırgan geriye fırlatılır,
//           sonra kol ve pozlar normale döner
//    - Arkadan vurulursa: animasyonsuz normal geriye püskürtülür
// =====================================================================

var CONFIG = {
    sahip:          "OyuncuAdi",
    yakinaMesafe:   1.0,       // saldırganın senin kaç blok yakınına çekilip kitleneceği
    firlatmaGucu:   2.75,      // geriye fırlatma yatay gücü
    firlatmaYuk:    0.75,      // fırlatmada hafif yukarı ivme
    arkaItmeGucu:   1.9,       // arkadan vuruşta normal geriye püskürtme gücü
    arkaItmeYuk:    0.35,      // arkadan vuruşta hafif yukarı ivme
    tutmaSure:      10,        // elini havada tutup senin kolunun uzanma süresi (orta hız, tick)
    firlatmaSure:   6,         // kolunu tutup geriye fırlatma süresi (biraz hızlı, tick)
    boyut:          64
};

var K_KOL_AKTIF = "yesil_kol_aktif";
var K_KOL_LOOP  = "yesil_kol_loop";

var YESIL = [
    [0.04, 1.00, 0.22],
    [0.02, 0.88, 0.18],
    [0.25, 1.00, 0.45],
    [0.01, 0.68, 0.14],
    [0.55, 1.00, 0.62]
];

var SES = {
    yakala:  "minecraft:block.anvil.place",
    firlat:  "minecraft:entity.generic.explode",
    savur:   "minecraft:entity.player.attack.sweep",
    puskurt: "minecraft:entity.endermen.teleport"
};

// =====================================================================
//  GENEL YARDIMCILAR & PARTİKÜL
// =====================================================================
function sinirla(v, a, b) {
    return Math.max(a, Math.min(b, v));
}

function yumusat(t) {
    t = sinirla(t, 0, 1);
    return t * t * (3 - 2 * t);
}

function hizliCikis(t) {
    t = sinirla(t, 0, 1);
    return 1 - Math.pow(1 - t, 3);
}

function lerp(a, b, t) {
    return a + (b - a) * t;
}

function snd(w, id, x, y, z, v, pt) {
    try { if (w) w.playSound(id, x, y, z, v, pt); } catch (e) {}
}

function iksir(e, ad, sure, seviye) {
    try { var pt = mappet.getPotion(ad); if (pt && e) e.applyPotion(pt, sure, seviye, false); } catch (ex) {}
}

function iksirKaldir(e, ad) {
    try { var pt = mappet.getPotion(ad); if (pt && e && e.hasPotion(pt)) e.removePotion(pt); } catch (ex) {}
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

function saldirganBul(c) {
    var s = null;
    try { s = c.getObject(); } catch (e1) {}
    if (!s) { try { s = c.getSource(); } catch (e2) {} }
    if (!s) { try { s = c.getEntity(); } catch (e3) {} }
    return s;
}

// Saldırganın "OyuncuAdi"e göre hangi yönden vurduğunu bulur:
// "sag" | "sol" | "on" | "arka"
function vurusYonuBul(p, saldiran) {
    if (!saldiran) return "on";
    try {
        var pp = p.getPosition();
        var sp = saldiran.getPosition();
        var yaw = Number(p.getYaw()) * Math.PI / 180;

        var ileriX = -Math.sin(yaw);
        var ileriZ = Math.cos(yaw);
        var sagX   = -Math.cos(yaw);
        var sagZ   = -Math.sin(yaw);

        var dx = Number(sp.x) - Number(pp.x);
        var dz = Number(sp.z) - Number(pp.z);
        var len = Math.sqrt(dx * dx + dz * dz);
        if (len < 0.001) return "on";

        var nx = dx / len;
        var nz = dz / len;

        var onCarpim  = nx * ileriX + nz * ileriZ;
        var sagCarpim = nx * sagX   + nz * sagZ;

        if (onCarpim < -0.35 && Math.abs(sagCarpim) < 0.75) {
            return "arka";
        }
        if (Math.abs(sagCarpim) >= 0.45) {
            return sagCarpim > 0 ? "sag" : "sol";
        }
        return onCarpim >= 0 ? "on" : "arka";
    } catch (e) {
        return "on";
    }
}

// Saldırganın vurduğu yöne göre OyuncuAdi'in 1 blok yakınındaki kilit noktasını hesaplar
function yakinKilitNoktasi(w, p, yon) {
    var pp = p.getPosition();
    var yaw = Number(p.getYaw()) * Math.PI / 180;

    var ileriX = -Math.sin(yaw);
    var ileriZ = Math.cos(yaw);
    var sagX   = -Math.cos(yaw);
    var sagZ   = -Math.sin(yaw);

    var vx, vz;
    if (yon === "sag") {
        // Sağ ön çapraz / sağ taraf (1 blok yakını)
        vx = sagX * 0.85 + ileriX * 0.52;
        vz = sagZ * 0.85 + ileriZ * 0.52;
    } else if (yon === "sol") {
        // Sol ön çapraz / sol taraf (1 blok yakını)
        vx = -sagX * 0.85 + ileriX * 0.52;
        vz = -sagZ * 0.85 + ileriZ * 0.52;
    } else {
        // Ön taraf (1 blok yakını)
        vx = ileriX;
        vz = ileriZ;
    }

    var len = Math.sqrt(vx * vx + vz * vz);
    if (len < 0.001) { vx = ileriX; vz = ileriZ; len = 1; }
    vx /= len;
    vz /= len;

    var kx = Number(pp.x) + vx * CONFIG.yakinaMesafe;
    var kz = Number(pp.z) + vz * CONFIG.yakinaMesafe;
    var ky = yuzeyY(w, kx, kz, Number(pp.y));

    // OyuncuAdi'e bakan yaw açısı
    var bakYaw = yawHesapla(Number(pp.x) - kx, Number(pp.z) - kz);
    return { x: kx, y: ky, z: kz, yaw: bakYaw };
}

function geriyeIt(kaynak, hedef, yatayGuc, yukariGuc) {
    if (!hedef) return;
    try {
        var kp = kaynak.getPosition();
        var hp = hedef.getPosition();
        var dx = Number(hp.x) - Number(kp.x);
        var dz = Number(hp.z) - Number(kp.z);
        var len = Math.sqrt(dx * dx + dz * dz);
        if (len < 0.05) {
            var yaw = Number(kaynak.getYaw()) * Math.PI / 180;
            dx = -Math.sin(yaw);
            dz = Math.cos(yaw);
            len = 1;
        }
        hedef.addMotion((dx / len) * yatayGuc, yukariGuc, (dz / len) * yatayGuc);
        try { hedef.setFallDistance(0); } catch (eF) {}
    } catch (e) {}
}

// =====================================================================
//  CUSTOMPOSE MOTORU (Gövde sabit, sadece kol veya hedef kolu havada)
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
    try {
        ent.setMorph(mappet.createMorph(snbt));
        return true;
    } catch (e) {
        return false;
    }
}

// OyuncuAdi'in kol pozu:
// - Faz 1 (tutma): orta hızda uzanıp tutar (body / head / bacaklar 0 kalır)
// - Faz 2 (fırlatma): biraz daha hızlı savrulup geriye döner
function sahipKolPozu(faz, t, kolTarafi) {
    var P = bosPoz();
    P.tb = 1;

    var uzanma = 0;
    if (faz === "tutma") {
        // Orta hızda kolu kaldırıp tutma pozisyonuna oturma
        uzanma = yumusat(sinirla(t / 0.75, 0, 1));
    } else if (faz === "firlatma") {
        // Tutulu kolu biraz hızlı savurup geriye çekme
        uzanma = 1 - hizliCikis(t);
    }

    if (kolTarafi === "sol") {
        P.lax = lerp(0, 98, uzanma);
        P.lay = lerp(0, -24, uzanma);
        P.laz = lerp(0, 26, uzanma);
    } else {
        P.rax = lerp(0, 98, uzanma);
        P.ray = lerp(0, 24, uzanma);
        P.raz = lerp(0, 26, uzanma);
    }

    return P;
}

// Saldırganın vurduğu eli havada tutma / fırlatma anında geriye çekilme pozu
function saldirganElHavadaPozu(faz, t, kolTarafi) {
    var P = bosPoz();
    P.tb = 1;

    var elHavada = 0;
    if (faz === "tutma") {
        // Yumruk attığı kolu havada/ileri uzanmış halde tutar
        elHavada = yumusat(sinirla(t / 0.45, 0, 1));
    } else if (faz === "firlatma") {
        elHavada = 1 - hizliCikis(t);
    }

    if (kolTarafi === "sol") {
        P.lax = lerp(0, 118, elHavada);
        P.laz = lerp(0, 24, elHavada);
    } else {
        P.rax = lerp(0, 118, elHavada);
        P.raz = lerp(0, 24, elHavada);
    }

    return P;
}

// =====================================================================
//  ANA SAHNE: 1 BLOK YAKINA KİLİT -> ORTA HIZDA TUTMA -> HIZLI FIRLATMA
// =====================================================================
function yakalaVeFirlat(c, p, saldiran, yon) {
    var w = c.getWorld();
    var ad = String(p.getName());
    var kolTarafi = (yon === "sol") ? "sol" : "sag"; // sağ/ön -> sağ kol, sol -> sol kol

    var pp = p.getPosition();
    yesil(w, Number(pp.x), Number(pp.y) + 1.0, Number(pp.z), 45, 0.9);
    yesilHalka(w, Number(pp.x), Number(pp.y) + 0.2, Number(pp.z), 1.1, 20, 0.1);

    if (!saldiran) return;

    // Saldırganı vurduğu yöne göre OyuncuAdi'in 1 blok yakınına getirip kilitle
    var kilit = yakinKilitNoktasi(w, p, yon);
    try {
        saldiran.setPosition(kilit.x, kilit.y, kilit.z);
        saldiran.setMotion(0, 0, 0);
        saldiran.setFallDistance(0);
        try { saldiran.setRotation(kilit.yaw, 0); } catch (eRot) {}
        iksir(saldiran, "slowness", CONFIG.tutmaSure + CONFIG.firlatmaSure + 10, 250);
    } catch (e0) {}

    var saldiranBase = morphMetni(saldiran);
    var saldiranBaz = saldiranBase ? tabanHazirla(saldiranBase) : null;

    var oyuncuBase = morphMetni(p);
    var oyuncuBaz = oyuncuBase ? tabanHazirla(oyuncuBase) : null;

    snd(w, SES.yakala, kilit.x, kilit.y + 1.1, kilit.z, 1.5, 1.0);
    yesil(w, kilit.x, kilit.y + 1.1, kilit.z, 55, 1.0);
    yesilHalka(w, kilit.x, kilit.y + 0.2, kilit.z, 1.0, 22, 0.08);

    var st = p.getStates();
    st.setNumber(K_KOL_AKTIF, 1);
    st.add(K_KOL_LOOP, 1);
    var loop = Number(st.getNumber(K_KOL_LOOP));

    var f = 0;
    var firlatildi = false;
    var toplamTick = CONFIG.tutmaSure + CONFIG.firlatmaSure;

    c.scheduleScript(1, function dongu(ctx) {
        try {
            var ww = ctx.getWorld();
            var pl = ctx.getServer().getPlayer(ad);
            if (!pl) return;

            var pNow = pl.getPosition();
            var yawRad = Number(pl.getYaw()) * Math.PI / 180;
            var sagX = -Math.cos(yawRad), sagZ = -Math.sin(yawRad);
            var ileriX = -Math.sin(yawRad), ileriZ = Math.cos(yawRad);
            var kolSign = (kolTarafi === "sol") ? -1 : 1;

            var elX = Number(pNow.x) + ileriX * 0.85 + sagX * 0.42 * kolSign;
            var elY = Number(pNow.y) + 1.32;
            var elZ = Number(pNow.z) + ileriZ * 0.85 + sagZ * 0.42 * kolSign;

            if (f < CONFIG.tutmaSure) {
                // 1. AŞAMA (ORTA HIZ): Saldırgan 1 blok yakında kilitli, vurduğu eli havada, OyuncuAdi kolunu uzatıp tutuyor
                var tTut = sinirla(f / Math.max(1, CONFIG.tutmaSure - 1), 0, 1);

                try {
                    saldiran.setPosition(kilit.x, kilit.y, kilit.z);
                    saldiran.setMotion(0, 0, 0);
                    saldiran.setFallDistance(0);
                    try { saldiran.setRotation(kilit.yaw, 0); } catch (eR2) {}
                } catch (eK) {}

                if (oyuncuBaz) {
                    morphUygula(pl, nbtUret(oyuncuBaz, sahipKolPozu("tutma", tTut, kolTarafi)));
                }
                if (saldiranBaz) {
                    morphUygula(saldiran, nbtUret(saldiranBaz, saldirganElHavadaPozu("tutma", tTut, kolTarafi)));
                }

                // Tutulan el çevresinde yeşil reddust izi
                yesilCizgi(ww,
                    Number(pNow.x) + sagX * 0.35 * kolSign, Number(pNow.y) + 1.25, Number(pNow.z) + sagZ * 0.35 * kolSign,
                    elX, elY, elZ, 0.22, 3, 0.14);
                yesil(ww, elX, elY, elZ, 16, 0.4);
            } else if (f < toplamTick) {
                // 2. AŞAMA (BİRAZ HIZLI): Kolunu tutup geriye fırlatma
                if (!firlatildi) {
                    firlatildi = true;
                    iksirKaldir(saldiran, "slowness");
                    geriyeIt(pl, saldiran, CONFIG.firlatmaGucu, CONFIG.firlatmaYuk);
                    snd(ww, SES.firlat, kilit.x, kilit.y + 1.1, kilit.z, 2.1, 0.85);
                    snd(ww, SES.savur, Number(pNow.x), Number(pNow.y) + 1.2, Number(pNow.z), 1.6, 0.95);
                }

                var tFirlat = sinirla((f - CONFIG.tutmaSure) / Math.max(1, CONFIG.firlatmaSure - 1), 0, 1);

                if (oyuncuBaz) {
                    morphUygula(pl, nbtUret(oyuncuBaz, sahipKolPozu("firlatma", tFirlat, kolTarafi)));
                }
                if (saldiranBaz) {
                    morphUygula(saldiran, nbtUret(saldiranBaz, saldirganElHavadaPozu("firlatma", tFirlat, kolTarafi)));
                }

                var sNow = null;
                try { sNow = saldiran.getPosition(); } catch (eS) {}
                var sx = sNow ? Number(sNow.x) : kilit.x;
                var sy = sNow ? Number(sNow.y) + 1.0 : kilit.y + 1.0;
                var sz = sNow ? Number(sNow.z) : kilit.z;

                yesilCizgi(ww, elX, elY, elZ, sx, sy, sz, 0.22, 5, 0.2);
                yesil(ww, sx, sy, sz, 45, 1.15);
                yesilHalka(ww, sx, (sNow ? Number(sNow.y) : kilit.y) + 0.2, sz, 1.4, 22, 0.14);
            }

            f++;
            if (f < toplamTick && Number(pl.getStates().getNumber(K_KOL_LOOP)) === loop) {
                ctx.scheduleScript(1, dongu);
            } else {
                if (oyuncuBase) morphUygula(pl, oyuncuBase);
                if (saldiranBase) morphUygula(saldiran, saldiranBase);
                iksirKaldir(saldiran, "slowness");
                pl.getStates().setNumber(K_KOL_AKTIF, 0);
            }
        } catch (err) {
            try {
                var plErr = ctx.getServer().getPlayer(ad);
                if (plErr) plErr.getStates().setNumber(K_KOL_AKTIF, 0);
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
    if (String(p.getName()) !== CONFIG.sahip) return;

    // Hasar yemeyi engelle
    try { c.cancel(); } catch (e) {}
    try { if (c.setDamage) c.setDamage(0); } catch (eD) {}

    var w = c.getWorld();
    var saldiran = saldirganBul(c);
    var yon = vurusYonuBul(p, saldiran);

    // Arkadan vurulursa: animasyonsuz normal geriye püskürtme
    if (yon === "arka") {
        var pp = p.getPosition();
        snd(w, SES.puskurt, Number(pp.x), Number(pp.y) + 1.0, Number(pp.z), 1.3, 1.05);
        yesil(w, Number(pp.x), Number(pp.y) + 1.0, Number(pp.z), 45, 0.9);
        if (saldiran) {
            geriyeIt(p, saldiran, CONFIG.arkaItmeGucu, CONFIG.arkaItmeYuk);
            try {
                var sp = saldiran.getPosition();
                yesil(w, Number(sp.x), Number(sp.y) + 1.0, Number(sp.z), 50, 1.0);
                yesilHalka(w, Number(sp.x), Number(sp.y) + 0.2, Number(sp.z), 1.2, 20, 0.12);
            } catch (eA) {}
        }
        return;
    }

    // Sağ / Sol / Ön vuruşlarda 1 blok yakınına çekip kilitle, eli havada tut ve geriye fırlat
    var st = p.getStates();
    if (Number(st.getNumber(K_KOL_AKTIF)) === 1) return;

    yakalaVeFirlat(c, p, saldiran, yon);
}