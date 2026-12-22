// ======================================================
// GOD EMPEROR DOOM
// COSMIC CHOKEHOLD RELEASE
// Mappet 0.9 | Minecraft 1.12.2
// Giriş: main
// ======================================================

var CONFIG = {
    sahip: "OyuncuAdi",
    menzil: 45,

    dusmeTick: 16,
    oturmaTick: 14,
    oturmaBekleme: 24,
    ayagaKalkmaTick: 20,
    kolIndirmeTick: 18,

    dusmeTitresimi: 0.07,

    efekt: true,
    ses: true
};

var ST_AKTIF = "doom_choke_active";
var ST_HEDEF = "doom_choke_target";
var ST_SAHIP = "doom_choke_owner";
var ST_TOKEN = "doom_choke_token";
var ST_BASE = "doom_choke_original";
var ST_RELEASE = "doom_choke_release";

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

var YESIL = [0.08, 1.0, 0.18];
var ACIK_YESIL = [0.35, 1.0, 0.45];
var KOYU_YESIL = [0.015, 0.45, 0.08];

var AKTIF_KISILER = {};

// ======================================================
// GENEL YARDIMCILAR
// ======================================================

function sinirla(v, a, b) {
    return Math.max(a, Math.min(b, v));
}

function yumusat(t) {
    t = sinirla(t, 0, 1);
    return t * t * (3 - 2 * t);
}

function lerp(a, b, k) {
    return a + (b - a) * k;
}

function isSahip(e) {
    if (!e || typeof e.getName !== "function") return false;
    if (CONFIG.sahip === "") return true;
    return String(e.getName()) === CONFIG.sahip;
}

function konum(e) {
    var q = e.getPosition();

    return {
        x: Number(q.x),
        y: Number(q.y),
        z: Number(q.z)
    };
}

function mesaj(p, s) {
    try {
        p.send("\u00a78[\u00a72DOOM\u00a78] \u00a7f" + s);
    } catch (e) {}
}

function snd(w, id, x, y, z, v, pitch) {
    if (!CONFIG.ses) return;

    try {
        w.playSound(
            "minecraft:" + id,
            x, y, z,
            v, pitch
        );
    } catch (e) {}
}

function fx(w, n, x, y, z, c, dx, dy, dz, s) {
    if (!CONFIG.efekt) return;

    try {
        var t = mappet.getParticleType(n);

        if (t) {
            w.spawnParticles(
                t, true,
                x, y, z,
                c, dx, dy, dz, s
            );
        }
    } catch (e) {}
}

function toz(w, x, y, z, renk, adet) {
    if (!CONFIG.efekt) return;

    try {
        var pt = mappet.getParticleType("reddust");

        if (!pt) return;

        for (var i = 0; i < adet; i++) {
            w.spawnParticles(
                pt, true,
                x, y, z,
                0,
                Math.max(renk[0], 0.001),
                renk[1],
                renk[2],
                1.0
            );
        }
    } catch (e) {}
}

// ======================================================
// OYUNCU BULMA
// ======================================================

function oyuncuBul(c, w, ad) {
    try {
        var p = c.getServer().getPlayer(String(ad));

        if (p) return p;
    } catch (e) {}

    try {
        var list = w.getPlayers();

        for (var i = 0; i < list.size(); i++) {
            var pl = list.get(i);

            if (pl && String(pl.getName()) === String(ad)) {
                return pl;
            }
        }
    } catch (e2) {}

    return null;
}

// ======================================================
// HEDEF BULMA
// ======================================================

