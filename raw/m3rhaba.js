var CONFIG = {
    sahip: "OyuncuAdi",
    dodgeGucu: 1.85,
    animasyonTick: 7
};

var K_AKTIF = "wesker_dodge_aktif";
var K_LOOP = "wesker_dodge_loop";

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

function sinirla(v, a, b) {
    return Math.max(a, Math.min(b, v));
}

function yumusat(t) {
    t = sinirla(t, 0, 1);
    return t * t * (3 - 2 * t);
}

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
            continue;
        }

        if (ch === "{") d++;
        else if (ch === "}") {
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
            continue;
        }

        if (ch === "[" || ch === "{") d++;
        else if (ch === "]" || ch === "}") d--;
        else if (ch === "," && d === 0) {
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
        o.push(parseFloat(String(a[i]).replace(/[fFdD\s]/g, "")));
    }

    return o;
}

function uzuvAyristir(ad, govde) {
    var parcalar = ustSeviyeBol(govde);
    var u = { ad: ad, p: null, r: null, ek: [] };

    for (var i = 0; i < parcalar.length; i++) {
        var pc = parcalar[i].replace(/^\s+|\s+$/g, "");
        var kolon = pc.indexOf(":");

        if (kolon < 0 || pc === "") continue;

        var anahtar = pc.substring(0, kolon);
        var deger = pc.substring(kolon + 1);

        if (anahtar === "P" && deger.charAt(0) === "[") {
            u.p = sayiDizisi(deger.substring(1, deger.length - 1));
        }
        else if (anahtar === "R" && deger.charAt(0) === "[") {
            u.r = sayiDizisi(deger.substring(1, deger.length - 1));
        }
        else {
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

    var size = sm ? sm[0].substring(5) : "[0.6f,1.8f,0.6f]";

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

    return o;
}

function pozKarisim(a, b, k) {
    var o = {};

    for (var i = 0; i < PARAMETRELER.length; i++) {
        var n = PARAMETRELER[i];
        o[n] = a[n] + (b[n] - a[n]) * k;
    }

    return o;
}

function sayilar(a) {
    var s = [];

    for (var i = 0; i < a.length; i++) {
        s.push((Math.round(a[i] * 4) / 4 + 0).toFixed(2) + "f");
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
                    if (ek[k].indexOf("F:") === 0) varMi = true;
                }

                if (!varMi) ek.push("F:1b");
            }
        }

        var govde = [];

        if (p !== null) govde.push("P:[" + sayilar(p) + "]");
        if (r !== null) govde.push("R:[" + sayilar(r) + "]");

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

    if (m === null || m === undefined) return null;

    var t = null;

    try {
        t = m.toNBT();
    } catch (e1) {}

    if (t === null || t === undefined) {
        try {
            var C = Java.type("net.minecraft.nbt.NBTTagCompound");
            var tag = new C();
            m.toNBT(tag);
            t = tag;
        } catch (e2) {}
    }

    if (t === null || t === undefined) return null;

    var s = String(t);

    return s.charAt(0) === "{" ? s : null;
}

function morphUygula(p, snbt) {
    try {
        p.setMorph(mappet.createMorph(snbt));
        return true;
    } catch (e) {
        try {
            mappet.getLogger().error("Wesker morph hatasi: " + e);
        } catch (err) {}

        return false;
    }
}

function dodgePozu(frame, yon) {
    var Z = bosPoz();
    var A = bosPoz();
    var B = bosPoz();

    Z.tb = 1;
    A.tb = 1;
    B.tb = 1;

    A.ay = -1.5;
    A.arx = 13;
    A.arz = -15 * yon;
    A.bz = -7 * yon;
    A.hz = 6 * yon;
    A.rax = -20;
    A.lax = 25;
    A.raz = 16;
    A.laz = 20;
    A.rlx = 18;
    A.llx = -12;

    B.ay = -4.8;
    B.arx = 25;
    B.arz = 43 * yon;

    B.bx = 8;
    B.by = 13 * yon;
    B.bz = -22 * yon;

    B.hx = -12;
    B.hy = -10 * yon;
    B.hz = -18 * yon;

    B.rax = -62;
    B.ray = 22 * yon;
    B.raz = 32;

    B.lax = 55;
    B.lay = -18 * yon;
    B.laz = 42;

    B.rlx = 42;
    B.rlz = -18 * yon;

    B.llx = -30;
    B.llz = 20 * yon;

    var t = frame / Math.max(1, CONFIG.animasyonTick - 1);
    var P;

    if (t < 0.18) {
        P = pozKarisim(Z, A, yumusat(t / 0.18));
    }
    else if (t < 0.55) {
        P = pozKarisim(
            A,
            B,
            yumusat((t - 0.18) / 0.37)
        );
    }
    else if (t < 0.72) {
        P = B;
    }
    else {
        P = pozKarisim(
            B,
            Z,
            yumusat((t - 0.72) / 0.28)
        );
    }

    P.tb = 1;

    return P;
}

