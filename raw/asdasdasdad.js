// =====================================================================
//   KÂBUS PANELİ  -  Korku Yönetimi  (Mappet Script)  v1.3
//   v1.3: "Ekran" kategorisi eklendi (korkunç yüzler, gözler, kan).
//         Entity 303 efektleri eklendi.
//         Silüetler artık ArmorStand değil, partikül tabanlı.
// =====================================================================

var SAHIPLER = ["oyuncuadi"];

var AYAR = {
    korumali: [],
    tickGecikme: 5,
    onayMs: 8000,
    sonKayit: 30
};

var YOG_AD = ["", "Hafif", "Orta", "Şiddetli"];

var W = 470, H = 272;
var C_MOR = 0xb057ff, C_CYAN = 0x4fd1c5, C_ARKA = 0x0a0814, C_KART = 0x15112a, C_CIZGI = 0x2d2650;
var C_YAZI = 0xe9e6f5, C_SOLUK = 0x8d86ad, C_YESIL = 0x3fae6a, C_KIRMIZI = 0xd9534f, C_TURUNCU = 0xe08a3c;
var C_DUGME = 0x2a2250, C_ALTIN = 0xe8b84a, C_KAN = 0x8a1c1c;

// ---------------------------------------------------------------------
//  YARDIMCILAR
// ---------------------------------------------------------------------
function simdi() { return new Date().getTime(); }
function lc(s) { return String(s).toLowerCase(); }
function argb(rgb, a) { return (a << 24) | rgb; }
function metin(v) { var s = (v === null || v === undefined) ? "" : String(v); return (s === "null" || s === "undefined") ? "" : s; }
function kisalt(s, n) { s = String(s).replace(/[\r\n]+/g, " "); return s.length > n ? s.substring(0, n - 1) + "…" : s; }
function ilkKelime(s) { return String(s).split(" ")[0]; }

function jparse(s, def) {
    try { s = metin(s); if (s === "") return def; var o = JSON.parse(s); return (o === null || o === undefined) ? def : o; }
    catch (err) { return def; }
}

function once(ms) {
    var s = Math.floor((simdi() - ms) / 1000);
    if (s < 60) return s + " sn önce";
    if (s < 3600) return Math.floor(s / 60) + " dk önce";
    return Math.floor(s / 3600) + " sa önce";
}

function liste(l) { var a = []; try { for (var i = 0; i < l.size(); i++) a.push(l.get(i)); } catch (err) {} return a; }

function SS(c) { return c.getServer().getStates(); }
function PS(p) { return p.getStates(); }
function oyuncular(c) { return liste(c.getServer().getAllPlayers()); }

function oyuncuBul(c, ad) {
    var l = oyuncular(c);
    for (var i = 0; i < l.length; i++) if (lc(l[i].getName()) === lc(ad)) return l[i];
    return null;
}

function bilgi(p, m) { try { p.send("§4[Kâbus] §f" + m); p.sendActionBar("§c" + m); } catch (err) {} }

function hataGoster(c, yer2, err) {
    try { c.getSubject().send("§c[Kâbus Paneli hatası @" + yer2 + "] §f" + String(err && err.message ? err.message : err)); }
    catch (e2) {}
}

function sahipMi(p) { return SAHIPLER.indexOf(lc(p.getName())) >= 0; }
function olcek(y) { return y === 1 ? 0.6 : (y === 3 ? 1.6 : 1.0); }
function tk(sn, y) { return Math.max(10, Math.round(sn * 20 * olcek(y))); }
function yogunluk(p) { var y = Number(PS(p).getNumber("kr_yog")); return (y >= 1 && y <= 3) ? y : 2; }

// ---------------------------------------------------------------------
//  YAKINLIK & LİSTE
// ---------------------------------------------------------------------
function temizSecim(s) { return String(s).replace(/^★\s*/, ""); }

function yakinMi(a, b, r) {
    try {
        var pa = a.getPosition(), pb = b.getPosition();
        var dx = pa.x - pb.x, dy = pa.y - pb.y, dz = pa.z - pb.z;
        if (Math.sqrt(dx * dx + dy * dy + dz * dz) > r) return false;
        try { var wa = a.getWorld(), wb = b.getWorld(); if (wa !== null && wb !== null && wa !== wb) return false; } catch (e) {}
        return true;
    } catch (e) { return false; }
}

function hedefListesiFiltreli(c, p) {
    var a = hedefListesi(c);
    if (Number(PS(p).getNumber("kr_yakin")) !== 1) return a;
    var y = [];
    for (var i = 0; i < a.length; i++) {
        var oy = oyuncuBul(c, a[i]);
        if (oy === null) continue;
        if (lc(a[i]) === lc(p.getName()) || yakinMi(oy, p, 20)) y.push(a[i]);
    }
    return y;
}

// ---------------------------------------------------------------------
//  v1.3 — PARTİKÜL TABANLI SİLÜET (Steve YOK)
// ---------------------------------------------------------------------
// Duman + kırmızı göz partiküllerinden oluşan soyut silüet.
// dx, dz: oyuncuya göre offset. yaw: derece.
function siluetPartikul(c, h, dx, dz, yaw) {
    try {
        var po = h.getPosition();
        var w = dunya(c, h);
        var pt = mappet.getParticleType("smoke");
        var goz = null;
        try { goz = mappet.getParticleType("redstone"); } catch (e) { goz = pt; }

        var px = po.x + dx, py = po.y, pz = po.z + dz;

        // Vücut: duman bulutu (insan silüeti)
        w.spawnParticles(pt, true, px, py + 1.8, pz, 4, 0.12, 0.1, 0.12, 0);  // kafa
        w.spawnParticles(pt, true, px, py + 1.5, pz, 6, 0.2, 0.15, 0.2, 0);    // omuz
        w.spawnParticles(pt, true, px, py + 1.1, pz, 6, 0.18, 0.2, 0.18, 0);   // gövde
        w.spawnParticles(pt, true, px - 0.12, py + 0.6, pz, 4, 0.1, 0.3, 0.1, 0); // sol bacak
        w.spawnParticles(pt, true, px + 0.12, py + 0.6, pz, 4, 0.1, 0.3, 0.1, 0); // sağ bacak

        // Kırmızı gözler (Entity 303 tarzı)
        var yawRad = (yaw || 0) * Math.PI / 180;
        var gx = Math.sin(yawRad) * 0.18;
        var gz = Math.cos(yawRad) * 0.18;
        w.spawnParticles(goz, true, px + gx, py + 1.85, pz + gz, 2, 0.05, 0.05, 0.05, 0);
        w.spawnParticles(goz, true, px - gx, py + 1.85, pz - gz, 2, 0.05, 0.05, 0.05, 0);
    } catch (e) {}
}

// ---------------------------------------------------------------------
//  v1.3 — ENTITY 303 TARZI ARMORSTAND (Steve değil)
//  Kafa: wither iskelet kafası (siyah). Zırh: siyah deri. Pelerin: yok.
//  Gözler: kırmızı partikül (siluetPartikul içinde).
// ---------------------------------------------------------------------
function karaTagPlayer(ad) { return "krsh_p_" + lc(ad).replace(/[^a-z0-9]/g, ""); }
function karaTagJob(uid)    { return "krsh_j_" + String(uid); }

function komut(c, cmd) {
    try { c.getServer().executeCommand(cmd); return true; } catch (e) {}
    try { mappet.executeCommand(cmd); return true; } catch (e2) {}
    return false;
}