function hedefBul(w, p) {
    var eye = konum(p);
    var look = p.getLook();

    try {
        eye.y += Number(p.getEyeHeight());
    } catch (e) {
        eye.y += 1.62;
    }

    var list = w.getEntities(
        eye.x, eye.y, eye.z,
        CONFIG.menzil
    );

    var best = null;
    var bestScore = 999999;

    for (var i = 0; i < list.size(); i++) {
        var e = list.get(i);

        if (!e) continue;

        try {
            if (!e.isPlayer()) continue;
            if (e.isSame(p)) continue;
        } catch (err) {
            continue;
        }

        var q = konum(e);

        var vx = q.x - eye.x;
        var vy = q.y + 0.9 - eye.y;
        var vz = q.z - eye.z;

        var t = vx * Number(look.x) +
            vy * Number(look.y) +
            vz * Number(look.z);

        if (t < 0.4 || t > CONFIG.menzil) continue;

        var px = vx - Number(look.x) * t;
        var py = vy - Number(look.y) * t;
        var pz = vz - Number(look.z) * t;

        var perp = Math.sqrt(px*px + py*py + pz*pz);

        if (perp > 1.0 + t * 0.025) continue;

        var score = perp + t * 0.002;

        if (score < bestScore) {
            bestScore = score;
            best = e;
        }
    }

    return best;
}

// ======================================================
// CUSTOMPOSE PARSER
// Orange Justice scriptindeki sistem
// ======================================================

function eslestir(s, bas) {
    var d = 0;
    var tirnak = false;

    for (var i = bas; i < s.length; i++) {
        var ch = s.charAt(i);

        if (tirnak) {
            if (ch === "\\") i++;
            else if (ch === "\"") tirnak = false;
            continue;
        }

        if (ch === "\"") {
            tirnak = true;
        } else if (ch === "{") {
            d++;
        } else if (ch === "}") {
            d--;

            if (d === 0) return i;
        }
    }

    return -1;
}

function ustSeviyeBol(g) {
    var out = [];
    var d = 0;
    var tirnak = false;
    var bas = 0;

    for (var i = 0; i < g.length; i++) {
        var ch = g.charAt(i);

        if (tirnak) {
            if (ch === "\\") i++;
            else if (ch === "\"") tirnak = false;
            continue;
        }

        if (ch === "\"") {
            tirnak = true;
        } else if (ch === "[" || ch === "{") {
            d++;
        } else if (ch === "]" || ch === "}") {
            d--;
        } else if (ch === "," && d === 0) {
            out.push(g.substring(bas, i));
            bas = i + 1;
        }
    }

    if (bas < g.length) {
        out.push(g.substring(bas));
    }

    return out;
}

function sayiDizisi(s) {
    var a = String(s).split(",");
    var o = [];

    for (var i = 0; i < a.length; i++) {
        o.push(
            parseFloat(
                String(a[i]).replace(/[fFdD\s]/g, "")
            )
        );
    }

    return o;
}

function uzuvAyristir(ad, govde) {
    var parcalar = ustSeviyeBol(govde);

    var u = {
        ad: ad,
        p: null,
        r: null,
        s: null,
        ek: []
    };

    for (var i = 0; i < parcalar.length; i++) {
        var pc = parcalar[i].replace(/^\s+|\s+$/g, "");
        var kolon = pc.indexOf(":");

        if (kolon < 0 || pc === "") continue;

        var anahtar = pc.substring(0, kolon);
        var deger = pc.substring(kolon + 1);

        if (anahtar === "P" && deger.charAt(0) === "[") {
            u.p = sayiDizisi(deger.substring(1, deger.length - 1));
        } else if (anahtar === "R" && deger.charAt(0) === "[") {
            u.r = sayiDizisi(deger.substring(1, deger.length - 1));
        } else if (anahtar === "S" && deger.charAt(0) === "[") {
            u.s = sayiDizisi(deger.substring(1, deger.length - 1));
        } else {
            u.ek.push(pc);
        }
    }

    return u;
}

