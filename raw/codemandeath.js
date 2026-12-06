// =====================================================================
//  OLUM HAPSI SISTEMI v2 (Mappet 1.12.2)
// ---------------------------------------------------------------------
//  Fonksiyonlar:
//   main    -> player_death   : oleni hapse atar (her olum +1 dk, max 10)
//   giris   -> player_login   : cikis yapip donen oyuncunun hapsini surdurur
//   cikis   -> player_logout  : kalan sureyi kaydeder
//   iptal   -> hapisten cikarir (sayac bozulmaz)
//   reset   -> oyuncunun sayacini ve hapsini sifirlar
//   resetall-> cevrimici herkesin sayacini ve hapsini sifirlar
// ---------------------------------------------------------------------
//  v1'e gore duzeltilenler:
//   - Sure sadece oyuncu cevrimiciyken akar; cikis/restart hapsi bitirmez
//     (eskiden cikis yapan oyuncu 1000 blok yukarida kor kaliyordu).
//   - Donuste dusme hasari sifirlaniyor (eskiden 10 dk boyunca biriken
//     dusme mesafesi yere inince oyuncuyu tekrar oldurebiliyordu).
//   - Hapisteyken tekrar olmek donus noktasini hapis konumuna cevirmiyor.
//   - Lav / bosluk / boguluma gibi olumlerde olum yerine degil dogma
//     noktasina donuluyor (tekrar tekrar olme dongusu engellendi).
//   - Her 2 tick'te calisan 'tp' + 'effect' komutlari kaldirildi; Mappet
//     API (setPosition / applyPotion / sendTitle) kullaniliyor, oyuncu
//     sadece hapis noktasindan kayarsa isinlaniyor.
//   - resetall calismiyordu (getPlayers yok -> getAllPlayers).
//   - Veriler sunucu state'inde (Mohist'te oyuncu state'i kaybolabiliyor).
// =====================================================================
 
var HAPIS_CFG = {
    yukseklikFarki: 1000,   // Oldugu yerin kac blok ustune alinsin
    baslangicDakika: 1,     // 1. olum: 1 dk
    eklenenDakika: 1,       // Her olumde +1 dk
    maksimumDakika: 10,     // En fazla 10 dk
    korlukAmplifier: 1,
    kilitKontrolTick: 2,    // Konum kilidi kontrol araligi (tick)
    kayitTick: 200,         // Kalan sure kac tick'te bir kaydedilsin (10 sn)
    titleGoster: true,
    gtaGecisEfekti: true,
    // Bu sebeplerle olunce olum yerine dogma noktasina donulur
    guvensizOlum: ["lava", "outOfWorld", "inWall", "drown", "hotFloor", "inFire", "onFire", "cactus"]
};
 
// Oyuncu durum anahtarlari (eski surumle ayni isimler korunuyor)
var S_SAYI = "olum_hapis_sayisi";   // string: kac kez hapse girdi
var S_BITIS = "olum_hapis_bitis";   // eski surum: bitis zamani (ms) - sadece okunur/temizlenir
var S_KALAN = "olum_hapis_kalan";   // string: kalan ms
var S_DON = "olum_hapis_don";       // string: "x,y,z,boyut" donus noktasi
var S_DAKIKA = "olum_hapis_dakika"; // string: bu hapsin toplam dakikasi
 
var AKTIF = {}; // ad -> { kimlik, kalanMs, son, adim, ... }
 
// =====================================================================
//  YARDIMCILAR
// =====================================================================
function oyuncuAl(c) {
    try {
        var s = c.getSubject();
        if (s && s.isPlayer()) return s;
    } catch (e) {}
    return null;
}
function ad(p) { try { return String(p.getName()); } catch (e) { return ""; } }
function sunucu(c) { try { return c.getServer(); } catch (e) { return null; } }
 