function karaEntityCikar(c, h, dx, dz, yaw, uid) {
    try {
        var po = h.getPosition();
        var x = po.x + dx, y = po.y, z = po.z + dz;
        var tp = karaTagPlayer(h.getName());
        var tj = karaTagJob(uid);
        var nbt = "{Invisible:1b,NoGravity:1b,Invulnerable:1b,Silent:1b,NoBasePlate:1b," +
                  "Tags:[\"" + tp + "\",\"" + tj + "\"]," +
                  "Rotation:[" + (yaw || 0) + "f,0f]," +
                  "ArmorItems:[" +
                  "{id:\"minecraft:leather_boots\",Count:1b,tag:{display:{color:0}}}," +
                  "{id:\"minecraft:leather_leggings\",Count:1b,tag:{display:{color:0}}}," +
                  "{id:\"minecraft:leather_chestplate\",Count:1b,tag:{display:{color:0}}}," +
                  "{id:\"minecraft:skull\",Count:1b,Damage:1}" +   // wither iskelet kafası (siyah)
                  "]}";
        komut(c, "summon armor_stand " + x + " " + y + " " + z + " " + nbt);
        return true;
    } catch (e) { return false; }
}

function karaEntityTasi(c, h, dx, dz, uid) {
    try {
        var po = h.getPosition();
        komut(c, "tp @e[type=armor_stand,tag=" + karaTagJob(uid) + "] " + (po.x + dx) + " " + po.y + " " + (po.z + dz));
    } catch (e) {}
}

function karaEntityTemizleJob(c, uid) {
    try { komut(c, "kill @e[type=armor_stand,tag=" + karaTagJob(uid) + "]"); } catch (e) {}
}

function karaEntityTemizle(c, h) {
    try { komut(c, "kill @e[type=armor_stand,tag=" + karaTagPlayer(h.getName()) + "]"); } catch (e) {}
}

function bakisOfset(h, mesafe) {
    try {
        var look = h.getLookVec();
        return { x: look.x * mesafe, z: look.z * mesafe };
    } catch (e) {
        var a = Math.random() * Math.PI * 2;
        return { x: Math.cos(a) * mesafe, z: Math.sin(a) * mesafe };
    }
}

function oyuncuyaBakanYaw(dx, dz) {
    return Math.atan2(dx, -dz) * 180 / Math.PI;
}

// ---------------------------------------------------------------------
//  EFEKT ARAÇLARI
// ---------------------------------------------------------------------
function potion(ad) { try { return mappet.getPotion(ad); } catch (err) { return null; } }

function efektVer(h, ad, sure, seviye) {
    try { var po = potion(ad); if (po !== null && po !== undefined) h.applyPotion(po, sure, seviye, false); }
    catch (err) {}
}

function efektAl(h, ad) {
    try { var po = potion(ad); if (po !== null && po !== undefined) h.removePotion(po); }
    catch (err) {}
}

function efektleriKaldir(h) {
    var l = ["slowness", "jump_boost", "weakness", "nausea", "blindness", "mining_fatigue", "hunger", "levitation"];
    for (var i = 0; i < l.length; i++) efektAl(h, l[i]);
}

function dunya(c, h) {
    try { var w = h.getWorld(); if (w !== null && w !== undefined) return w; } catch (err) {}
    return c.getWorld();
}

function ses(c, h, ad, vol, pit, dx, dz) {
    try {
        var po = h.getPosition();
        dunya(c, h).playSound("minecraft:" + ad, po.x + (dx || 0), po.y, po.z + (dz || 0), vol, pit);
    } catch (err) {}
}

function sesRastgele(c, h, ad, vol, pit, mesafe) {
    var a = Math.random() * Math.PI * 2;
    ses(c, h, ad, vol, pit, Math.cos(a) * mesafe, Math.sin(a) * mesafe);
}

function parcacik(c, h, tip, adet, yay, yuk, hiz) {
    try {
        var po = h.getPosition();
        dunya(c, h).spawnParticles(mappet.getParticleType(tip), true, po.x, po.y + yuk, po.z, adet, yay, yay, yay, hiz);
    } catch (err) {}
}

function baslik(h, t, alt) { try { h.sendTitle(t); h.sendSubtitle(alt); } catch (err) {} }

function rastgeleDiger(c, h, op) {
    var l = oyuncular(c), a = [];
    for (var i = 0; i < l.length; i++) {
        var ad = String(l[i].getName());
        if (lc(ad) !== lc(h.getName()) && lc(ad) !== lc(op.getName())) a.push(ad);
    }
    return a.length > 0 ? a[Math.floor(Math.random() * a.length)] : "Bilinmeyen";
}

// ---------------------------------------------------------------------
//  PARTİKÜL YARDIMCILARI
// ---------------------------------------------------------------------
function halkaCiz(c, h, yaricap, adet, tip) {
    try {
        var po = h.getPosition();
        var w = dunya(c, h);
        var pt;
        try { pt = mappet.getParticleType(tip || "smoke"); } catch (e) { pt = mappet.getParticleType("smoke"); }
        for (var i = 0; i < adet; i++) {
            var a = (i / adet) * Math.PI * 2;
            w.spawnParticles(pt, true, po.x + Math.cos(a) * yaricap, po.y + 1, po.z + Math.sin(a) * yaricap, 2, 0.1, 0.4, 0.1, 0);
        }
    } catch (e) {}
}

function sarmalCiz(c, h, yaricap, adet, donus) {
    try {
        var po = h.getPosition();
        var w = dunya(c, h);
        var pt = mappet.getParticleType("smoke");
        for (var i = 0; i < adet; i++) {
            var a = (i / adet) * Math.PI * 2 + donus;
            w.spawnParticles(pt, true, po.x + Math.cos(a) * yaricap, po.y + 0.5 + (i % 3) * 0.6, po.z + Math.sin(a) * yaricap, 2, 0.1, 0.2, 0.1, 0);
        }
    } catch (e) {}
}

// ---------------------------------------------------------------------
//  SÜREN DÖNGÜLER
// ---------------------------------------------------------------------
var FISILTI_SESLERI = [
    ["ambient.cave", 0.8, 1.0], ["entity.ghast.warn", 0.4, 0.5], ["entity.wither.ambient", 0.3, 0.6],
    ["entity.endermen.stare", 0.5, 0.7], ["entity.zombie.ambient", 0.6, 0.5], ["entity.skeleton.ambient", 0.6, 0.6]
];

function isler(c) { return jparse(SS(c).getString("kr_isler"), []); }
function islerYaz(c, l) { SS(c).setString("kr_isler", JSON.stringify(l)); }

function tickBaslat(c) {
    if (simdi() - Number(SS(c).getNumber("kr_tick_t")) > 1500) {
        SS(c).setNumber("kr_tick_t", simdi());
        c.scheduleScript("krTick", AYAR.tickGecikme);
    }
}

function isEkle(c, ad, tur, sn, ek) {
    var l = isler(c);
    var j = { h: String(ad), t: tur, bas: simdi(), bit: simdi() + sn * 1000, i: 0 };
    if (tur === "siluet" || tur === "takipci" || tur === "figur" || tur === "kopya" || tur === "303_takip") {
        j.uid = "k" + Math.floor(Math.random() * 900000 + 100000);
    }
    if (ek !== null && ek !== undefined) {
        for (var k in ek) if (Object.prototype.hasOwnProperty.call(ek, k)) j[k] = ek[k];
    }
    l.push(j);
    while (l.length > 40) l.shift();
    islerYaz(c, l);
    tickBaslat(c);
}

function isTemizle(c, ad) {
    var l = isler(c), y = [];
    for (var i = 0; i < l.length; i++) if (ad !== null && lc(l[i].h) !== lc(ad)) y.push(l[i]);
    islerYaz(c, y);
}

