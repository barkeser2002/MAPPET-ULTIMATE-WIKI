// ======================================================
// GOD EMPEROR DOOM
// COSMIC CHOKEHOLD
// Mappet 0.9 | Minecraft 1.12.2
// Giriş: main
// ======================================================

var CONFIG = {
    sahip: "OyuncuAdi",

    menzil: 45,

    havayaKaldirma: 2.8,
    hasarSaniyede: 1,
    hasarAraligi: 20,

    kolUzatmaTick: 22,
    aniKaldirmaTick: 3,

    kolAcisi: 82,
    kolYukselmeAcisi: 145,

    struggleHizi: 0.38,
    bobGucu: 0.07,

    efekt: true,
    ses: true
};

var AKTIF_KISILER = {};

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

var ST_AKTIF = "doom_choke_active";
var ST_HEDEF = "doom_choke_target";
var ST_SAHIP = "doom_choke_owner";
var ST_TOKEN = "doom_choke_token";
var ST_BASE = "doom_choke_original";
var ST_RELEASE = "doom_choke_release";

// ======================================================
// GENEL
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

function rnd(a, b) {
    return a + Math.random() * (b - a);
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

function bakis(p) {
    var l = p.getLook();

    return {
        x: Number(l.x),
        y: Number(l.y),
        z: Number(l.z)
    };
}

function normalize(x, y, z) {
    var d = Math.sqrt(x*x + y*y + z*z);

    if (d < 0.0001) {
        return {x: 0, y: 0, z: 0};
    }

    return {
        x: x / d,
        y: y / d,
        z: z / d
    };
}

function mesafe(a, b) {
    var x = a.x - b.x;
    var y = a.y - b.y;
    var z = a.z - b.z;

    return Math.sqrt(x*x + y*y + z*z);
}

function mesaj(p, s) {
    try {
        p.send("\u00a78[\u00a72DOOM\u00a78] \u00a7f" + s);
    } catch (e) {}
}

// ======================================================
// PARTICLE
// ======================================================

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

        if (!pt || !w) return;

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

function snd(w, id, x, y, z, volume, pitch) {
    if (!CONFIG.ses) return;

    try {
        w.playSound(
            "minecraft:" + id,
            x, y, z,
            volume, pitch
        );
    } catch (e) {}
}

// ======================================================
// OYUNCU BULMA
// ======================================================

function oyuncuBul(c, w, ad) {
    try {
        var pl = c.getServer().getPlayer(String(ad));

        if (pl) return pl;
    } catch (e) {}

    try {
        var list = w.getPlayers();

        for (var i = 0; i < list.size(); i++) {
            var p = list.get(i);

            if (p && String(p.getName()) === String(ad)) {
                return p;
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
    var look = bakis(p);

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

        var t = vx * look.x + vy * look.y + vz * look.z;

        if (t < 0.4 || t > CONFIG.menzil) continue;

        var px = vx - look.x * t;
        var py = vy - look.y * t;
        var pz = vz - look.z * t;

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

    if (bas < g.length) out.push(g.substring(bas));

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

function pozKarisim(a, b, k) {
    var o = {};

    for (var i = 0; i < PARAMETRELER.length; i++) {
        var n = PARAMETRELER[i];
        o[n] = a[n] + (b[n] - a[n]) * k;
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

// ÖNEMLİ:
// Bu scriptte P.lax sağ kolu kontrol eder.
// P.rax sol kolu kontrol eder.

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
            x: -P.lax,
            y: P.lay,
            z: -P.laz,
            sabit: true
        },
        left_arm: {
            x: -P.rax,
            y: P.ray,
            z: P.raz,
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
            mappet.getLogger().error("Doom Choke Morph: " + e);
        } catch (err) {}

        return false;
    }
}

// ======================================================
// DOOM ANİMASYONU
// SAĞ KOL
// ======================================================

function casterUzat(t) {
    var P = bosPoz();
    var k = yumusat(t);

    P.lax = CONFIG.kolAcisi * k;
    P.lay = -7 * k;
    P.laz = 30 * k;

    P.rax = 9 * k;
    P.ray = 2 * k;
    P.raz = -8 * k;

    P.bx = -5 * k;
    P.by = 3 * k;
    P.hx = -5 * k;
    P.hy = 2 * k;

    P.llx = 3 * k;
    P.rlx = -3 * k;

    return P;
}

function casterTut(t) {
    var P = bosPoz();

    var a = Math.sin(t * 0.20);
    var b = Math.cos(t * 0.16);

    P.lax = CONFIG.kolAcisi + a * 2;
    P.lay = -7 + b * 2;
    P.laz = 30 + a * 2;

    P.rax = 9 + b;
    P.ray = 2;
    P.raz = -8;

    P.bx = -5 + b;
    P.by = 3 + a;
    P.hx = -5 + b;
    P.hy = 2 + a;

    P.llx = 3;
    P.rlx = -3;

    return P;
}

function casterAniKaldir(t) {
    var P = bosPoz();
    var k = yumusat(t);

    P.lax = lerp(CONFIG.kolAcisi, CONFIG.kolYukselmeAcisi, k);
    P.lay = lerp(-7, 0, k);
    P.laz = lerp(30, 8, k);

    P.rax = lerp(9, 15, k);
    P.ray = 2;
    P.raz = -8;

    P.bx = lerp(-5, 10, k);
    P.by = lerp(3, 11, k);
    P.hx = lerp(-5, 9, k);
    P.hy = lerp(2, -3, k);

    P.rax += Math.sin(t * 0.4) * 1.5;

    return P;
}

function casterHavadaTut(t) {
    var P = bosPoz();

    var a = Math.sin(t * 0.2);

    P.lax = CONFIG.kolYukselmeAcisi + a * 1.5;
    P.lay = a * 1.5;
    P.laz = 8 + Math.cos(t * 0.2) * 1.5;

    P.rax = 15 + a;
    P.ray = 2;
    P.raz = -8;

    P.bx = 10 + a;
    P.by = 11 + Math.cos(t * 0.2);
    P.hx = 9 + a;

    return P;
}

// ======================================================
// HEDEF ANİMASYONLARI
// DAHA AZ ABARTILI ÇIRPINMA
// ======================================================

function hedefBogazPoz(t, gecis) {
    var P = bosPoz();

    var k = yumusat(gecis);
    var a = Math.sin(t * CONFIG.struggleHizi);
    var b = Math.cos(t * CONFIG.struggleHizi * 1.25);

    P.rax = 64 * k + a * 7;
    P.lax = 64 * k - a * 7;

    P.ray = 11 * k + b * 4;
    P.lay = -11 * k - b * 4;

    P.raz = 16 * k + a * 4;
    P.laz = 16 * k - a * 4;

    P.bx = -7 * k + b * 2;
    P.by = a * 1.8;
    P.bz = b * 1.5;

    P.hx = -8 * k + a * 4;
    P.hy = b * 7;
    P.hz = a * 4;

    P.rlx = 15 * k + a * 12;
    P.llx = 15 * k - a * 12;

    P.rly = b * 4;
    P.lly = -b * 4;

    P.rlz = 5 * k + a * 4;
    P.llz = -5 * k - a * 4;

    P.ay = -0.8 * k;

    return P;
}

function hedefHavadaPoz(t) {
    var P = bosPoz();

    var a = Math.sin(t * 0.39);
    var b = Math.cos(t * 0.52);
    var c = Math.sin(t * 0.68);

    P.rax = 70 + a * 17;
    P.lax = 70 - a * 17;

    P.ray = 13 + b * 9;
    P.lay = -13 - b * 9;

    P.raz = 18 + c * 10;
    P.laz = 18 - c * 10;

    P.bx = -8 + b * 3;
    P.by = a * 2.5;
    P.bz = c * 3;

    P.hx = -9 + a * 6;
    P.hy = b * 8;
    P.hz = c * 6;

    P.rlx = 17 * a;
    P.llx = -17 * a;

    P.rly = 7 * b;
    P.lly = -7 * b;

    P.rlz = 8 * c;
    P.llz = -8 * c;

    P.ay = -1.2 + Math.abs(a) * 0.6;

    return P;
}

// ======================================================
// EL VE BOĞAZ KONUMU
// ======================================================

function elKonumu(p, kalkik) {
    var q = konum(p);
    var l = bakis(p);

    var h = Math.sqrt(l.x*l.x + l.z*l.z);

    if (h < 0.001) h = 1;

    var sagX = l.z / h;
    var sagZ = -l.x / h;

    return {
        x: q.x + sagX * 0.42 + l.x * 0.2,
        y: q.y + (kalkik ? 2.30 : 1.78),
        z: q.z + sagZ * 0.42 + l.z * 0.2
    };
}

function omuzKonumu(p) {
    var q = konum(p);
    var l = bakis(p);

    var h = Math.sqrt(l.x*l.x + l.z*l.z);
    if (h < 0.001) h = 1;

    return {
        x: q.x + l.z / h * 0.27,
        y: q.y + 1.43,
        z: q.z - l.x / h * 0.27
    };
}

function bogazKonumu(p) {
    var q = konum(p);

    return {
        x: q.x,
        y: q.y + 1.42,
        z: q.z
    };
}

// ======================================================
// SAĞ KOL ENERJİSİ
// ======================================================

function kolEnerjisi(w, p, tick, kalkik) {
    var shoulder = omuzKonumu(p);
    var hand = elKonumu(p, kalkik);

    for (var i = 0; i < 8; i++) {
        var k = i / 8;

        var x = lerp(shoulder.x, hand.x, k);
        var y = lerp(shoulder.y, hand.y, k);
        var z = lerp(shoulder.z, hand.z, k);

        var wave = Math.sin(tick * 0.35 + i * 0.7) * 0.04;

        toz(
            w,
            x + wave,
            y,
            z - wave,
            i % 2 === 0 ? YESIL : ACIK_YESIL,
            1
        );
    }

    toz(w, hand.x, hand.y, hand.z, ACIK_YESIL, 3);

    return hand;
}

// ======================================================
// BOĞAZ HALKASI
// ======================================================

function bogazHalkasi(w, p, tick) {
    var q = bogazKonumu(p);
    var radius = 0.32 + Math.sin(tick * 0.12) * 0.02;

    for (var i = 0; i < 26; i++) {
        var a = i * Math.PI * 2 / 26;

        toz(
            w,
            q.x + Math.cos(a) * radius,
            q.y + Math.sin(a * 2) * 0.04,
            q.z + Math.sin(a) * radius,
            i % 3 === 0 ? ACIK_YESIL : YESIL,
            1
        );
    }

    for (var j = 0; j < 18; j++) {
        var b = j * Math.PI * 2 / 18 - tick * 0.07;

        toz(
            w,
            q.x + Math.cos(b) * 0.40,
            q.y + 0.03 + Math.sin(b) * 0.035,
            q.z + Math.sin(b) * 0.40,
            KOYU_YESIL,
            1
        );
    }
}

// ======================================================
// ENERJİ TOPLAMA
// ======================================================

function enerjiHalka(w, x, y, z, radius, tick, axis, renk) {
    for (var i = 0; i < 16; i++) {
        var a = i * Math.PI * 2 / 16 + tick * 0.2;

        var px = x;
        var py = y;
        var pz = z;

        if (axis === 0) {
            px += Math.cos(a) * radius;
            py += Math.sin(a) * radius;
        } else if (axis === 1) {
            px += Math.cos(a) * radius;
            pz += Math.sin(a) * radius;
        } else {
            py += Math.cos(a) * radius;
            pz += Math.sin(a) * radius;
        }

        toz(w, px, py, pz, renk, 1);
    }
}

function enerjiKure(w, x, y, z, radius, tick) {
    for (var i = 0; i < 22; i++) {
        var yy = 1 - 2 * (i + 0.5) / 22;
        var rr = Math.sqrt(1 - yy * yy);
        var a = i * 2.399963 + tick * 0.18;

        toz(
            w,
            x + Math.cos(a) * rr * radius,
            y + yy * radius,
            z + Math.sin(a) * rr * radius,
            i % 3 === 0 ? ACIK_YESIL : YESIL,
            1
        );
    }

    toz(w, x, y, z, ACIK_YESIL, 3);
}

function enerjiToplama(w, p, tick) {
    var hand = elKonumu(p, false);
    var progress = Math.min(1, tick / 30);

    var radius = 0.12 + progress * 0.26;

    enerjiHalka(w, hand.x, hand.y, hand.z, radius, tick, 0, ACIK_YESIL);
    enerjiHalka(w, hand.x, hand.y, hand.z, radius, tick, 1, YESIL);
    enerjiHalka(w, hand.x, hand.y, hand.z, radius, tick, 2, KOYU_YESIL);

    enerjiKure(
        w,
        hand.x,
        hand.y,
        hand.z,
        0.08 + progress * 0.25,
        tick
    );

    for (var i = 0; i < 9; i++) {
        var a = tick * 0.25 + i * 0.7;
        var r = 0.8 - progress * 0.35;

        toz(
            w,
            hand.x + Math.cos(a) * r,
            hand.y + Math.sin(a * 1.7) * 0.4,
            hand.z + Math.sin(a) * r,
            i % 2 === 0 ? ACIK_YESIL : KOYU_YESIL,
            1
        );
    }

    return hand;
}

// ======================================================
// HEDEFİ HAVADA TUT
// ======================================================

function hedefiYukariAl(target, d, tick) {
    var q = d.targetStart;

    var bob = Math.sin(tick * 0.20) * CONFIG.bobGucu;
    var sway = Math.sin(tick * 0.13) * 0.025;

    try {
        target.setMotion(0, 0, 0);

        target.setPosition(
            q.x + sway,
            q.y + CONFIG.havayaKaldirma + bob,
            q.z
        );

        target.setFallDistance(0);
    } catch (e) {}
}

// ======================================================
// ANA BOĞMA DÖNGÜSÜ
// ======================================================

function doomChokeLoop(c, d) {
    var w = c.getWorld();

    var p = oyuncuBul(c, w, d.sahip);
    var target = oyuncuBul(c, w, d.hedef);

    if (!p || !target) {
        if (p) morphUygula(p, d.sahipBase);

        if (target) morphUygula(target, d.hedefBase);

        durumTemizle(p, target, d);
        return;
    }

    if (AKTIF_KISILER[d.sahip] !== d.token) return;

    var ts = target.getStates();

    // Serbest bırakma scripti devreye girdiyse dur.

    if (String(ts.getString(ST_RELEASE)) === "1") {
        delete AKTIF_KISILER[d.sahip];
        return;
    }

    if (String(ts.getString(ST_TOKEN)) !== d.token) {
        delete AKTIF_KISILER[d.sahip];
        return;
    }

    var t = d.tick;

    var uzatmaBitis = CONFIG.kolUzatmaTick;
    var kaldirmaBaslangic = uzatmaBitis;
    var kaldirmaBitis = kaldirmaBaslangic + CONFIG.aniKaldirmaTick;

    // ==================================================
    // 1. AŞAMA
    // SAĞ KOL HEDEFE UZANIR
    // ==================================================

    if (t <= uzatmaBitis) {
        var P1 = casterUzat(t / uzatmaBitis);

        morphUygula(
            p,
            nbtUret(d.sahipBaz, P1)
        );

        var hand1 = kolEnerjisi(w, p, t, false);

        if (t % 2 === 0) {
            toz(
                w,
                hand1.x,
                hand1.y,
                hand1.z,
                ACIK_YESIL,
                3
            );
        }

        // Hedef ellerini boğazına götürür.

        var targetP1 = hedefBogazPoz(
            t,
            t / 12
        );

        morphUygula(
            target,
            nbtUret(d.hedefBaz, targetP1)
        );

        bogazHalkasi(w, target, t);

        if (t === 1) {
            var q = konum(p);

            snd(
                w,
                "block.beacon.activate",
                q.x, q.y, q.z,
                0.8, 0.75
            );
        }
    }

    // ==================================================
    // 2. AŞAMA
    // DOOM ELİNİ BİR ANDA KALDIRIR
    // HEDEF HAVAYA ÇIKAR
    // ==================================================

    else if (t < kaldirmaBitis) {
        var liftTick = t - kaldirmaBaslangic;

        var P2 = casterAniKaldir(
            liftTick / CONFIG.aniKaldirmaTick
        );

        morphUygula(
            p,
            nbtUret(d.sahipBaz, P2)
        );

        var progress = yumusat(
            liftTick / CONFIG.aniKaldirmaTick
        );

        try {
            target.setPosition(
                d.targetStart.x,
                d.targetStart.y + CONFIG.havayaKaldirma * progress,
                d.targetStart.z
            );

            target.setMotion(0, 0, 0);
            target.setFallDistance(0);
        } catch (e) {}

        morphUygula(
            target,
            nbtUret(d.hedefBaz, hedefHavadaPoz(liftTick))
        );

        var hand2 = kolEnerjisi(w, p, t, true);

        enerjiToplama(w, p, t);
        bogazHalkasi(w, target, t);

        if (liftTick === 1) {
            snd(
                w,
                "entity.endermen.teleport",
                d.targetStart.x,
                d.targetStart.y,
                d.targetStart.z,
                1.1, 0.55
            );
        }
    }

    // ==================================================
    // 3. AŞAMA
    // HEDEF HAVADA ÇIRPINIR
    // DOOM SAĞ ELİNİ HAVADA TUTAR
    // ==================================================

    else {
        var holdTick = t - kaldirmaBitis;

        var P3 = casterHavadaTut(holdTick);

        morphUygula(
            p,
            nbtUret(d.sahipBaz, P3)
        );

        kolEnerjisi(w, p, holdTick, true);

        hedefiYukariAl(
            target,
            d,
            holdTick
        );

        var P4 = hedefHavadaPoz(holdTick);

        morphUygula(
            target,
            nbtUret(d.hedefBaz, P4)
        );

        bogazHalkasi(w, target, holdTick);

        // Boğaz çevresinde hafif enerji hareketi.

        if (holdTick % 4 === 0) {
            var q2 = bogazKonumu(target);

            toz(
                w,
                q2.x + rnd(-0.15, 0.15),
                q2.y + rnd(-0.1, 0.1),
                q2.z + rnd(-0.15, 0.15),
                ACIK_YESIL,
                2
            );
        }

        // İlk hasar 1 saniye sonra gelir.

        if (holdTick > 0 &&
            holdTick % CONFIG.hasarAraligi === 0) {

            try {
                target.damage(CONFIG.hasarSaniyede);
            } catch (damageError) {}

            var q3 = konum(target);

            fx(
                w,
                "damageIndicator",
                q3.x, q3.y + 1.1, q3.z,
                2,
                0.2, 0.2, 0.2,
                0.02
            );
        }
    }

    d.tick++;

    c.scheduleScript(1, function (ctx) {
        doomChokeLoop(ctx, d);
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
        mesaj(p, "Bir oyuncuya bakmalisin.");
        return;
    }

    var sahipAdi = String(p.getName());
    var hedefAdi = String(target.getName());

    var ps = p.getStates();
    var ts = target.getStates();

    if (String(ps.getString(ST_AKTIF)) === "1") {
        mesaj(p, "Zaten bir oyuncuyu tutuyorsun.");
        return;
    }

    if (String(ts.getString(ST_AKTIF)) === "1") {
        mesaj(p, "Bu oyuncu zaten tutuluyor.");
        return;
    }

    var sahipBase = morphMetni(p);
    var hedefBase = morphMetni(target);

    if (!sahipBase || !hedefBase) {
        mesaj(p, "Oyuncu morph bilgisi okunamadi.");
        return;
    }

    var token = String(new Date().getTime()) +
        "_" + String(Math.floor(Math.random() * 999999));

    var targetStart = konum(target);

    var d = {
        tick: 0,

        token: token,

        sahip: sahipAdi,
        hedef: hedefAdi,

        sahipBase: sahipBase,
        hedefBase: hedefBase,

        sahipBaz: tabanHazirla(sahipBase),
        hedefBaz: tabanHazirla(hedefBase),

        targetStart: targetStart
    };

    AKTIF_KISILER[sahipAdi] = token;

    // Serbest bırakma scripti için kayıtlar.

    ps.setString(ST_AKTIF, "1");
    ps.setString(ST_HEDEF, hedefAdi);
    ps.setString(ST_TOKEN, token);
    ps.setString(ST_BASE, sahipBase);

    ts.setString(ST_AKTIF, "1");
    ts.setString(ST_SAHIP, sahipAdi);
    ts.setString(ST_TOKEN, token);
    ts.setString(ST_BASE, hedefBase);
    ts.setString(ST_RELEASE, "0");

    mesaj(p, hedefAdi + " hedef alindi.");
    mesaj(target, "Boynunda kozmik enerji hissediyorsun.");

    var q = konum(p);

    snd(
        c.getWorld(),
        "block.beacon.activate",
        q.x, q.y, q.z,
        1.0, 0.8
    );

    c.scheduleScript(1, function (ctx) {
        doomChokeLoop(ctx, d);
    });
}