// Mohist sunucuda oyuncu state'leri boyut degisiminde/olumde kaybolabildigi
// icin veriler SUNUCU state'inde "<anahtar>_<uuid>" olarak tutulur.
// Eski surumden kalan oyuncu state'i sadece okunur (gecis).
var SS = null;
function ssAl(c) { try { var s = c.getServer().getStates(); if (s) SS = s; } catch (e) {} return SS; }
function uuid(p) { try { return String(p.getUniqueId()); } catch (e) { return ad(p); } }
function sGet(p, k) {
    var key = k + "_" + uuid(p);
    try { if (SS && SS.has(key)) return String(SS.getString(key)); } catch (e) {}
    try { var st = p.getStates(); if (st.has(k)) return String(st.getString(k)); } catch (e2) {}
    return "";
}
function sNum(p, k) {
    var v = Number(sGet(p, k));
    return isNaN(v) ? 0 : v;
}
function sSet(p, k, v) {
    var key = k + "_" + uuid(p);
    try { if (SS && (!SS.has(key) || String(SS.getString(key)) !== String(v))) SS.setString(key, String(v)); } catch (e) {}
}
 
function sureYazi(sn) {
    var t = Math.max(0, Math.ceil(sn));
    var dk = Math.floor(t / 60), s = t % 60;
    return (dk < 10 ? "0" : "") + dk + ":" + (s < 10 ? "0" : "") + s;
}
 
var KORLUK = null;
function korluk() {
    if (!KORLUK) { try { KORLUK = mappet.getPotion("blindness"); } catch (e) {} }
    return KORLUK;
}
function korlukVer(p, sn) {
    var pt = korluk();
    if (!pt) return;
    try { p.applyPotion(pt, Math.max(40, Math.ceil(sn) * 20 + 40), HAPIS_CFG.korlukAmplifier, false); } catch (e) {}
}
function korlukKaldir(p) {
    var pt = korluk();
    if (!pt) return;
    try { if (p.hasPotion(pt)) p.removePotion(pt); } catch (e) {}
}
 
function canliMi(p) { try { return p.getHp() > 0; } catch (e) { return true; } }
function boyut(p) { try { return Number(p.getDimension()); } catch (e) { return 0; } }
 
function isinla(p, x, y, z, dim) {
    try { if (dim !== undefined && dim !== null && boyut(p) !== dim) p.setDimension(dim); } catch (e0) {}
    try { p.setPosition(x, y, z); } catch (e1) {
        try { p.executeCommand("tp @s " + x.toFixed(2) + " " + y.toFixed(2) + " " + z.toFixed(2)); } catch (e2) {}
    }
    try { p.setMotion(0, 0, 0); } catch (e3) {}
    try { p.setFallDistance(0); } catch (e4) {}
}
 
function titleGonder(p, dakika, kalanSn) {
    if (!HAPIS_CFG.titleGoster) return;
    try {
        p.sendTitleDurations(0, 30, 10);
        p.sendSubtitle("§cKalan Sure: " + sureYazi(kalanSn));
        p.sendTitle("§4§lOldugunuz icin " + dakika + " dk hapistesiniz");
    } catch (e) {}
}
function titleTemizle(p) {
    try { p.sendTitleDurations(0, 1, 0); p.sendTitle(" "); p.sendSubtitle(" "); } catch (e) {}
}
 
function gecisEfekti(p, x, y, z) {
    if (!HAPIS_CFG.gtaGecisEfekti) return;
    try {
        p.playSound("minecraft:entity.endermen.teleport", "master", x, y, z, 1.0, 0.85);
        p.playSound("minecraft:block.portal.travel", "master", x, y, z, 0.35, 1.35);
        p.sendTitleDurations(3, 15, 8);
        p.sendSubtitle("§7Konuma gecis yapiliyor...");
        p.sendTitle(" ");
    } catch (e) {}
    try {
        var w = p.getWorld(), pt = mappet.getParticleType("portal");
        if (w && pt) w.spawnParticles(pt, true, x, y + 1.0, z, 24, 0.5, 0.7, 0.5, 0.08);
    } catch (e2) {}
}
 
// "x,y,z,boyut" <-> nesne
function donOku(p) {
    var s = sGet(p, S_DON);
    if (!s) return null;
    var a = s.split(",");
    if (a.length < 3) return null;
    var o = { x: Number(a[0]), y: Number(a[1]), z: Number(a[2]), dim: a.length > 3 ? Number(a[3]) : 0 };
    if (isNaN(o.x) || isNaN(o.y) || isNaN(o.z)) return null;
    if (isNaN(o.dim)) o.dim = 0;
    return o;
}
function donYaz(p, o) {
    sSet(p, S_DON, o ? (o.x.toFixed(2) + "," + o.y.toFixed(2) + "," + o.z.toFixed(2) + "," + o.dim) : "");
}
 