// =====================================================================
//  v1.3 — TICK İŞLEYİCİ (YENİ TÜRLER DAHİL)
// =====================================================================
function isYurut(c, h, j, n) {
    var t = j.t;

    // ---------- ESKİ TÜRLER ----------
    if (t === "kalp") {
        var ph = j.i % 4;
        if (ph === 0) ses(c, h, "block.note.basedrum", 1.0, 0.5, 0, 0);
        else if (ph === 1) ses(c, h, "block.note.basedrum", 0.7, 0.45, 0, 0);
    }
    else if (t === "adim") {
        if (j.i % 2 === 0) {
            var gecen = (n - j.bas) / 1000;
            var m = Math.max(1.5, 9 - gecen * 0.6);
            sesRastgele(c, h, (j.i % 4 === 0 ? "block.gravel.step" : "block.stone.step"), 0.9, 0.7 + Math.random() * 0.3, m);
        }
    }
    else if (t === "fisilti") {
        if (Math.random() < 0.06) {
            var s = FISILTI_SESLERI[Math.floor(Math.random() * FISILTI_SESLERI.length)];
            sesRastgele(c, h, s[0], s[1], s[2], 6 + Math.random() * 8);
        }
    }
    else if (t === "flas") {
        if (j.i % 6 === 0 && Math.random() < 0.75) efektVer(h, "blindness", 10 + Math.floor(Math.random() * 10), 0);
    }

    // ---------- v1.3: SİLÜET (partikül tabanlı, Steve YOK) ----------
    else if (t === "siluet") {
        // İlk tick'te önünde belir
        if (j.i === 0) {
            var lk = bakisOfset(h, j.mesafe || 3);
            j.fx = lk.x; j.fz = lk.z;
            j.fyaw = oyuncuyaBakanYaw(lk.x, lk.z);
            siluetPartikul(c, h, lk.x, lk.z, j.fyaw);
            ses(c, h, "entity.endermen.stare", 0.4, 0.7, 0, 0);
        }
        // Her 6 tick'te bir partikülleri yenile (silüet canlı kalsın)
        if (j.i % 6 === 0) {
            siluetPartikul(c, h, j.fx || 0, j.fz || 3, j.fyaw || 0);
        }
    }

    // ---------- v1.3: TAKİPÇİ (partikül tabanlı, Steve YOK) ----------
    else if (t === "takipci") {
        if (j.i === 0) {
            var lk2 = bakisOfset(h, -(j.mesafe || 3));
            j.fx = lk2.x; j.fz = lk2.z;
            j.fyaw = oyuncuyaBakanYaw(lk2.x, lk2.z);
            siluetPartikul(c, h, lk2.x, lk2.z, j.fyaw);
        }
        // Her 10 tick'te yeni konuma ışınlan
        if (j.i % (j.aralik || 10) === 0) {
            var of = { x: (Math.random() - 0.5) * 6, z: (Math.random() - 0.5) * 6 };
            j.fx = of.x; j.fz = of.z;
            j.fyaw = oyuncuyaBakanYaw(of.x, of.z);
            siluetPartikul(c, h, of.x, of.z, j.fyaw);
            sesRastgele(c, h, "block.stone.step", 0.4, 0.5, 4);
        }
        // Sürekli hafif partikül yenileme
        if (j.i % 6 === 0) siluetPartikul(c, h, j.fx || 0, j.fz || -3, j.fyaw || 0);
    }

    // ---------- v1.3: KONUŞAN FİGÜR (Entity 303 tarzı, ArmorStand) ----------
    else if (t === "figur") {
        if (j.i === 0) {
            var lkF = bakisOfset(h, 4);
            var ywF = oyuncuyaBakanYaw(lkF.x, lkF.z);
            karaEntityCikar(c, h, lkF.x, lkF.z, ywF, j.uid);
            j.fx = lkF.x; j.fz = lkF.z;
        }
        if (j.i === 8) { try { h.send("§8§o[303] §fSeni bekliyordum..."); } catch (e) {} ses(c, h, "entity.endermen.stare", 0.6, 0.7, 0, 0); }
        if (j.i === 16) { try { h.send("§4[303] §cBana yaklaş!"); } catch (e) {} }
        if (j.i === 24) { try { h.send("§4[303] §4KAÇMA!"); } catch (e) {} ses(c, h, "entity.ghast.scream", 1.0, 1.2, 0, 0); }
        // 24-32 arası hızla yaklaş
        if (j.i >= 24 && j.i <= 32) {
            var prog = (j.i - 24) / 8;
            var dist = 3 - prog * 2.5;
            var lkC = bakisOfset(h, dist);
            karaEntityTasi(c, h, lkC.x, lkC.z, j.uid);
            parcacik(c, h, "smoke", 4, 0.4, 1.2, 0.05);
            // Kırmızı göz partikülü de ekle
            try { parcacik(c, h, "redstone", 2, 0.1, 1.8, 0); } catch (e) {}
        }
        if (j.i === 33) {
            karaEntityTemizleJob(c, j.uid);
            for (var pk = 0; pk < 25; pk++) parcacik(c, h, "smoke", 3, 0.6, 1.2, 0.1);
            for (var pk2 = 0; pk2 < 15; pk2++) parcacik(c, h, "large_smoke", 2, 0.5, 1.4, 0.05);
            ses(c, h, "entity.generic.explode", 0.8, 1.0, 0, 0);
            ses(c, h, "entity.ghast.scream", 0.9, 1.4, 0, 0);
            efektVer(h, "blindness", tk(2, 2), 0);
        }
    }

    // ---------- v1.3: KOPYA (Entity 303 tarzı, ArmorStand) ----------
    else if (t === "kopya") {
        if (j.i === 0) {
            var adt = j.adet || 6;
            for (var ki = 0; ki < adt; ki++) {
                var aa = (ki / adt) * Math.PI * 2;
                var kx = Math.cos(aa) * 3;
                var kz = Math.sin(aa) * 3;
                var fyaw = oyuncuyaBakanYaw(kx, kz);
                karaEntityCikar(c, h, kx, kz, fyaw, j.uid);
            }
        }
        // Her 8 tick'te partikül yenile
        if (j.i % 8 === 0) {
            var adt2 = j.adet || 6;
            for (var ki2 = 0; ki2 < adt2; ki2++) {
                var aa2 = (ki2 / adt2) * Math.PI * 2;
                try { parcacik(c, h, "redstone", 2, 0.1, 1.8, 0); } catch (e) {}
            }
        }
    }

    // ---------- PARTİKÜL BAZLI (değişmedi) ----------
    else if (t === "karanlik") {
        if (j.i % (j.aralik || 6) === 0) halkaCiz(c, h, j.mesafe || 2.5, j.adet || 10, "smoke");
    }
    else if (t === "duvar") {
        if (j.i % (j.aralik || 5) === 0) halkaCiz(c, h, j.mesafe || 1.5, j.adet || 8, "large_smoke");
    }
    else if (t === "sarmal") {
        if (j.i % 3 === 0) sarmalCiz(c, h, j.mesafe || 2.5, 8, j.i * 0.25);
    }
    else if (t === "sohbet") {
        var msjL = j.msj || [];
        var arr = j.aralik || 16;
        if (j.i % arr === 0) {
            var idx = Math.floor(j.i / arr);
            if (idx < msjL.length) { try { h.send(msjL[idx]); } catch (e) {} }
        }
        var kalan = (j.bit - n) / 1000;
        if (kalan < 1 && !j.leftSent && j.botAd) {
            try { h.send("§e" + j.botAd + " sunucudan ayrıldı"); } catch (e) {}
            j.leftSent = true;
        }
    }

    // =================================================================
    //  v1.3 — YENİ: EKRAN EFEKTLERİ
    // =================================================================
    else if (t === "ekran_yuz") {
        // Korkunç yüz: büyük semboller + kırmızı başlık
        if (j.i === 0) {
            baslik(h, "§4§l☠", "§c§oSeni görüyorum");
            ses(c, h, "entity.wither.ambient", 0.6, 0.5, 0, 0);
        }
        if (j.i === 8) baslik(h, "§4§l☠ ☠ ☠", "§c§oArkanda");
        if (j.i === 16) baslik(h, "§4§l█☠█", "§4§oKAÇ");
        if (j.i === 24) baslik(h, "§4§l☠", "§7§o...");
    }

    else if (t === "ekran_goz") {
        // Kapanıp açılan koca göz
        var faz = j.i % 12;
        if (faz === 0) baslik(h, "§4§l◉", "§7§oGözünü kırpma");
        else if (faz === 4) baslik(h, "§4§l─", "§7§o...");
        else if (faz === 8) baslik(h, "§4§l◉", "§c§oSeni izliyor");
        if (j.i === 0) ses(c, h, "entity.endermen.stare", 0.5, 0.7, 0, 0);
    }

    else if (t === "ekran_kan") {
        // Kanlı ekran: kırmızı başlık + kırmızı partiküller
        if (j.i === 0) {
            baslik(h, "§4§lKAN", "§c§oHer yer kan");
            ses(c, h, "entity.ghast.scream", 0.7, 0.5, 0, 0);
        }
        if (j.i % 10 === 0) parcacik(c, h, "redstone", 15, 1.5, 1.2, 0.1);
        if (j.i === 20) baslik(h, "§4§l█", "§4§oDurma");
    }

    else if (t === "ekran_statik") {
        // Statik parazit: rastgele karakterler
        var kar = ["█", "▓", "▒", "░", "◉", "☠", "§k####§r", "§k????§r"];
        if (j.i % 4 === 0) {
            var r1 = kar[Math.floor(Math.random() * kar.length)];
            var r2 = kar[Math.floor(Math.random() * kar.length)];
            baslik(h, "§8" + r1 + " §7" + r2, "§8§o...");
        }
    }

    else if (t === "ekran_303") {
        // Entity 303 ekranı: kırmızı gözler + mesajlar
        if (j.i === 0) {
            baslik(h, "§0§l█ §4§l◉◉ §0§l█", "§4§o303");
            ses(c, h, "entity.wither.spawn", 0.6, 0.7, 0, 0);
        }
        if (j.i === 10) baslik(h, "§4§l◉◉", "§c§oİntikam");
        if (j.i === 20) baslik(h, "§0§l█", "§4§oSeni buldum");
        if (j.i === 30) baslik(h, "§4§l◉◉", "§7§o303");
    }

    // =================================================================
    //  v1.3 — YENİ: ENTITY 303 TAKİBİ (ArmorStand, wither kafalı)
    // =================================================================
    else if (t === "303_takip") {
        if (j.i === 0) {
            var lk3 = bakisOfset(h, -(j.mesafe || 4));
            var yw3 = oyuncuyaBakanYaw(lk3.x, lk3.z);
            karaEntityCikar(c, h, lk3.x, lk3.z, yw3, j.uid);
            j.fx = lk3.x; j.fz = lk3.z;
            try { h.send("§4[303] §cSeni buldum."); } catch (e) {}
            ses(c, h, "entity.wither.spawn", 0.5, 0.6, 0, 0);
        }
        // Her 12 tick'te arkanda yeni konuma ışınlan
        if (j.i % 12 === 0 && j.i > 0) {
            var of3 = bakisOfset(h, -(3 + Math.random() * 3));
            var yw3b = oyuncuyaBakanYaw(of3.x, of3.z);
            karaEntityTasi(c, h, of3.x, of3.z, j.uid);
            // Kırmızı göz partikülü
            try { parcacik(c, h, "redstone", 3, 0.1, 1.8, 0); } catch (e) {}
            sesRastgele(c, h, "entity.endermen.stare", 0.4, 0.6, 3);
        }
        // Ara sıra mesaj
        if (j.i === 20) { try { h.send("§4[303] §cKaçamazsın."); } catch (e) {} }
        if (j.i === 40) { try { h.send("§4[303] §4Arkandayım."); } catch (e) {} }
    }
}

