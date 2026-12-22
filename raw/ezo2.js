// =====================================================================
//  YEŞİL İNİŞ PARTICLE — ABARTILI YEŞİL REDDUST (Mappet 1.12.2)
// =====================================================================
//  KULLANIM : Yukarıdan aşağı inişi kendin yaparken tetikle (main).
//  ÖZELLİK  : İniş ve yere değme anında aşırı yoğun yeşil reddust
//             partikülleri, halkalar, sütunlar ve kıvılcımlar çıkarır;
//             patlama/blok kırımı ise abartılmadan hafif tutulur.
// =====================================================================

var CONFIG = {
    sahip:         "OyuncuAdi",       // boş "" bırakırsan herkes kullanabilir
    takipSure:     22,       // yere inene kadar partikül takip süresi (tick)
    kirmaYaricap:  0,      // hafif blok kırımı (0 yaparsan hiç kırmaz)
    restoreTick:   80,       // kırılan bloklar kaç tick sonra geri gelsin
    hasar:         60,        // hafif çevre hasarı (0 = hasarsız)
    geriItme:      0.70      // hafif çevre itmesi
};

var YESIL = [
    [0.04, 1.00, 0.22],
    [0.02, 0.88, 0.18],
    [0.25, 1.00, 0.45],
    [0.01, 0.68, 0.14],
    [0.55, 1.00, 0.62]
];

var SES = {
    hazir: "minecraft:entity.evocation_illager.prepare_summon",
    ruzgar: "minecraft:entity.enderdragon.flap",
    patla: "minecraft:entity.generic.explode",
    bas:   "minecraft:block.note.bass"
};

function nowMs() { return Number(new Date().getTime()); }
function pName(p) { return String(p.getName()); }
function snd(w, id, x, y, z, v, pt) { try { w.playSound(id, x, y, z, v, pt); } catch (e) {} }

var T_RED = null;
function tipRed() {
    if (!T_RED) { try { T_RED = mappet.getParticleType("reddust"); } catch (e) {} }
    return T_RED;
}

// Tek veya çoklu abartılı yeşil reddust spawner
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

function yesilSarmal(w, cx, y0, y1, r, adim, faz) {
    for (var y = y0; y <= y1; y += adim) {
        var oran = (y - y0) / Math.max(0.1, (y1 - y0));
        var a = oran * Math.PI * 6 + faz;
        var curR = r * (1.15 - oran * 0.45);
        yesil(w, cx + Math.cos(a) * curR, y, cx * 0 + (arguments[2] !== undefined ? arguments[3] : 0), 1, 0.04);
    }
}

function yesilSutunSarmali(w, cx, cz, y0, y1, r, faz) {
    for (var y = y0; y <= y1; y += 0.22) {
        var oran = (y - y0) / Math.max(0.1, (y1 - y0));
        var a = oran * Math.PI * 5 + faz;
        var rad = r * (1.2 - oran * 0.5);
        yesil(w, cx + Math.cos(a) * rad, y, cz + Math.sin(a) * rad, 2, 0.06);
    }
}

function gecirgen(id) {
    id = String(id);
    return id === "minecraft:air" || id === "minecraft:tallgrass" || id === "minecraft:double_plant" ||
           id === "minecraft:yellow_flower" || id === "minecraft:red_flower" || id === "minecraft:snow_layer" ||
           id === "minecraft:vine" || id === "minecraft:deadbush" || id === "minecraft:sapling" ||
           id === "minecraft:fire" || id === "minecraft:torch" || id === "minecraft:carpet";
}

function yereDegdiMi(w, x, y, z) {
    try {
        var ay = Math.floor(y - 0.15);
        return !gecirgen(w.getBlock(Math.floor(x), ay, Math.floor(z)).getBlockId());
    } catch (e) {
        return false;
    }
}

function geriYukle(c, x, y, z, state) {
    c.scheduleScript(CONFIG.restoreTick, function (cc) {
        try {
            var ww = cc.getWorld();
            if (ww.getBlock(x, y, z).getBlockId() !== "minecraft:air") return;
            ww.setBlock(state, x, y, z);
        } catch (e) {}
    });
}

function hafifPatlama(ctx, pl, cx, cy, cz) {
    if (CONFIG.kirmaYaricap > 0) {
        var w = ctx.getWorld();
        var air = mappet.createBlockState("minecraft:air", 0);
        var r = CONFIG.kirmaYaricap, r2 = r * r;
        for (var x = Math.floor(cx - r); x <= Math.floor(cx + r); x++) {
            for (var y = Math.floor(cy - 1); y <= Math.floor(cy + 1); y++) {
                for (var z = Math.floor(cz - r); z <= Math.floor(cz + r); z++) {
                    var dx = x + 0.5 - cx, dy = y + 0.5 - cy, dz = z + 0.5 - cz;
                    if (dx * dx + dy * dy + dz * dz > r2) continue;
                    try {
                        var bs = w.getBlock(x, y, z), id = String(bs.getBlockId());
                        if (id === "minecraft:air" || id === "minecraft:bedrock" || id === "minecraft:barrier") continue;
                        if (w.getTileEntity(x, y, z) !== null) continue;
                        w.setBlock(air, x, y, z);
                        geriYukle(ctx, x, y, z, bs);
                    } catch (e) {}
                }
            }
        }
    }

    if (CONFIG.hasar > 0 || CONFIG.geriItme > 0) {
        var ww = ctx.getWorld();
        var ents = ww.getEntities(cx, cy, cz, 3.5);
        for (var i = 0; i < ents.size(); i++) {
            var e = ents.get(i);
            if (e.isSame(pl) || !e.isLivingBase()) continue;
            var ep = e.getPosition();
            var dx = ep.x - cx, dz = ep.z - cz;
            var d = Math.sqrt(dx * dx + dz * dz);
            if (d < 0.1) { dx = 1; dz = 0; d = 1; }
            if (CONFIG.hasar > 0) e.damage(CONFIG.hasar);
            if (CONFIG.geriItme > 0) e.addMotion((dx / d) * CONFIG.geriItme, 0.25, (dz / d) * CONFIG.geriItme);
        }
    }
}