// =====================================================================
//  HAPIS DONGUSU
// =====================================================================
function hapsiBaslat(c, p, kalanMs, dakika) {
    var oyuncu = ad(p);
    if (!oyuncu) return;
    var don = donOku(p);
    var h = {
        kimlik: Date.now() + Math.random(),
        kalanMs: kalanMs,
        son: Date.now(),
        dakika: dakika,
        adim: 0,
        don: don,
        hx: don ? don.x : 0,
        hy: (don ? don.y : 64) + HAPIS_CFG.yukseklikFarki,
        hz: don ? don.z : 0,
        hdim: don ? don.dim : boyut(p),
        dogmaKaydedildi: false
    };
    AKTIF[oyuncu] = h;
    sSet(p, S_KALAN, Math.ceil(kalanMs));
    sSet(p, S_DAKIKA, dakika);
    dongu(c, oyuncu, h.kimlik);
}
 
function dongu(c, oyuncu, kimlik) {
    try {
        c.scheduleScript(HAPIS_CFG.kilitKontrolTick, function (ev) { adim(ev, oyuncu, kimlik); });
    } catch (e) {
        delete AKTIF[oyuncu];
    }
}
 
function adim(c, oyuncu, kimlik) {
    ssAl(c);
    var h = AKTIF[oyuncu];
    if (!h || h.kimlik !== kimlik) return;
 
    var srv = sunucu(c), p = null;
    try { p = srv.getPlayer(oyuncu); } catch (e) {}
    if (!p) {
        // Oyuncu cikti: sure durur, giris'te kaldigi yerden devam eder.
        delete AKTIF[oyuncu];
        return;
    }
 
    var simdi = Date.now();
    var fark = Math.min(1000, Math.max(0, simdi - h.son)); // lag / saat atlamasina karsi sinirli
    h.son = simdi;
 
    if (!canliMi(p)) {
        // Olum ekraninda: sure akar ama isinlama yapilmaz.
        h.kalanMs -= fark;
        dongu(c, oyuncu, kimlik);
        return;
    }
 
    if (!h.dogmaKaydedildi) {
        // Dogma noktasi: guvensiz olumlerde donus yeri olarak kullanilir.
        h.dogmaKaydedildi = true;
        var dp = p.getPosition();
        h.dogma = { x: Number(dp.x), y: Number(dp.y), z: Number(dp.z), dim: boyut(p) };
        if (!h.don || h.don.guvensiz) {
            h.don = h.dogma;
            donYaz(p, h.don);
        }
    }
 
    h.kalanMs -= fark;
    var kalanSn = h.kalanMs / 1000;
    if (h.kalanMs <= 0) {
        serbestBirak(p, h);
        return;
    }
 
    // Konum kilidi: sadece kaydiysa isinla
    var pos = p.getPosition();
    var dx = Number(pos.x) - h.hx, dy = Number(pos.y) - h.hy, dz = Number(pos.z) - h.hz;
    if (boyut(p) !== h.hdim || dx * dx + dy * dy + dz * dz > 0.09) {
        isinla(p, h.hx, h.hy, h.hz, h.hdim);
    } else {
        try { p.setMotion(0, 0, 0); p.setFallDistance(0); } catch (eM) {}
    }
 
    // Korluk: sut icilirse geri ver (saniyede bir kontrol)
    if (h.adim % 10 === 0) {
        var pt = korluk();
        try { if (pt && !p.hasPotion(pt)) korlukVer(p, kalanSn); } catch (eK) {}
        titleGonder(p, h.dakika, kalanSn);
    }
    if (h.adim % Math.max(1, Math.round(HAPIS_CFG.kayitTick / HAPIS_CFG.kilitKontrolTick)) === 0) {
        sSet(p, S_KALAN, Math.ceil(h.kalanMs));
    }
 
    h.adim++;
    dongu(c, oyuncu, kimlik);
}
 