function krTick(c) {
    try {
        var l = isler(c), y = [], n = simdi();
        for (var i = 0; i < l.length; i++) {
            var j = l[i];

            if (j.bit <= n) {
                if (j.uid) karaEntityTemizleJob(c, j.uid);
                continue;
            }

            var h = c.getServer().getPlayer(j.h);
            if (h === null || h === undefined) {
                if (j.uid) karaEntityTemizleJob(c, j.uid);
                continue;
            }

            isYurut(c, h, j, n);
            j.i++;
            y.push(j);
        }
        islerYaz(c, y);
        if (y.length > 0) { SS(c).setNumber("kr_tick_t", simdi()); c.scheduleScript("krTick", AYAR.tickGecikme); }
        else SS(c).setNumber("kr_tick_t", 0);
    } catch (err) { SS(c).setNumber("kr_tick_t", 0); hataGoster(c, "tick", err); }
}

function dongu(c, h, tur, sn, y) { isEkle(c, h.getName(), tur, sn * olcek(y)); }

// ---------------------------------------------------------------------
//  KORKU KATALOĞU (v1.3)
// ---------------------------------------------------------------------
var KATEGORILER = [
    ["ses", "Sesler"], ["gor", "Görüntü"], ["ekr", "Ekran"], ["psi", "Psikolojik"], ["bed", "Beden"], ["pak", "Kâbus Paketi"]
];