function poseAyir(snbt) {
    var ci = snbt.indexOf("CustomPose:{");

    if (ci < 0) return null;

    var ac = ci + "CustomPose:".length;
    var kp = eslestir(snbt, ac);

    if (kp < 0) return null;

    var ic = snbt.substring(ac + 1, kp);
    var sm = /Size:\[[^\]]*\]/.exec(ic);

    var size = sm ?
        sm[0].substring(5) :
        "[0.6f,1.8f,0.6f]";

    var sonuc = {
        once: snbt.substring(0, ci),
        sonra: snbt.substring(kp + 1),
        size: size,
        limbler: [],
        virgul: false
    };

    var pi = ic.indexOf("Poses:{");

    if (pi < 0) return sonuc;

    var pac = pi + "Poses:".length;
    var pkp = eslestir(ic, pac);

    if (pkp < 0) return sonuc;

    var pic = ic.substring(pac + 1, pkp);
    var i = 0;

    while (i < pic.length) {
        var kolon = pic.indexOf(":", i);

        if (kolon < 0) break;

        var ad = pic.substring(i, kolon).replace(/^[\s,]+|\s+$/g, "");
        var acik = pic.indexOf("{", kolon);

        if (acik < 0) break;

        var kapa = eslestir(pic, acik);

        if (kapa < 0) break;

        sonuc.limbler.push(
            uzuvAyristir(ad, pic.substring(acik + 1, kapa))
        );

        i = kapa + 1;
    }

    return sonuc;
}

function varsayilanBaz(snbt) {
    var mm = /Name:"([^"]*)"/.exec(snbt);
    var model = mm ? String(mm[1]).toLowerCase() : "";
    var armX = model.indexOf("steve") >= 0 ? 6 : 5.5;

    var limbler = [];

    for (var i = 0; i < UZUV_SIRASI.length; i++) {
        var ad = UZUV_SIRASI[i];
        var p = ALEX_P[ad].slice();

        if (ad === "left_arm") p[0] = armX;
        if (ad === "right_arm") p[0] = -armX;

        limbler.push({
            ad: ad,
            p: p,
            r: null,
            s: null,
            ek: ad === "anchor" ? ["C:16777215"] : []
        });
    }

    var icerik = snbt.length > 2 ? snbt.substring(1) : "}";

    return {
        once: "{",
        sonra: icerik,
        size: "[0.6f,1.8f,0.6f]",
        limbler: limbler,
        virgul: icerik.charAt(0) !== "}"
    };
}

function tabanHazirla(snbt) {
    var a = poseAyir(snbt);

    if (a === null || a.limbler.length === 0) {
        return varsayilanBaz(snbt);
    }

    return a;
}

function bosPoz() {
    var o = {};

    for (var i = 0; i < PARAMETRELER.length; i++) {
        o[PARAMETRELER[i]] = 0;
    }

    o.tb = 1;

    return o;
}

function sayilar(a) {
    var s = [];

    for (var i = 0; i < a.length; i++) {
        s.push(
            (Math.round(a[i] * 4) / 4 + 0).toFixed(2) + "f"
        );
    }

    return s.join(",");
}

function uzuvDonusum(P) {
    return {
        anchor: {
            x: P.arx,
            y: P.ary,
            z: P.arz,
            sabit: false
        },
        body: {
            x: P.bx,
            y: P.by,
            z: P.bz,
            sabit: false
        },
        head: {
            x: P.hx,
            y: P.hy,
            z: P.hz,
            sabit: false
        },
        right_arm: {
            x: -P.rax,
            y: P.ray,
            z: P.raz,
            sabit: true
        },
        left_arm: {
            x: -P.lax,
            y: P.lay,
            z: -P.laz,
            sabit: true
        },
        right_leg: {
            x: -P.rlx,
            y: P.rly,
            z: P.rlz,
            sabit: true
        },
        left_leg: {
            x: -P.llx,
            y: P.lly,
            z: -P.llz,
            sabit: true
        }
    };
}

