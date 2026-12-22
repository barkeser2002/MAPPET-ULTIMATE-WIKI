// ======================================================
// DOCTOR DOOM | GREEN COSMIC BLAST
// Mappet 0.9 | Minecraft 1.12.2
// ======================================================

var CONFIG = {
    sahip: "OyuncuAdi",
    menzil: 45,
    hasar: 600,

    kalkisTick: 10,
    sarjTick: 15,
    firlatmaTick: 6,
    toparlanmaTick: 16,

    topHizi: 0.85,
    topOmru: 80,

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

// ======================================================
// YARDIMCILAR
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
    var q = p.getLook();

    return {
        x: Number(q.x),
        y: Number(q.y),
        z: Number(q.z)
    };
}

function normalize(x, y, z) {
    var d = Math.sqrt(x*x + y*y + z*z);

    if (d < 0.0001) {
        return { x: 0, y: 0, z: 0 };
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

// ======================================================
// PARTICLE SİSTEMİ
// Senin Aura particle scriptindeki reddust RGB yöntemi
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

function toz(w, x, y, z, col, n) {
    if (!CONFIG.efekt) return;

    try {
        var pt = mappet.getParticleType("reddust");

        if (!pt || !w) return;

        for (var i = 0; i < n; i++) {
            w.spawnParticles(
                pt, true,
                x, y, z,
                0,
                Math.max(col[0], 0.001),
                col[1],
                col[2],
                1.0
            );
        }
    } catch (e) {}
}

// ======================================================
// OYUNCU BULMA
// Senin dans scriptindeki yöntem
// ======================================================

function oyuncuBul(c, w, ad) {
    try {
        var sp = c.getServer().getPlayer(String(ad));

        if (sp) return sp;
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
// CUSTOMPOSE
// Orange Justice scriptindeki çalışan yöntem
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
    try {
        p.setMorph(mappet.createMorph(snbt));
        return true;
    } catch (e) {
        try {
            mappet.getLogger().error("Doom Morph: " + e);
        } catch (err) {}

        return false;
    }
}

// ======================================================
// ANİMASYON POZLARI
// ======================================================

// Sağ kol yukarı kaldırılır.
// Senin uzuv dönüşümünde P.raz sağ kolun Z eksenidir.

function pozKolKaldir(t) {
    var P = bosPoz();
    var k = yumusat(t);

    P.raz = 155 * k;
    P.rax = 35 * k;
    P.ray = -8 * k;

    P.bx = -5 * k;
    P.by = -4 * k;
    P.hx = -8 * k;
    P.hy = 3 * k;

    P.lax = 8 * k;
    P.laz = -14 * k;

    P.rlx = -5 * k;
    P.llx = 5 * k;

    return P;
}

// El yukarıda kalır. Enerji toplanırken
// omuz, gövde ve baş hafifçe hareket eder.

function pozSarj(t) {
    var P = bosPoz();

    var dalga1 = Math.sin(t * 0.32);
    var dalga2 = Math.cos(t * 0.21);

    P.raz = 155 + dalga1 * 2.5;
    P.rax = 35 + dalga2 * 3;
    P.ray = -8 + dalga1 * 4;

    P.bx = -5 + dalga2 * 1.8;
    P.by = -4 + dalga1 * 1.5;
    P.hx = -8 + dalga2 * 2;
    P.hy = 3 + dalga1 * 2;

    P.lax = 8 + dalga1 * 3;
    P.laz = -14 + dalga2 * 3;

    P.rlx = -5 + dalga2 * 2;
    P.llx = 5 - dalga2 * 2;

    return P;
}

// Kol, enerji topunu hedefe doğru savurur.

function pozFirlat(t) {
    var P = bosPoz();
    var k = yumusat(t);

    P.raz = lerp(155, 48, k);
    P.rax = lerp(35, 105, k);
    P.ray = lerp(-8, 2, k);

    P.bx = lerp(-5, 23, k);
    P.by = lerp(-4, 15, k);
    P.bz = -4 * k;

    P.hx = lerp(-8, 17, k);
    P.hy = lerp(3, -5, k);

    P.lax = lerp(8, 38, k);
    P.lay = -8 * k;
    P.laz = lerp(-14, 20, k);

    P.rlx = lerp(-5, 25, k);
    P.llx = lerp(5, -16, k);

    return P;
}

// Kol eski pozisyonuna döner.

function pozToparla(t) {
    var P = bosPoz();
    var k = 1 - yumusat(t);

    P.raz = 48 * k;
    P.rax = 105 * k;
    P.ray = 2 * k;

    P.bx = 23 * k;
    P.by = 15 * k;
    P.bz = -4 * k;

    P.hx = 17 * k;
    P.hy = -5 * k;

    P.lax = 38 * k;
    P.lay = -8 * k;
    P.laz = 20 * k;

    P.rlx = 25 * k;
    P.llx = -16 * k;

    return P;
}

// ======================================================
// ELİN KONUMU
// ======================================================

function elKonumu(p) {
    var q = konum(p);
    var l = bakis(p);

    var h = Math.sqrt(l.x*l.x + l.z*l.z);

    if (h < 0.001) h = 1;

    var sagX = -l.z / h;
    var sagZ = l.x / h;

    return {
        x: q.x + sagX * 0.42 + l.x * 0.16,
        y: q.y + 2.15 + l.y * 0.15,
        z: q.z + sagZ * 0.42 + l.z * 0.16
    };
}

// ======================================================
// ELDE ENERJİ BİRİKİMİ
// ======================================================

function enerjiHalka(w, x, y, z, radius, tick, axis, renk) {
    var adet = 16;

    for (var i = 0; i < adet; i++) {
        var a = i * Math.PI * 2 / adet + tick * 0.24;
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
    var adet = 24;

    for (var i = 0; i < adet; i++) {
        var yy = 1 - 2 * (i + 0.5) / adet;
        var rr = Math.sqrt(1 - yy * yy);
        var angle = i * 2.399963 + tick * 0.18;

        var px = x + Math.cos(angle) * rr * radius;
        var py = y + yy * radius;
        var pz = z + Math.sin(angle) * rr * radius;

        toz(
            w, px, py, pz,
            i % 4 === 0 ? ACIK_YESIL : YESIL,
            1
        );
    }

    toz(w, x, y, z, ACIK_YESIL, 3);

    if (tick % 2 === 0) {
        fx(w, "endRod", x, y, z, 2, 0.05, 0.05, 0.05, 0.01);
    }
}

function enerjiToplamaEfekti(w, p, tick) {
    var hand = elKonumu(p);

    var progress = tick / CONFIG.sarjTick;
    var radius = 0.12 + progress * 0.29;
    var ballRadius = 0.08 + progress * 0.29;

    // Üç eksende dönen enerji halkaları

    enerjiHalka(w, hand.x, hand.y, hand.z, radius, tick, 0, ACIK_YESIL);
    enerjiHalka(w, hand.x, hand.y, hand.z, radius, tick, 1, YESIL);
    enerjiHalka(w, hand.x, hand.y, hand.z, radius, tick, 2, KOYU_YESIL);

    // Ortadaki küre

    enerjiKure(
        w,
        hand.x,
        hand.y,
        hand.z,
        ballRadius,
        tick
    );

    // Enerjiyi elin çevresine çeken spiral

    for (var i = 0; i < 10; i++) {
        var a = tick * 0.28 + i * 0.628;
        var r = 0.85 - progress * 0.45;

        var sx = hand.x + Math.cos(a) * r;
        var sy = hand.y + Math.sin(a * 1.8) * 0.5;
        var sz = hand.z + Math.sin(a) * r;

        toz(
            w, sx, sy, sz,
            i % 2 === 0 ? ACIK_YESIL : KOYU_YESIL,
            1
        );
    }

    // Elden küreye doğru enerji akışı

    var origin = konum(p);

    for (var j = 0; j < 5; j++) {
        var k = j / 5;

        toz(
            w,
            lerp(origin.x, hand.x, k),
            lerp(origin.y + 1.45, hand.y, k),
            lerp(origin.z, hand.z, k),
            KOYU_YESIL,
            1
        );
    }
}

// ======================================================
// ÇARPIŞMA EFEKTİ
// ======================================================

function carpmaEfekti(w, x, y, z, tick) {
    var radius = 0.5 + tick * 0.28;

    for (var i = 0; i < 32; i++) {
        var a = i * Math.PI * 2 / 32;

        toz(
            w,
            x + Math.cos(a) * radius,
            y + Math.sin(a) * radius,
            z,
            ACIK_YESIL,
            1
        );

        toz(
            w,
            x,
            y + Math.cos(a) * radius,
            z + Math.sin(a) * radius,
            YESIL,
            1
        );
    }

    enerjiKure(
        w, x, y, z,
        Math.max(0.1, 0.65 - tick * 0.1),
        tick
    );

    fx(w, "happyVillager", x, y, z, 3, 0.3, 0.3, 0.3, 0.03);
}

function carpmaBaslat(c, x, y, z, tick) {
    var w = c.getWorld();

    carpmaEfekti(w, x, y, z, tick);

    if (tick < 5) {
        c.scheduleScript(1, function (ctx) {
            carpmaBaslat(ctx, x, y, z, tick + 1);
        });
    }
}

// ======================================================
// ENERJİ TOPU
// ======================================================

function blokTemasi(w, x, y, z) {
    try {
        var b = w.getBlock(
            Math.floor(x),
            Math.floor(y),
            Math.floor(z)
        );

        if (!b) return false;

        return !b.isAir();
    } catch (e) {
        return false;
    }
}

function enerjiTopu(c, targetName, start) {
    var ball = {
        x: start.x,
        y: start.y,
        z: start.z,
        dx: 0,
        dy: 0,
        dz: 1,
        tick: 0
    };

    function ucus(ctx) {
        var w = ctx.getWorld();
        var target = oyuncuBul(ctx, w, targetName);

        if (target) {
            var hedef = konum(target);
            hedef.y += 0.95;

            var yon = normalize(
                hedef.x - ball.x,
                hedef.y - ball.y,
                hedef.z - ball.z
            );

            ball.dx = yon.x;
            ball.dy = yon.y;
            ball.dz = yon.z;

            if (mesafe(ball, hedef) <= 1.0) {
                try {
                    target.damage(CONFIG.hasar);
                } catch (e1) {}

                try {
                    target.addMotion(
                        ball.dx * 0.65,
                        ball.dy * 0.55 + 0.18,
                        ball.dz * 0.65
                    );

                    target.setFallDistance(0);
                } catch (e2) {}

                carpmaBaslat(
                    ctx,
                    hedef.x,
                    hedef.y,
                    hedef.z,
                    0
                );

                snd(
                    w,
                    "entity.generic.explode",
                    hedef.x, hedef.y, hedef.z,
                    1.3, 0.7
                );

                return;
            }
        }

        var nx = ball.x + ball.dx * CONFIG.topHizi;
        var ny = ball.y + ball.dy * CONFIG.topHizi;
        var nz = ball.z + ball.dz * CONFIG.topHizi;

        if (blokTemasi(w, nx, ny, nz)) {
            carpmaBaslat(ctx, nx, ny, nz, 0);

            snd(
                w,
                "block.stone.break",
                nx, ny, nz,
                1.0, 0.8
            );

            return;
        }

        ball.x = nx;
        ball.y = ny;
        ball.z = nz;
        ball.tick++;

        enerjiKure(
            w,
            ball.x,
            ball.y,
            ball.z,
            0.31,
            ball.tick
        );

        // Topun arkasındaki yeşil enerji izi

        for (var i = 1; i <= 6; i++) {
            var back = i * 0.17;

            toz(
                w,
                ball.x - ball.dx * back,
                ball.y - ball.dy * back,
                ball.z - ball.dz * back,
                i % 2 === 0 ? KOYU_YESIL : YESIL,
                1
            );
        }

        if (ball.tick % 3 === 0) {
            fx(
                w, "happyVillager",
                ball.x, ball.y, ball.z,
                2, 0.15, 0.15, 0.15, 0.02
            );
        }

        if (ball.tick >= CONFIG.topOmru) {
            carpmaBaslat(
                ctx,
                ball.x,
                ball.y,
                ball.z,
                0
            );

            return;
        }

        ctx.scheduleScript(1, ucus);
    }

    c.scheduleScript(1, ucus);
}

// ======================================================
// ANİMASYON DÖNGÜSÜ
// Orange Justice scriptindeki gibi oyuncuyu yeniden bulur.
// Her tick sonunda aynı scheduleScript düzeniyle devam eder.
// ======================================================

function doomAnimasyon(c, oyuncuAdi, token, d) {
    var w = c.getWorld();
    var p = oyuncuBul(c, w, oyuncuAdi);

    if (!p || AKTIF_KISILER[oyuncuAdi] !== token) {
        if (p) morphUygula(p, d.original);

        delete AKTIF_KISILER[oyuncuAdi];
        return;
    }

    var t = d.tick;
    var P = bosPoz();

    var kalkisBitis = CONFIG.kalkisTick;
    var sarjBitis = kalkisBitis + CONFIG.sarjTick;
    var atisBitis = sarjBitis + CONFIG.firlatmaTick;
    var bitis = atisBitis + CONFIG.toparlanmaTick;

    // 1. AŞAMA: SAĞ KOLU YUKARI KALDIR

    if (t <= kalkisBitis) {
        P = pozKolKaldir(
            t / kalkisBitis
        );
    }

    // 2. AŞAMA: ENERJİ TOPLA

    else if (t <= sarjBitis) {
        var chargeTick = t - kalkisBitis;

        P = pozSarj(chargeTick);

        enerjiToplamaEfekti(
            w,
            p,
            chargeTick
        );

        if (chargeTick === 1) {
            var hand = elKonumu(p);

            snd(
                w,
                "block.beacon.activate",
                hand.x, hand.y, hand.z,
                0.8, 1.5
            );
        }

        if (chargeTick === 14) {
            var hand2 = elKonumu(p);

            snd(
                w,
                "block.beacon.ambient",
                hand2.x, hand2.y, hand2.z,
                1.1, 1.7
            );
        }
    }

    // 3. AŞAMA: ENERJİ TOPUNU FIRLAT

    else if (t <= atisBitis) {
        var throwTick = t - sarjBitis;

        P = pozFirlat(
            throwTick / CONFIG.firlatmaTick
        );

        if (throwTick === 2) {
            var hand3 = elKonumu(p);

            snd(
                w,
                "entity.blaze.shoot",
                hand3.x, hand3.y, hand3.z,
                1.3, 0.6
            );

            enerjiTopu(
                c,
                d.targetName,
                hand3
            );
        }
    }

    // 4. AŞAMA: KOLU GERİ TOPLA

    else if (t <= bitis) {
        var returnTick = t - atisBitis;

        P = pozToparla(
            returnTick / CONFIG.toparlanmaTick
        );
    }

    // BİTİŞ: ORİJİNAL MORPH

    else {
        morphUygula(p, d.original);

        delete AKTIF_KISILER[oyuncuAdi];
        return;
    }

    // P.tb daima 1 olmalı.
    // Mevcut CustomPose değerleri korunur.

    P.tb = 1;

    morphUygula(
        p,
        nbtUret(d.baz, P)
    );

    d.tick++;

    c.scheduleScript(1, function (ctx) {
        doomAnimasyon(ctx, oyuncuAdi, token, d);
    });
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

    var original = morphMetni(p);

    if (!original) {
        mesaj(p, "Mevcut morph okunamadi.");
        return;
    }

    var oyuncuAdi = String(p.getName());

    if (AKTIF_KISILER[oyuncuAdi]) {
        mesaj(p, "Animasyon zaten devam ediyor.");
        return;
    }

    var targetName = String(target.getName());

    var token = String(new Date().getTime()) +
        "_" + String(Math.floor(Math.random() * 999999));

    var d = {
        tick: 0,
        original: original,
        baz: tabanHazirla(original),
        targetName: targetName
    };

    AKTIF_KISILER[oyuncuAdi] = token;

    var q = konum(p);

    snd(
        c.getWorld(),
        "block.beacon.activate",
        q.x, q.y, q.z,
        1.0, 0.8
    );

    mesaj(p, targetName + " hedef alindi.");

    c.scheduleScript(1, function (ctx) {
        doomAnimasyon(ctx, oyuncuAdi, token, d);
    });
}