var KORKULAR = [
    // ---------------- SESLER ----------------
    { id: 1, kat: "ses", ad: "Kapı Gıcırtısı", sn: "anlık", ac: "Rastgele bir yönden gıcırtılı kapı sesi.", f: function (c, op, h, y) { sesRastgele(c, h, "block.wooden_door.open", 1.0, 0.6, 5); } },
    { id: 2, kat: "ses", ad: "Mağara Sesi", sn: "anlık", ac: "Derin mağara ambiyansı.", f: function (c, op, h, y) { ses(c, h, "ambient.cave", 1.0, 1.0, 0, 0); } },
    { id: 3, kat: "ses", ad: "Uzaktan Çığlık", sn: "anlık", ac: "Uzaktan çığlık sesi.", f: function (c, op, h, y) { sesRastgele(c, h, "entity.ghast.scream", 0.6, 0.5, 14); } },
    { id: 4, kat: "ses", ad: "Yaklaşan Adımlar", sn: "12 sn", ac: "Görünmeyen biri yaklaşır.", f: function (c, op, h, y) { dongu(c, h, "adim", 12, y); } },
    { id: 5, kat: "ses", ad: "Kalp Atışı", sn: "15 sn", ac: "Kendi kalp atışını duyarsın.", f: function (c, op, h, y) { dongu(c, h, "kalp", 15, y); } },
    { id: 6, kat: "ses", ad: "Fısıltılar", sn: "40 sn", ac: "Rastgele fısıltılar.", f: function (c, op, h, y) { dongu(c, h, "fisilti", 40, y); } },
    { id: 7, kat: "ses", ad: "Creeper Tıslaması", sn: "anlık", ac: "Arkandan creeper sesi.", f: function (c, op, h, y) { sesRastgele(c, h, "entity.creeper.primed", 1.0, 1.0, 2); } },
    { id: 8, kat: "ses", ad: "Ender Bakışı", sn: "anlık", ac: "Enderman bakış sesi.", f: function (c, op, h, y) { sesRastgele(c, h, "entity.endermen.stare", 1.0, 0.8, 3); } },
    { id: 9, kat: "ses", ad: "Kıyamet Sesi", sn: "anlık", ac: "Wither doğuş sesi.", f: function (c, op, h, y) { ses(c, h, "entity.wither.spawn", 0.7, 0.8, 0, 0); } },
    { id: 37, kat: "ses", ad: "Zombi Sürüsü", sn: "anlık", ac: "Etrafında zombi sesleri.", f: function (c, op, h, y) { for (var i = 0; i < 5; i++) sesRastgele(c, h, "entity.zombie.ambient", 0.8, 0.5 + Math.random() * 0.3, 4 + Math.random() * 8); } },
    { id: 38, kat: "ses", ad: "Çocuk Ağlaması", sn: "anlık", ac: "Uzaktan çocuk ağlaması.", f: function (c, op, h, y) { sesRastgele(c, h, "entity.villager.ambient", 0.9, 1.5, 10); try { h.send("§8§oNerede bu çocuk..."); } catch (e) {} } },

    // ---------------- GÖRÜNTÜ ----------------
    { id: 10, kat: "gor", ad: "Ani Karanlık", sn: "3 sn", ac: "Ekran kararır.", f: function (c, op, h, y) { efektVer(h, "blindness", tk(3, y), 0); } },
    { id: 11, kat: "gor", ad: "Titreyen Işık", sn: "20 sn", ac: "Bozuk lamba gibi titrer.", f: function (c, op, h, y) { dongu(c, h, "flas", 20, y); } },
    { id: 12, kat: "gor", ad: "Hayalet Sisi", sn: "anlık", ac: "Duman ve portal partikülleri.", f: function (c, op, h, y) { parcacik(c, h, "smoke", 40, 1.2, 1.0, 0.02); parcacik(c, h, "portal", 30, 1.0, 1.2, 0.5); } },
    { id: 13, kat: "gor", ad: "Arkanda Başlığı", sn: "anlık", ac: "'ARKANDA' yazısı.", f: function (c, op, h, y) { baslik(h, "§4§lARKANDA", "§7Sakın dönüp bakma..."); } },
    { id: 14, kat: "gor", ad: "Bulanık Görüş", sn: "10 sn", ac: "Ekran bulanır.", f: function (c, op, h, y) { efektVer(h, "nausea", tk(10, y), 0); } },
    { id: 15, kat: "gor", ad: "Kaç Uyarısı", sn: "anlık", ac: "'KAÇ' yazısı + kısa körlük.", f: function (c, op, h, y) { baslik(h, "§4§lKAÇ", "§c§oÇok geç olmadan..."); efektVer(h, "blindness", tk(1.5, y), 0); } },
    // v1.3: Silüet artık partikül tabanlı (Steve YOK)
    { id: 29, kat: "gor", ad: "Silüet", sn: "6 sn", ac: "Önünde duman ve kırmızı gözlerden oluşan soyut bir silüet belirir. Steve değil, gerçek bir gölge.", f: function (c, op, h, y) { isEkle(c, h.getName(), "siluet", 6, { mesafe: 3 }); } },
    { id: 30, kat: "gor", ad: "Takipçi Gölge", sn: "15 sn", ac: "Arkanda duman ve kırmızı gözlerden oluşan bir gölge seni takip eder.", f: function (c, op, h, y) { isEkle(c, h.getName(), "takipci", 15, { aralik: 10, mesafe: 3 }); dongu(c, h, "kalp", 15, y); } },
    { id: 31, kat: "gor", ad: "Konuşan Figür", sn: "~10 sn", ac: "Önünde Entity 303 tarzı siyah bir figür belirir, konuşur ve üstüne koşup yok olur.", f: function (c, op, h, y) { isEkle(c, h.getName(), "figur", 10); } },
    { id: 32, kat: "gor", ad: "Etrafını Saran Karanlık", sn: "10 sn", ac: "Duman ve gölgelerden çember.", f: function (c, op, h, y) { isEkle(c, h.getName(), "karanlik", 10, { aralik: 6, mesafe: 2.5, adet: 12 }); dongu(c, h, "kalp", 10, y); } },
    { id: 33, kat: "gor", ad: "Görünmez Duvar", sn: "8 sn", ac: "Görünmez duvarlar hissi.", f: function (c, op, h, y) { isEkle(c, h.getName(), "duvar", 8, { aralik: 5, mesafe: 1.5, adet: 8 }); efektVer(h, "slowness", tk(8, y), 2); efektVer(h, "nausea", tk(4, y), 0); } },

    // ---------------- EKRAN (v1.3 — YENİ) ----------------
    { id: 43, kat: "ekr", ad: "Korkunç Yüz", sn: "~6 sn", ac: "Ekranın ortasında büyük ve korkunç bir yüz belirir. Kurukafa sembolleri ve kırmızı yazılarla seni izler.", f: function (c, op, h, y) { isEkle(c, h.getName(), "ekran_yuz", 6); } },
    { id: 44, kat: "ekr", ad: "Koca Göz", sn: "~10 sn", ac: "Ekranın ortasında kapanıp açılan dev bir göz belirir. Her kapandığında 'seni izliyor' hissi verir.", f: function (c, op, h, y) { isEkle(c, h.getName(), "ekran_goz", 10); } },
    { id: 45, kat: "ekr", ad: "Kanlı Ekran", sn: "~8 sn", ac: "Ekran kan kırmızısına bürünür, kırmızı partiküller yağar ve 'KAN' yazısı belirir.", f: function (c, op, h, y) { isEkle(c, h.getName(), "ekran_kan", 8); } },
    { id: 46, kat: "ekr", ad: "Statik Parazit", sn: "~10 sn", ac: "Ekran bozuk televizyon gibi parazitlenir. Rastgele semboller ve harfler belirip kaybolur.", f: function (c, op, h, y) { isEkle(c, h.getName(), "ekran_statik", 10); } },
    { id: 47, kat: "ekr", ad: "Entity 303 Ekranı", sn: "~12 sn", ac: "Ekranda Entity 303'ün kırmızı gözleri belirir. 'İntikam', 'Seni buldum' gibi mesajlar geçer.", f: function (c, op, h, y) { isEkle(c, h.getName(), "ekran_303", 12); } },

    // ---------------- PSİKOLOJİK ----------------
    { id: 16, kat: "psi", ad: "İzleniyorsun", sn: "anlık", ac: "'Biri seni izliyor...' mesajı.", f: function (c, op, h, y) { try { h.send("§8§oBiri seni izliyor..."); h.sendActionBar("§8§oBiri seni izliyor..."); } catch (e) {} } },
    { id: 17, kat: "psi", ad: "Sahte Çıkış Mesajı", sn: "anlık", ac: "Rastgele biri ayrılmış gibi gösterir.", f: function (c, op, h, y) { try { h.send("§e" + rastgeleDiger(c, h, op) + " oyundan ayrıldı"); } catch (e) {} } },
    { id: 18, kat: "psi", ad: "Gizemli Mesaj", sn: "anlık", ac: "Karışık harfli tehdit mesajı.", f: function (c, op, h, y) { try { h.send("§8§kaaaaaaa§r §4Seni görüyorum... §8§kaaaaaaa"); } catch (e) {} } },
    { id: 19, kat: "psi", ad: "Varlık Uyarısı", sn: "anlık", ac: "Sahte 'varlık algılandı' hatası.", f: function (c, op, h, y) { try { h.send("§c[Sistem] Varlık algılandı: §k??????§c yakınında."); } catch (e) {} ses(c, h, "entity.wither.ambient", 0.5, 0.6, 0, 0); } },
    { id: 39, kat: "psi", ad: "Radyo Sesi", sn: "anlık", ac: "Parazitli radyo: 'seni bulduk'.", f: function (c, op, h, y) { ses(c, h, "block.note.basedrum", 0.6, 0.3, 0, 0); sesRastgele(c, h, "entity.ghast.ambient", 0.5, 0.4, 8); try { h.send("§8§o[Radyo] §f...§k...§f...seni bulduk..."); } catch (e) {} } },
    { id: 40, kat: "psi", ad: "Sistem Hatası", sn: "anlık", ac: "Sahte hata + 'İzleme aktif'.", f: function (c, op, h, y) { try { h.send("§c[Sistem] HATA: varlık_algılama.js"); } catch (e) {} try { h.send("§c[Sistem] İzleme aktif: §k?????????"); } catch (e) {} ses(c, h, "entity.wither.ambient", 0.4, 0.5, 0, 0); } },

    // ---------------- BEDEN ----------------
    { id: 20, kat: "bed", ad: "Ayaklar Ağırlaşıyor", sn: "8 sn", ac: "Yavaşlama.", f: function (c, op, h, y) { efektVer(h, "slowness", tk(8, y), 2); } },
    { id: 21, kat: "bed", ad: "Zıplayamama", sn: "6 sn", ac: "Zıplayamazsın.", f: function (c, op, h, y) { efektVer(h, "jump_boost", tk(6, y), 130); } },
    { id: 22, kat: "bed", ad: "Güçsüzlük", sn: "10 sn", ac: "Zayıflık + yorgunluk.", f: function (c, op, h, y) { efektVer(h, "weakness", tk(10, y), 1); efektVer(h, "mining_fatigue", tk(10, y), 1); } },
    { id: 23, kat: "bed", ad: "Panik Atağı", sn: "10 sn", ac: "Bulantı + körlük + yavaşlama.", f: function (c, op, h, y) { efektVer(h, "nausea", tk(10, y), 0); efektVer(h, "slowness", tk(6, y), 1); efektVer(h, "blindness", tk(2, y), 0); ses(c, h, "block.note.basedrum", 1.0, 0.5, 0, 0); } },
    { id: 24, kat: "bed", ad: "Korkudan Donma", sn: "4 sn", ac: "Hareketsiz kalırsın.", f: function (c, op, h, y) { efektVer(h, "slowness", tk(4, y), 10); efektVer(h, "jump_boost", tk(4, y), 130); ses(c, h, "entity.endermen.stare", 0.8, 0.7, 0, 0); } },
    { id: 25, kat: "bed", ad: "Aç Karnına Korku", sn: "15 sn", ac: "Açlık + mide bulantısı.", f: function (c, op, h, y) { efektVer(h, "hunger", tk(15, y), 2); efektVer(h, "nausea", tk(5, y), 0); } },
    { id: 41, kat: "bed", ad: "Yer Çekimi Kaybı", sn: "8 sn", ac: "Havada süzülme.", f: function (c, op, h, y) { efektVer(h, "levitation", tk(3, y), 0); efektVer(h, "slowness", tk(8, y), 1); } },
    { id: 42, kat: "bed", ad: "Zihin Bulanıklığı", sn: "12 sn", ac: "Uzun süreli bulanıklık.", f: function (c, op, h, y) { efektVer(h, "nausea", tk(12, y), 0); efektVer(h, "slowness", tk(12, y), 0); } },

    // ---------------- KÂBUS PAKETİ ----------------
    { id: 26, kat: "pak", ad: "Kâbus", sn: "~25 sn", ac: "Körlük + bulantı + yavaşlama + kalp + fısıltı + 'KÂBUS'.", f: function (c, op, h, y) { efektVer(h, "blindness", tk(6, y), 0); efektVer(h, "nausea", tk(12, y), 0); efektVer(h, "slowness", tk(10, y), 1); baslik(h, "§4§lKÂBUS", "§7Uyanamıyorsun..."); ses(c, h, "ambient.cave", 1.0, 0.8, 0, 0); dongu(c, h, "kalp", 15, y); dongu(c, h, "fisilti", 25, y); } },
    { id: 27, kat: "pak", ad: "Takip Ediliyorsun", sn: "~15 sn", ac: "Adım sesleri + kalp + 'izleniyorsun'.", f: function (c, op, h, y) { try { h.send("§8§oBiri seni izliyor..."); } catch (e) {} dongu(c, h, "adim", 15, y); dongu(c, h, "kalp", 15, y); } },
    { id: 28, kat: "pak", ad: "Paranormal Gece", sn: "~20 sn", ac: "Kapı + mağara + çığlık + sis + titreyen ışık.", f: function (c, op, h, y) { sesRastgele(c, h, "block.wooden_door.open", 1.0, 0.6, 5); ses(c, h, "ambient.cave", 1.0, 1.0, 0, 0); sesRastgele(c, h, "entity.ghast.scream", 0.6, 0.5, 14); parcacik(c, h, "smoke", 40, 1.2, 1.0, 0.02); dongu(c, h, "flas", 20, y); dongu(c, h, "fisilti", 25, y); } },
    { id: 34, kat: "pak", ad: "Sohbet Eden Yabancı", sn: "~24 sn", ac: "Rastgele biri katılır, seninle konuşur, korkunç şeyler söyler ve ayrılır.", f: function (c, op, h, y) {
        var botAd = rastgeleDiger(c, h, op);
        if (botAd === "Bilinmeyen") botAd = "Oyuncu_" + Math.floor(Math.random() * 99);
        var msj = ["§f[" + botAd + "] §7merhaba, sen misin?", "§f[" + botAd + "] §7az önce seni gördüm...", "§f[" + botAd + "] §7bana neden bakmıyorsun?", "§4[" + botAd + "] §carkanda duruyorum", "§4[" + botAd + "] §cdön ve bak", "§4[" + botAd + "] §4kaçamazsın"];
        try { h.send("§e" + botAd + " sunucuya katıldı"); } catch (e) {}
        ses(c, h, "entity.player.levelup", 0.8, 1.0, 0, 0);
        isEkle(c, h.getName(), "sohbet", 24, { msj: msj, botAd: botAd, aralik: 16 });
    } },
    { id: 35, kat: "pak", ad: "Kendi Kopyaların", sn: "15 sn", ac: "Etrafında Entity 303 tarzı kopyaların belirir.", f: function (c, op, h, y) { isEkle(c, h.getName(), "kopya", 15, { aralik: 8, adet: 6 }); efektVer(h, "nausea", tk(6, y), 0); dongu(c, h, "kalp", 15, y); baslik(h, "§4§lSEN", "§7Hepsi sensin..."); } },
    { id: 36, kat: "pak", ad: "Siyah Sarmal", sn: "15 sn", ac: "Dönen siyah sarmal daralır.", f: function (c, op, h, y) { isEkle(c, h.getName(), "sarmal", 15, { mesafe: 2.5 }); efektVer(h, "blindness", tk(3, y), 0); dongu(c, h, "fisilti", 15, y); } },
    // v1.3: Entity 303 Takibi
    { id: 48, kat: "pak", ad: "Entity 303 Takibi", sn: "~20 sn", ac: "Entity 303 arkanda belirir ve seni takip eder. Işınlanarak yaklaşır, kırmızı gözleri parlar ve 'kaçamazsın' der.", f: function (c, op, h, y) { isEkle(c, h.getName(), "303_takip", 20, { mesafe: 4 }); efektVer(h, "nausea", tk(4, y), 0); dongu(c, h, "kalp", 15, y); baslik(h, "§4§l303", "§c§oSeni buldum"); } }
];