function nbtUret(baz, P) {
    var don = uzuvDonusum(P);
    var parcalar = [];

    for (var i = 0; i < baz.limbler.length; i++) {
        var L = baz.limbler[i];
        var dn = don[L.ad];

        var p = L.p !== null ? L.p.slice() : null;
        var r = L.r !== null ? L.r.slice() : null;
        var s = L.s !== null ? L.s.slice() : null;
        var ek = L.ek.slice();

        if (dn !== undefined) {
            var br = L.r !== null ? L.r : [0, 0, 0];

            r = [
                br[0] * P.tb + dn.x,
                br[1] * P.tb + dn.y,
                br[2] * P.tb + dn.z
            ];

            if (L.ad === "anchor" && p !== null) {
                p[1] += P.ay;
            }

            if (dn.sabit) {
                var varMi = false;

                for (var k = 0; k < ek.length; k++) {
                    if (ek[k].indexOf("F:") === 0) {
                        varMi = true;
                    }
                }

                if (!varMi) ek.push("F:1b");
            }
        }

        var govde = [];

        if (p !== null) govde.push("P:[" + sayilar(p) + "]");
        if (r !== null) govde.push("R:[" + sayilar(r) + "]");
        if (s !== null) govde.push("S:[" + sayilar(s) + "]");

        for (var e = 0; e < ek.length; e++) {
            govde.push(ek[e]);
        }

        parcalar.push(L.ad + ":{" + govde.join(",") + "}");
    }

    return baz.once +
        "CustomPose:{Size:" + baz.size +
        ",Poses:{" + parcalar.join(",") + "}}" +
        (baz.virgul ? "," : "") +
        baz.sonra;
}

function morphMetni(p) {
    var m = null;

    try {
        m = p.getMorph();
    } catch (e) {}

    if (!m) return null;

    var t = null;

    try {
        t = m.toNBT();
    } catch (e1) {}

    if (!t) {
        try {
            var C = Java.type("net.minecraft.nbt.NBTTagCompound");
            var tag = new C();
            m.toNBT(tag);
            t = tag;
        } catch (e2) {}
    }

    if (!t) return null;

    var s = String(t);

    return s.charAt(0) === "{" ? s : null;
}

function morphUygula(p, snbt) {
    if (!p || !snbt) return false;

    try {
        p.setMorph(mappet.createMorph(snbt));
        return true;
    } catch (e) {
        try {
            mappet.getLogger().error("Doom Release Morph: " + e);
        } catch (err) {}

        return false;
    }
}

function pozKarisim(a, b, k) {
    var o = {};

    for (var i = 0; i < PARAMETRELER.length; i++) {
        var n = PARAMETRELER[i];
        o[n] = a[n] + (b[n] - a[n]) * k;
    }

    o.tb = 1;

    return o;
}

// ======================================================
// ZEMİN BULMA
// ======================================================

function zeminBul(w, x, y, z) {
    var bx = Math.floor(x);
    var bz = Math.floor(z);
    var baslangic = Math.floor(y) - 1;

    for (var by = baslangic; by >= 1; by--) {
        var block = null;

        try {
            block = w.getBlock(bx, by, bz);
        } catch (e) {}

        if (!block) continue;

        var air = true;

        try {
            air = block.isAir();
        } catch (e2) {}

        if (air) continue;

        var collision = true;

        try {
            collision = block.hasCollision(w, bx, by, bz);
        } catch (e3) {}

        if (!collision) continue;

        var a = null;
        var b = null;

        try {
            a = w.getBlock(bx, by + 1, bz);
            b = w.getBlock(bx, by + 2, bz);
        } catch (e4) {}

        if (!a || !b) continue;

        var aAir = false;
        var bAir = false;

        try {
            aAir = a.isAir();
            bAir = b.isAir();
        } catch (e5) {}

        if (!aAir || !bAir) continue;

        return {
            x: bx + 0.5,
            y: by + 1.02,
            z: bz + 0.5
        };
    }

    return null;
}

// ======================================================
// BOĞAZ HALKASININ DAĞILMASI
// ======================================================