function serbestBirak(p, h) {
    var oyuncu = ad(p);
    if (oyuncu) delete AKTIF[oyuncu];
    sSet(p, S_KALAN, "0");
    sSet(p, S_BITIS, "0");
    korlukKaldir(p);
 
    var don = (h && h.don) || donOku(p);
    if (don && h && h.don && h.don.guvensiz && h.dogma) don = h.dogma;
    donYaz(p, null);
    if (don) {
        var y = Math.max(1, don.y);
        isinla(p, don.x, y, don.z, don.dim);
        gecisEfekti(p, don.x, y, don.z);
    } else {
        try { p.setFallDistance(0); } catch (e) {}
        titleTemizle(p);
    }
}
 
// =====================================================================
//  GIRIS NOKTALARI
// =====================================================================
function main(c) {
    ssAl(c);
    var p = oyuncuAl(c);
    if (!p) return;
    var oyuncu = ad(p);
    if (!oyuncu) return;
 
    // Zaten hapisteyken olduyse: yeni ceza yok, donus noktasi korunur.
    if (AKTIF[oyuncu] || sNum(p, S_KALAN) > 0) {
        if (!AKTIF[oyuncu]) hapsiBaslat(c, p, sNum(p, S_KALAN), sNum(p, S_DAKIKA) || 1);
        return;
    }
 
    var sayi = Math.max(0, Math.floor(sNum(p, S_SAYI))) + 1;
    sSet(p, S_SAYI, sayi);
    var dakika = Math.min(HAPIS_CFG.maksimumDakika,
        Math.max(1, HAPIS_CFG.baslangicDakika + (sayi - 1) * HAPIS_CFG.eklenenDakika));
 
    var pos = p.getPosition();
    var tip = "";
    try { tip = String(c.getValue("damageType") || ""); } catch (eT) {}
    var don = { x: Number(pos.x), y: Number(pos.y), z: Number(pos.z), dim: boyut(p) };
    if (isNaN(don.x) || isNaN(don.y) || isNaN(don.z)) don = null;
    var guvensiz = !don || don.y < 1 || HAPIS_CFG.guvensizOlum.indexOf(tip) >= 0;
    donYaz(p, don);
 
    hapsiBaslat(c, p, dakika * 60 * 1000, dakika);
    if (guvensiz && AKTIF[oyuncu]) {
        if (AKTIF[oyuncu].don) AKTIF[oyuncu].don.guvensiz = true;
        else AKTIF[oyuncu].don = { guvensiz: true };
    }
    korlukVer(p, dakika * 60);
    titleGonder(p, dakika, dakika * 60);
}
 
function giris(c) {
    ssAl(c);
    var p = oyuncuAl(c);
    if (!p) return;
    var oyuncu = ad(p);
    if (!oyuncu || AKTIF[oyuncu]) return;
 
    var kalan = sNum(p, S_KALAN);
    if (!(kalan > 0)) {
        // Eski surumden kalan hapis (bitis zamani ile)
        var bitis = sNum(p, S_BITIS);
        if (bitis > 0) {
            kalan = bitis - Date.now();
            sSet(p, S_BITIS, "0");
            if (!(kalan > 0)) { serbestBirak(p, null); return; }
        }
    }
    if (kalan > 0) {
        hapsiBaslat(c, p, kalan, sNum(p, S_DAKIKA) || Math.ceil(kalan / 60000));
        korlukVer(p, kalan / 1000);
    }
}
 
function cikis(c) {
    ssAl(c);
    var p = oyuncuAl(c);
    if (!p) return;
    var h = AKTIF[ad(p)];
    if (h) {
        sSet(p, S_KALAN, Math.max(1, Math.ceil(h.kalanMs)));
        delete AKTIF[ad(p)];
    }
}
 
function iptal(c) {
    ssAl(c);
    var p = oyuncuAl(c);
    if (!p) return;
    serbestBirak(p, AKTIF[ad(p)] || null);
}
 
function sifirla(p) {
    var h = AKTIF[ad(p)] || null;
    sSet(p, S_SAYI, "0");
    serbestBirak(p, h);
    if (!h) titleTemizle(p);
}
 
function reset(c) {
    ssAl(c);
    var p = oyuncuAl(c);
    if (p) sifirla(p);
}
 
function resetall(c) {
    ssAl(c);
    var srv = sunucu(c);
    if (!srv) return;
    var liste = srv.getAllPlayers();
    for (var i = 0; i < liste.size(); i++) {
        try { sifirla(liste.get(i)); } catch (e) {}
    }
    AKTIF = {};
}
 