function efektBul(id) { for (var i = 0; i < KORKULAR.length; i++) if (KORKULAR[i].id === id) return KORKULAR[i]; return null; }

function katEfektleri(kat) {
    var a = [];
    for (var i = 0; i < KORKULAR.length; i++) if (KORKULAR[i].kat === kat) a.push(KORKULAR[i]);
    return a;
}

function aktifKat(p) {
    var k = metin(PS(p).getString("kr_kat"));
    for (var i = 0; i < KATEGORILER.length; i++) if (KATEGORILER[i][0] === k) return k;
    return KATEGORILER[0][0];
}

function secilenEfekt(p, kat) {
    var l = katEfektleri(kat);
    var sec = ilkKelime(metin(PS(p).getString("krs_q_efekt")));
    for (var i = 0; i < l.length; i++) if (("#" + l[i].id) === sec) return l[i];
    return l[0];
}

function hedefListesi(c) {
    var l = oyuncular(c), a = [];
    for (var i = 0; i < l.length; i++) a.push(String(l[i].getName()));
    a.sort();
    return a;
}

function secilenOyuncu(c, p) {
    var a = hedefListesiFiltreli(c, p);
    if (a.length === 0) return "";
    var sec = ilkKelime(temizSecim(metin(PS(p).getString("krs_q_oyuncu"))));
    for (var i = 0; i < a.length; i++) if (a[i] === sec) return a[i];
    return a[0];
}