// İniş anında sürekli bırakılan abartılı yeşil reddust izleri
function inisParticleCiz(w, x, y, z, t) {
    yesil(w, x, y + 0.9, z, 28, 1.35);
    yesilHalka(w, x, y + 0.2, z, 1.4, 24, 0.12);
    yesilHalka(w, x, y + 1.0, z, 2.2, 24, 0.18);
    yesilSutunSarmali(w, x, z, y - 0.5, y + 2.4, 1.3, t * 0.45);
}

// Yere değdiğinde patlayan aşırı yoğun yeşil reddust şovu
function abartiliYerParticle(ctx, pl, cx, cy, cz) {
    var ww = ctx.getWorld();
    snd(ww, SES.patla, cx, cy + 0.3, cz, 1.8, 0.75);
    snd(ww, SES.bas, cx, cy + 0.2, cz, 1.4, 0.6);

    // Anında dev yeşil bulut + küreler + sütunlar
    yesil(ww, cx, cy + 0.8, cz, 220, 1.8);
    yesilKure(ww, cx, cy + 1.0, cz, 1.4, 110);
    yesilKure(ww, cx, cy + 1.4, cz, 2.8, 130);
    yesilKure(ww, cx, cy + 1.8, cz, 4.2, 110);

    for (var s = 0; s < 24; s++) {
        var ang = (s / 24) * Math.PI * 2;
        var sx = cx + Math.cos(ang) * 1.8;
        var sz = cz + Math.sin(ang) * 1.8;
        for (var h = 0; h < 10; h++) {
            yesil(ww, sx, cy + 0.1 + h * 0.45, sz, 3, 0.25);
        }
    }

    hafifPatlama(ctx, pl, cx, cy, cz);

    // Genişleyen yeşil şok dalgaları ve sarmal sütunlar
    var dalga = 0;
    ctx.scheduleScript(1, function dalgaDongu(c2) {
        var w2 = c2.getWorld();
        var r1 = 1.2 + dalga * 0.65;
        var r2 = 2.0 + dalga * 0.85;

        yesilHalka(w2, cx, cy + 0.15, cz, r1, 36 + dalga * 4, 0.16);
        yesilHalka(w2, cx, cy + 0.75, cz, r2, 32 + dalga * 3, 0.22);
        yesilHalka(w2, cx, cy + 1.50, cz, r1 * 0.8, 24, 0.25);
        yesil(w2, cx, cy + 1.0, cz, 45, 1.4 + dalga * 0.2);

        if (dalga % 2 === 0) {
            yesilSutunSarmali(w2, cx, cz, cy, cy + 4.5, 1.5 + dalga * 0.15, dalga * 0.5);
        }

        dalga++;
        if (dalga < 18) c2.scheduleScript(1, dalgaDongu);
    });
}

function main(c) {
    var p = c.getSubject();
    if (!p || !p.isPlayer()) return;
    if (CONFIG.sahip !== "" && pName(p) !== CONFIG.sahip) return;

    var w = c.getWorld();
    var pos = p.getPosition();
    var ad = pName(p);
    var token = nowMs();

    var s = p.getStates();
    s.setNumber("yip_tok", token);

    snd(w, SES.hazir, pos.x, pos.y, pos.z, 1.2, 0.85);
    inisParticleCiz(w, pos.x, pos.y, pos.z, 0);

    var t = 0;
    var patladi = false;

    c.scheduleScript(1, function dongu(ctx) {
        try {
            var ww = ctx.getWorld();
            var pl = ctx.getServer().getPlayer(ad);
            if (!pl || Number(pl.getStates().getNumber("yip_tok")) !== token) return;

            var pp = pl.getPosition();
            inisParticleCiz(ww, pp.x, pp.y, pp.z, t);
            if (t % 4 === 0) snd(ww, SES.ruzgar, pp.x, pp.y, pp.z, 0.9, 0.9 + Math.min(0.5, t * 0.02));

            if (!patladi && yereDegdiMi(ww, pp.x, pp.y, pp.z)) {
                patladi = true;
                abartiliYerParticle(ctx, pl, pp.x, pp.y, pp.z);
                return;
            }

            t++;
            if (t < CONFIG.takipSure) {
                ctx.scheduleScript(1, dongu);
            } else if (!patladi) {
                patladi = true;
                abartiliYerParticle(ctx, pl, pp.x, pp.y, pp.z);
            }
        } catch (e) {}
    });
}