function bogazEfekti(w, p, tick) {
    var q = konum(p);

    var cx = q.x;
    var cy = q.y + 1.42;
    var cz = q.z;

    var radius = Math.max(0.03, 0.34 - tick * 0.045);

    for (var i = 0; i < 22; i++) {
        var a = i * Math.PI * 2 / 22 + tick * 0.14;

        var px = cx + Math.cos(a) * radius;
        var py = cy + Math.sin(a * 2) * 0.045;
        var pz = cz + Math.sin(a) * radius;

        toz(
            w, px, py, pz,
            i % 2 === 0 ? ACIK_YESIL : YESIL,
            1
        );
    }

    if (tick < 7 && tick % 2 === 0) {
        fx(
            w, "happyVillager",
            cx, cy, cz,
            2,
            0.16, 0.13, 0.16,
            0.025
        );
    }
}

// ======================================================
// YERE ÇARPIŞ EFEKTİ
// ======================================================

function yereCarpma(w, x, y, z, tick) {
    var r = 0.5 + tick * 0.35;

    for (var i = 0; i < 30; i++) {
        var a = i * Math.PI * 2 / 30;

        toz(
            w,
            x + Math.cos(a) * r,
            y + 0.07,
            z + Math.sin(a) * r,
            i % 3 === 0 ? ACIK_YESIL : YESIL,
            1
        );
    }

    if (tick < 3) {
        fx(
            w, "cloud",
            x, y, z,
            4,
            0.4, 0.08, 0.4,
            0.025
        );
    }
}

function yereCarpmaDongu(c, x, y, z, tick) {
    yereCarpma(c.getWorld(), x, y, z, tick);

    if (tick < 5) {
        c.scheduleScript(1, function (ctx) {
            yereCarpmaDongu(ctx, x, y, z, tick + 1);
        });
    }
}

// ======================================================
// HEDEFİN DÜŞME POZU
// ======================================================

function dusmePozu(t) {
    var P = bosPoz();

    var a = Math.sin(t * 0.75);
    var b = Math.cos(t * 0.95);
    var c = Math.sin(t * 1.2);

    P.rax = 112 + a * 48;
    P.lax = 112 - a * 48;

    P.ray = 25 + b * 24;
    P.lay = -25 - b * 24;

    P.raz = 25 + c * 28;
    P.laz = -25 - c * 28;

    P.bx = -15 + b * 7;
    P.by = a * 7;
    P.bz = c * 8;

    P.hx = -16 + a * 13;
    P.hy = b * 20;
    P.hz = c * 12;

    P.rlx = 38 * a;
    P.llx = -38 * a;

    P.rly = 18 * b;
    P.lly = -18 * b;

    P.rlz = 20 * c;
    P.llz = -20 * c;

    P.ay = -2 + Math.abs(a) * 1.5;

    P.arx = 8 * b;
    P.arz = 6 * c;

    return P;
}

// ======================================================
// OTURMA POZU
// ======================================================

function oturmaPozu(t) {
    var P = bosPoz();

    var breath = Math.sin(t * 0.22);
    var head = Math.sin(t * 0.16);

    // Gövde geriye eğilir.

    P.bx = -12 + breath * 1.5;
    P.by = breath * 1.5;
    P.bz = 2;

    P.ay = -3.2;

    // Kafa aşağı iner, yavaşça toparlanır.

    P.hx = 8 + head * 2;
    P.hy = -4 + head * 3;
    P.hz = 3;

    // Kollar gövdenin önüne gelir.

    P.rax = 52 + breath * 3;
    P.lax = 52 - breath * 3;

    P.ray = 8;
    P.lay = -8;

    P.raz = 14;
    P.laz = -14;

    // Bacaklar oturma pozisyonuna gelir.

    P.rlx = 82;
    P.llx = 82;

    P.rly = 4;
    P.lly = -4;

    P.rlz = 3;
    P.llz = -3;

    return P;
}