// ---------------------------------------------------------------------
//  UYGULAMA
// ---------------------------------------------------------------------
function kayitEkle(c, op, hedef, olay) {
    try {
        var l = jparse(SS(c).getString("kr_kayit"), []);
        l.push({ t: simdi(), op: String(op), h: String(hedef), o: String(olay) });
        while (l.length > AYAR.sonKayit) l.shift();
        SS(c).setString("kr_kayit", JSON.stringify(l));
    } catch (err) {}
}

function sonKayit(c) {
    var l = jparse(SS(c).getString("kr_kayit"), []);
    return l.length > 0 ? l[l.length - 1] : null;
}

function uygula(c, op, h, ef, y) {
    if (h === null || h === undefined) return "Oyuncu çevrimdışı.";
    if (AYAR.korumali.indexOf(lc(h.getName())) >= 0) return h.getName() + " korumalı.";
    try { ef.f(c, op, h, y); }
    catch (err) { return "Efekt hatası: " + kisalt(String(err && err.message ? err.message : err), 60); }
    kayitEkle(c, op.getName(), h.getName(), ef.ad + " (" + YOG_AD[y] + ")");
    return "";
}

function herkesOnay(st, kimlik) {
    var n = simdi();
    if (Number(st.getNumber("kr_onay")) > n && metin(st.getString("kr_onay_id")) === kimlik) {
        st.setNumber("kr_onay", 0);
        return false;
    }
    st.setNumber("kr_onay", n + AYAR.onayMs);
    st.setString("kr_onay_id", kimlik);
    return true;
}

function hedefler(c, p, herkes) {
    var a = [];
    if (herkes) {
        var l = oyuncular(c);
        for (var i = 0; i < l.length; i++) if (lc(l[i].getName()) !== lc(p.getName())) a.push(l[i]);
    } else {
        var ad = secilenOyuncu(c, p);
        var h = ad === "" ? null : oyuncuBul(c, ad);
        if (h !== null) a.push(h);
    }
    return a;
}

function uygulaHedeflere(c, p, ef, y, herkes) {
    var st = PS(p);
    var hl = hedefler(c, p, herkes);
    if (hl.length === 0) return herkes ? "§cSenden başka oyuncu yok." : "§cÖnce soldan bir oyuncu seç.";
    if (herkes && herkesOnay(st, "uygula_" + ef.id))
        return "§eBu efekt §lHERKESE §r§e(" + hl.length + " oyuncu) uygulanacak. Onaylamak için " + Math.round(AYAR.onayMs / 1000) + " sn içinde tekrar bas.";
    var ok = 0, son = "";
    for (var i = 0; i < hl.length; i++) {
        var e = uygula(c, p, hl[i], ef, y);
        if (e === "") ok++; else son = e;
    }
    if (ok === 0) return "§c" + son;
    return "§a" + ef.ad + " uygulandı: " + (herkes ? ok + " oyuncu" : hl[0].getName()) + " (" + YOG_AD[y] + ")";
}

function sakinlestir(c, h) {
    efektleriKaldir(h);
    isTemizle(c, h.getName());
    karaEntityTemizle(c, h);
}

function aksiyon(c, p, id) {
    var st = PS(p);
    var y = yogunluk(p);
    var herkes = Number(st.getNumber("kr_herkes")) === 1;

    if (id === "a_yenile") return "§7Oyuncu listesi yenilendi.";
    if (id === "a_yakin") {
        var yk = Number(st.getNumber("kr_yakin")) === 1 ? 0 : 1;
        st.setNumber("kr_yakin", yk);
        return yk === 1 ? "§7Sadece 20 blok yakındaki oyuncular gösteriliyor." : "§7Tüm oyuncular gösteriliyor.";
    }
    if (id === "a_yog") { st.setNumber("kr_yog", (y % 3) + 1); return "§7Yoğunluk: " + YOG_AD[(y % 3) + 1]; }
    if (id === "a_hedef") { st.setNumber("kr_herkes", herkes ? 0 : 1); return herkes ? "§7Hedef: seçili oyuncu." : "§eHedef: HERKES. Onay istenecek."; }
    if (id === "a_uygula") {
        var ef = secilenEfekt(p, aktifKat(p));
        if (ef === null || ef === undefined) return "§cEfekt seçilmedi.";
        return uygulaHedeflere(c, p, ef, y, herkes);
    }
    if (id === "a_rastgele") {
        var ef2 = KORKULAR[Math.floor(Math.random() * KORKULAR.length)];
        return uygulaHedeflere(c, p, ef2, y, herkes);
    }
    if (id === "a_temizle") {
        var hl = hedefler(c, p, herkes);
        if (hl.length === 0) return "§cÖnce soldan bir oyuncu seç.";
        for (var i = 0; i < hl.length; i++) sakinlestir(c, hl[i]);
        kayitEkle(c, p.getName(), herkes ? "(herkes)" : hl[0].getName(), "Sakinleştirildi");
        return "§aEfektler ve döngüler temizlendi" + (herkes ? " (herkes)." : ": " + hl[0].getName());
    }
    return "§cBilinmeyen işlem: " + id;
}

// ---------------------------------------------------------------------
//  ARAYÜZ (GUI AYNI — sadece yeni kategori sekmesi eklendi)
// ---------------------------------------------------------------------
function yer(k, x, y, w, h) {
    k.rxy(0.5, 0.5).rx(0.5, x + w / 2 - W / 2).ry(0.5, y + h / 2 - H / 2).wh(w, h).anchor(0.5, 0.5);
    return k;
}

function etiket(B, t, x, y, w, renk) {
    var l = B.ui.label(t);
    yer(l, x, y, w, 12);
    l.color(renk === undefined ? C_SOLUK : renk).labelAnchor(0, 0.5);
    return l;
}

function yazi(B, t, x, y, w, h) {
    var l = B.ui.text(t);
    yer(l, x, y, w, h);
    l.color(C_YAZI);
    return l;
}

function dugme(B, t, id, x, y, w, h, rgb, ipucu) {
    var b = B.ui.button(t).id(id);
    yer(b, x, y, w, h);
    if (rgb !== undefined && rgb !== null) b.background(rgb);
    if (ipucu) b.tooltip(ipucu, 1);
    return b;
}

function kart(B, x, y, w, h, baslikYazi, vurgu) {
    var v = vurgu === undefined ? C_MOR : vurgu;
    B.g.rect(x, y, w, h, argb(C_KART, 255));
    B.g.rect(x, y, 2, h, argb(v, 255));
    if (baslikYazi) B.g.text(baslikYazi, x + 8, y + 4, argb(v, 255));
}

function secimListe(B, id, vals, x, y, w, h) {
    var sec = ilkKelime(metin(PS(B.p).getString("krs_" + id)));
    var idx = 0;
    for (var i = 0; i < vals.length; i++) if (ilkKelime(vals[i]) === sec) idx = i;
    var l = B.ui.stringList(vals.length > 0 ? vals : ["(boş)"], idx).id(id);
    yer(l, x, y, w, h);
    l.background();
    return vals.length > 0 ? idx : -1;
}