// Saldırganın baktığı yöne göre sağ ve sol dodge hesaplama
function dodgeYonu(p, saldiran) {
    var pos = p.getPosition();
    var ap = null;
    var yaw = Number(p.getYaw());

    if (saldiran) {
        try {
            ap = saldiran.getPosition();
            yaw = Number(saldiran.getYaw());
        } catch (e) {
            ap = null;
        }
    }

    if (isNaN(yaw)) yaw = Number(p.getYaw());

    var rad = yaw * Math.PI / 180;

    // Saldırganın sağ yönü
    var sagX = -Math.cos(rad);
    var sagZ = -Math.sin(rad);

    // Saldırganın ileri yönü
    var ileriX = -Math.sin(rad);
    var ileriZ = Math.cos(rad);

    var yon = 1;

    if (ap) {
        var dx = Number(pos.x) - Number(ap.x);
        var dz = Number(pos.z) - Number(ap.z);

        // Wesker saldırganın hangi tarafında?
        var yan = dx * sagX + dz * sagZ;

        if (Math.abs(yan) > 0.12) {
            // Saldırganın sağındaysa soluna, solundaysa sağına kaç
            yon = yan > 0 ? -1 : 1;
        }
        else {
            // Tam karşı karşıyalarsa saldırganın sağına kaç
            var on = dx * ileriX + dz * ileriZ;
            yon = on >= 0 ? 1 : -1;
        }
    }

    return {
        x: sagX * yon,
        z: sagZ * yon,
        yon: yon
    };
}

function ses(w, x, y, z) {
    try {
        w.playSound(
            "minecraft:entity.endermen.teleport",
            x,
            y,
            z,
            1.4,
            1.0
        );
    } catch (e) {}
}

function main(c) {
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;
    if (String(p.getName()) !== CONFIG.sahip) return;

    try {
        c.cancel();
    } catch (e) {}

    var st = p.getStates();

    if (st.getNumber(K_AKTIF) === 1) return;

    var base = morphMetni(p);

    var saldiran = null;

    try {
        saldiran = c.getObject();
    } catch (e) {}

    // Saldırganın yönüne göre dodge tarafını hesapla
    var hareket = dodgeYonu(p, saldiran);
    var yon = hareket.yon;

    var pos = p.getPosition();
    var w = c.getWorld();

    st.setNumber(K_AKTIF, 1);
    st.add(K_LOOP, 1);

    var loop = st.getNumber(K_LOOP);

    c.setValue("wesker_base", base === null ? "" : base);
    c.setValue("wesker_loop", loop);
    c.setValue("wesker_frame", 0);
    c.setValue("wesker_yon", yon);

    c.setValue("wesker_dx", hareket.x);
    c.setValue("wesker_dz", hareket.z);

    ses(w, pos.x, pos.y, pos.z);

    try {
        p.addMotion(
            hareket.x * CONFIG.dodgeGucu,
            0.035,
            hareket.z * CONFIG.dodgeGucu
        );
    } catch (e) {}

    dodgeFrame(c);
}

function dodgeFrame(c) {
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var st = p.getStates();
    var loop = Number(c.getValue("wesker_loop"));

    if (st.getNumber(K_AKTIF) !== 1) return;
    if (st.getNumber(K_LOOP) !== loop) return;

    var frame = Number(c.getValue("wesker_frame"));
    var base = String(c.getValue("wesker_base"));
    var yon = Number(c.getValue("wesker_yon"));

    if (isNaN(frame)) frame = 0;

    if (frame >= CONFIG.animasyonTick) {
        if (base !== "" && base !== "null" && base !== "undefined") {
            morphUygula(p, base);
        }

        st.setNumber(K_AKTIF, 0);
        return;
    }

    if (base !== "" && base !== "null" && base !== "undefined") {
        try {
            var baz = tabanHazirla(base);
            var P = dodgePozu(frame, yon);
            var nbt = nbtUret(baz, P);

            morphUygula(p, nbt);
        } catch (e) {
            try {
                mappet.getLogger().error("Wesker dodge animasyon hatasi: " + e);
            } catch (err) {}
        }
    }

    if (frame === 1) {
        try {
            p.addMotion(
                Number(c.getValue("wesker_dx")) * 0.12,
                0,
                Number(c.getValue("wesker_dz")) * 0.12
            );
        } catch (e) {}
    }

    c.setValue("wesker_frame", frame + 1);
    c.scheduleScript("dodgeFrame", 1);
}