// ======================================================
// AYAĞA KALKMA POZU
// ======================================================

function ayagaKalkPoz(t) {
    var sit = oturmaPozu(0);
    var stand = bosPoz();

    var P = pozKarisim(sit, stand, yumusat(t));

    // Ayağa kalkarken ellerden destek alır.

    var support = Math.sin(t * Math.PI);

    P.rax = 52 - support * 20;
    P.lax = 52 - support * 20;

    P.bx = -12 * (1 - yumusat(t));
    P.ay = -3.2 * (1 - yumusat(t));

    P.rlx = 82 * (1 - yumusat(t));
    P.llx = 82 * (1 - yumusat(t));

    P.tb = 1;

    return P;
}

// ======================================================
// DOOM'UN KOLUNU İNDİRME POZU
// ======================================================

function doomKolIndir(t) {
    var P = bosPoz();

    var kalan = 1 - yumusat(t);

    P.rax = 170 * kalan;
    P.raz = 4 * kalan;
    P.ray = 0;

    P.bx = 12 * kalan;
    P.by = 14 * kalan;
    P.hx = 12 * kalan;

    P.lax = 28 * kalan;
    P.laz = 15 * kalan;

    return P;
}

// ======================================================
// SERBEST BIRAKMA ANİMASYONU
// ======================================================