function cerceve(B) {
    var g = B.ui.graphics();
    yer(g, 0, 0, W, H);
    B.g = g;
    g.shadow(8, 8, W - 16, H - 16, argb(0, 175), argb(0, 0), 12);
    g.rect(0, 0, W, H, argb(C_ARKA, 248));
    g.gradient(0, 0, W, 28, argb(0x4a0d0d, 255), argb(0x0d0a22, 255));
    g.rect(0, 28, W, 1, argb(C_KIRMIZI, 255));
    g.rect(0, H - 22, W, 22, argb(0x06040c, 255));
    g.rect(0, H - 22, W, 1, argb(C_CIZGI, 255));
    g.text("KÂBUS PANELİ", 12, 10, argb(C_KIRMIZI, 255));
    g.text("Korku Yönetimi", 100, 10, argb(C_SOLUK, 255));
}

function ustAltCiz(B) {
    var k = B.ui.icon("close").id("kapat");
    yer(k, W - 25, 4, 20, 20);
    k.tooltip("Kapat", 0);
    var msg = metin(PS(B.p).getString("kr_msg"));
    PS(B.p).setString("kr_msg", "");
    etiket(B, msg === "" ? "§8Hazır." : msg, 8, H - 17, W - 16, C_YAZI);
}

function ekranPanel(B) {
    var c = B.c, p = B.p, st = PS(p);
    var kat = aktifKat(p);
    var y = yogunluk(p);
    var herkes = Number(st.getNumber("kr_herkes")) === 1;
    var oyuncuAd = secilenOyuncu(c, p);

    var yakinMod = Number(st.getNumber("kr_yakin")) === 1;
    var adlar = hedefListesiFiltreli(c, p);
    var vals = [];
    for (var i = 0; i < adlar.length; i++) {
        var ad2 = adlar[i];
        var oy2 = oyuncuBul(c, ad2);
        var yakin2 = oy2 !== null && lc(ad2) !== lc(p.getName()) && yakinMi(oy2, p, 20);
        var etiket2 = (!yakinMod && yakin2 ? "★ " : "") + ad2 + (lc(ad2) === lc(p.getName()) ? " (sen)" : "");
        vals.push(etiket2);
    }

    kart(B, 8, 36, 150, 208, "OYUNCULAR (" + adlar.length + ")", C_CYAN);
    secimListe(B, "q_oyuncu", vals, 12, 52, 142, 170);
    dugme(B, "Yenile", "a_yenile", 12, 226, 58, 16, C_DUGME, "Oyuncu listesini günceller");
    dugme(B, yakinMod ? "Yakın:20 ✓" : "Yakın:20", "a_yakin", 74, 226, 80, 16, yakinMod ? C_KIRMIZI : C_DUGME, "Sadece 20 blok yakındakiler");

    var x = 164;
    for (var k = 0; k < KATEGORILER.length; k++) {
        var w = 12 + KATEGORILER[k][1].length * 4.5; // biraz daralttık ki sığsın
        dugme(B, KATEGORILER[k][1], "kat_" + KATEGORILER[k][0], x, 34, w, 16, kat === KATEGORILER[k][0] ? C_KAN : C_DUGME);
        x += w + 3;
    }

    var el = katEfektleri(kat);
    var ev = [];
    for (var j = 0; j < el.length; j++) ev.push("#" + el[j].id + " " + el[j].ad);

    kart(B, 164, 54, 142, 120, "EFEKTLER", C_TURUNCU);
    secimListe(B, "q_efekt", ev, 168, 68, 134, 102);

    var ef = secilenEfekt(p, kat);
    kart(B, 310, 54, 152, 120, "NE İŞE YARAR?", C_ALTIN);
    if (ef !== null && ef !== undefined)
        yazi(B, "§6" + ef.ad + "\n§8Süre: §f" + ef.sn + " §8• §d" + YOG_AD[y] + "\n\n§f" + ef.ac, 318, 68, 140, 104);

    kart(B, 164, 178, 298, 66, "UYGULA  >  " + (herkes ? "HERKES" : (oyuncuAd === "" ? "-" : oyuncuAd)), C_KIRMIZI);
    dugme(B, "Yoğunluk: " + YOG_AD[y], "a_yog", 172, 192, 94, 16, y === 1 ? C_DUGME : (y === 2 ? C_TURUNCU : C_KIRMIZI), "Süreleri kısaltır/uzatır");
    dugme(B, herkes ? "Hedef: HERKES" : "Hedef: Seçili", "a_hedef", 270, 192, 100, 16, herkes ? C_KIRMIZI : C_DUGME, "Herkese uygulamak için aç");
    dugme(B, "Rastgele Korku", "a_rastgele", 374, 192, 82, 16, C_MOR, "Rastgele efekt");
    dugme(B, "UYGULA", "a_uygula", 172, 212, 176, 18, C_KAN, "Seçili efekti hedefe gönderir");
    dugme(B, "Sakinleştir", "a_temizle", 352, 212, 104, 18, C_YESIL, "Tüm efektleri ve döngüleri kapatır");

    var sk = sonKayit(c);
    etiket(B, sk === null ? "§8Henüz uygulama yok." : "§8Son: §f" + kisalt(sk.op + " > " + sk.h + ": " + sk.o, 40) + " §8(" + once(sk.t) + ")", 172, 232, 286, C_YAZI);
}

function arayuzAc(c) {
    var p = c.getSubject();
    var B = { c: c, p: p, ui: null, g: null };
    B.ui = mappet.createUI(c, "krH").background();
    cerceve(B);
    ustAltCiz(B);
    ekranPanel(B);
    p.openUI(B.ui, true);
}

// ---------------------------------------------------------------------
//  İŞLEM YÖNLENDİRİCİ
// ---------------------------------------------------------------------
function krH(c) { try { krH_ic(c); } catch (err) { hataGoster(c, "handler", err); } }

function krH_ic(c) {
    var p = c.getSubject();
    var ctx = p.getUIContext();
    if (ctx === null || ctx === undefined) return;
    if (ctx.isClosed()) return;

    var st = PS(p);
    var son = String(ctx.getLast());
    var data = ctx.getData();
    var ks = [];
    try { ks = Java.from(data.keys()); } catch (err) { ks = []; }

    for (var i = 0; i < ks.length; i++) {
        var k = String(ks[i]);
        if (k.indexOf("q_") === 0) st.setString("krs_" + k, String(data.getString(k)));
    }

    if (!sahipMi(p)) { p.closeUI(); return; }
    if (son === "kapat") { p.closeUI(); return; }

    if (son.indexOf("kat_") === 0) st.setString("kr_kat", son.substring(4));
    else if (son.indexOf("q_") === 0) { /* seçim kaydedildi */ }
    else if (son.indexOf("a_") === 0) {
        var sonuc = "";
        try { sonuc = aksiyon(c, p, son); }
        catch (err2) { sonuc = "§cİşlem hatası: " + kisalt(String(err2 && err2.message ? err2.message : err2), 70); }
        st.setString("kr_msg", sonuc);
    }
    else return;

    arayuzAc(c);
}

// =====================================================================
//   GİRİŞ NOKTALARI
// =====================================================================
function main(c) {
    try {
        var p = c.getSubject();
        if (p === null || p === undefined || !p.isPlayer()) return;
        if (!sahipMi(p)) { bilgi(p, "Kâbus Paneli'ni sadece " + SAHIPLER.join(", ") + " kullanabilir."); return; }
        arayuzAc(c);
    } catch (err) { hataGoster(c, "main", err); }
}

function krAcil(c) {
    try {
        var ps = oyuncular(c);
        isTemizle(c, null);
        for (var i = 0; i < ps.length; i++) {
            efektleriKaldir(ps[i]);
            karaEntityTemizle(c, ps[i]);
        }
        c.getSubject().send("§a[Kâbus] " + ps.length + " oyuncudaki tüm efektler, döngüler ve gölgeler temizlendi.");
    } catch (err) { hataGoster(c, "acil", err); }
}