function animasyon(c, d) {
    var w = c.getWorld();

    var sahip = oyuncuBul(c, w, d.sahip);
    var hedef = oyuncuBul(c, w, d.hedef);

    if (!hedef || !sahip) {
        if (hedef) morphUygula(hedef, d.hedefBase);
        if (sahip) morphUygula(sahip, d.sahipBase);

        durumTemizle(sahip, hedef, d);
        return;
    }

    var tick = d.tick;

    var fallEnd = CONFIG.dusmeTick;
    var sitStart = fallEnd;
    var sitEnd = sitStart + CONFIG.oturmaTick;
    var sitHoldEnd = sitEnd + CONFIG.oturmaBekleme;
    var standEnd = sitHoldEnd + CONFIG.ayagaKalkmaTick;

    // =============================================
    // 1. AŞAMA
    // HEDEF YERE DÜŞER
    // DOOM ELİNİ İNDİRİR
    // =============================================

    if (tick <= fallEnd) {
        var k = tick / fallEnd;

        // Hızlanarak yere düşüş.

        var fall = k * k;

        var y = lerp(
            d.baslangic.y,
            d.zemin.y,
            fall
        );

        if (tick < fallEnd) {
            y += Math.sin(k * Math.PI) * CONFIG.dusmeTitresimi;
        } else {
            y = d.zemin.y;
        }

        try {
            hedef.setMotion(0, 0, 0);
            hedef.setPosition(d.zemin.x, y, d.zemin.z);
        } catch (e) {}

        // Hedefin düşerken çırpınması.

        var P1 = dusmePozu(tick);

        morphUygula(
            hedef,
            nbtUret(d.hedefBaz, P1)
        );

        // Boğaz enerjisi çözülür.

        if (tick < 8) {
            bogazEfekti(w, hedef, tick);
        }

        // Doom'un eli aşağı iner.

        var ownerP = doomKolIndir(k);

        morphUygula(
            sahip,
            nbtUret(d.sahipBaz, ownerP)
        );

        // Zemine yaklaşınca yeşil enerji dağılır.

        if (tick >= fallEnd - 3 && tick % 2 === 0) {
            yereCarpma(
                w,
                d.zemin.x,
                d.zemin.y,
                d.zemin.z,
                1
            );
        }

        if (tick === fallEnd) {
            yereCarpmaDongu(
                c,
                d.zemin.x,
                d.zemin.y,
                d.zemin.z,
                0
            );

            snd(
                w,
                "entity.player.attack.knockback",
                d.zemin.x,
                d.zemin.y,
                d.zemin.z,
                1,
                0.65
            );
        }
    }

    // =============================================
    // 2. AŞAMA
    // HEDEF YERE OTURUR
    // =============================================

    else if (tick <= sitEnd) {
        var sitTick = tick - sitStart;
        var blend = sitTick / CONFIG.oturmaTick;

        try {
            hedef.setMotion(0, 0, 0);
            hedef.setPosition(
                d.zemin.x,
                d.zemin.y,
                d.zemin.z
            );
        } catch (e) {}

        var fallPose = dusmePozu(fallEnd);
        var sitting = oturmaPozu(sitTick);

        var P2 = pozKarisim(
            fallPose,
            sitting,
            yumusat(blend)
        );

        morphUygula(
            hedef,
            nbtUret(d.hedefBaz, P2)
        );

        morphUygula(
            sahip,
            d.sahipBase
        );

        if (sitTick % 4 === 0) {
            var q = konum(hedef);

            fx(
                w, "cloud",
                q.x, q.y + 0.1, q.z,
                2,
                0.15, 0.1, 0.15,
                0.01
            );
        }
    }

    // =============================================
    // 3. AŞAMA
    // HEDEF YERDE OTURUP NEFES TOPLAR
    // =============================================

    else if (tick <= sitHoldEnd) {
        var holdTick = tick - sitEnd;

        try {
            hedef.setMotion(0, 0, 0);
            hedef.setPosition(
                d.zemin.x,
                d.zemin.y,
                d.zemin.z
            );
        } catch (e) {}

        var P3 = oturmaPozu(holdTick);

        morphUygula(
            hedef,
            nbtUret(d.hedefBaz, P3)
        );

        morphUygula(
            sahip,
            d.sahipBase
        );

        // Nefes alıp verme efekti.

        if (holdTick % 5 === 0) {
            var q2 = konum(hedef);

            fx(
                w, "cloud",
                q2.x, q2.y + 1.25, q2.z,
                1,
                0.08, 0.05, 0.08,
                0.01
            );
        }
    }

    // =============================================
    // 4. AŞAMA
    // HEDEF YAVAŞÇA AYAĞA KALKAR
    // =============================================

    else if (tick <= standEnd) {
        var standTick = tick - sitHoldEnd;
        var standProgress = standTick / CONFIG.ayagaKalkmaTick;

        try {
            hedef.setMotion(0, 0, 0);
            hedef.setPosition(
                d.zemin.x,
                d.zemin.y,
                d.zemin.z
            );
        } catch (e) {}

        var P4 = ayagaKalkPoz(standProgress);

        morphUygula(
            hedef,
            nbtUret(d.hedefBaz, P4)
        );

        morphUygula(
            sahip,
            d.sahipBase
        );

        if (standTick === 5 || standTick === 12) {
            var q3 = konum(hedef);

            snd(
                w,
                "block.stone.step",
                q3.x, q3.y, q3.z,
                0.45, 0.8
            );
        }
    }

    // =============================================
    // 5. AŞAMA
    // HER İKİ OYUNCU ORİJİNAL MORPH'A DÖNER
    // =============================================

    else {
        try {
            hedef.setMotion(0, 0, 0);
            hedef.setPosition(
                d.zemin.x,
                d.zemin.y,
                d.zemin.z
            );
        } catch (e) {}

        morphUygula(hedef, d.hedefBase);
        morphUygula(sahip, d.sahipBase);

        durumTemizle(sahip, hedef, d);

        mesaj(sahip, "Oyuncu serbest birakildi.");
        mesaj(hedef, "Bogma etkisi sona erdi.");

        return;
    }

    d.tick++;

    c.scheduleScript(1, function (ctx) {
        animasyon(ctx, d);
    });
}

// ======================================================
// STATE TEMİZLİĞİ
// ======================================================

function durumTemizle(sahip, hedef, d) {
    try {
        if (sahip) {
            var ps = sahip.getStates();

            ps.setString(ST_AKTIF, "0");
            ps.setString(ST_HEDEF, "");
            ps.setString(ST_TOKEN, "");
            ps.setString(ST_BASE, "");
        }
    } catch (e) {}

    try {
        if (hedef) {
            var ts = hedef.getStates();

            ts.setString(ST_AKTIF, "0");
            ts.setString(ST_SAHIP, "");
            ts.setString(ST_TOKEN, "");
            ts.setString(ST_BASE, "");
            ts.setString(ST_RELEASE, "0");
        }
    } catch (e2) {}

    if (d && d.sahip) {
        delete AKTIF_KISILER[d.sahip];
    }
}

// ======================================================
// MAIN
// ======================================================

function main(c) {
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    if (!isSahip(p)) {
        mesaj(p, "Bu gucu kullanma yetkin yok.");
        return;
    }

    var target = hedefBul(c.getWorld(), p);

    if (!target) {
        mesaj(p, "Serbest birakmak icin tuttugun oyuncuya bakmalisin.");
        return;
    }

    var sahipAdi = String(p.getName());
    var hedefAdi = String(target.getName());

    var ps = p.getStates();
    var ts = target.getStates();

    // Hedefin gerçekten boğma sisteminde olup olmadığını kontrol et.

    if (String(ts.getString(ST_AKTIF)) !== "1") {
        mesaj(p, "Bu oyuncuyu tutmuyorsun.");
        return;
    }

    // Hedefi tutan kişi bu scripti çalıştıran kişi mi?

    if (String(ts.getString(ST_SAHIP)) !== sahipAdi) {
        mesaj(p, "Bu oyuncuyu sen tutmuyorsun.");
        return;
    }

    var token = String(ts.getString(ST_TOKEN));

    if (!token || token === "" ||
        token !== String(ps.getString(ST_TOKEN))) {
        mesaj(p, "Bogma oturumu dogrulanamadi.");
        return;
    }

    if (String(ts.getString(ST_RELEASE)) === "1") {
        mesaj(p, "Oyuncu zaten serbest birakiliyor.");
        return;
    }

    // Önceki boğma scriptinin kaydettiği orijinal morphlar.

    var sahipBase = String(ps.getString(ST_BASE));
    var hedefBase = String(ts.getString(ST_BASE));

    if (!sahipBase || sahipBase === "" ||
        !hedefBase || hedefBase === "") {
        mesaj(p, "Orijinal morph kaydi bulunamadi.");
        return;
    }

    // Hedefin mevcut pozisyonundan aşağıya doğru zemin ara.

    var start = konum(target);

    var ground = zeminBul(
        c.getWorld(),
        start.x,
        start.y,
        start.z
    );

    if (!ground) {
        mesaj(p, "Oyuncunun inebilecegi guvenli zemin bulunamadi.");
        return;
    }

    // Morph bazlarını kaydet.

    var sahipBaz = tabanHazirla(sahipBase);
    var hedefBaz = tabanHazirla(hedefBase);

    var d = {
        tick: 0,

        sahip: sahipAdi,
        hedef: hedefAdi,

        token: token,

        sahipBase: sahipBase,
        hedefBase: hedefBase,

        sahipBaz: sahipBaz,
        hedefBaz: hedefBaz,

        baslangic: start,
        zemin: ground
    };

    // Eski boğma döngüsüne durma işareti ver.
    // Eski scriptin ST_RELEASE kontrolü bunu okuyacak.

    ts.setString(ST_RELEASE, "1");

    AKTIF_KISILER[sahipAdi] = token;

    var q = konum(p);

    snd(
        c.getWorld(),
        "block.beacon.deactivate",
        q.x, q.y, q.z,
        1.0, 0.8
    );

    mesaj(p, hedefAdi + " serbest birakiliyor.");

    c.scheduleScript(1, function (ctx) {
        animasyon(ctx, d);
    });
}