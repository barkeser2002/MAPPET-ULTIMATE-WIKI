// =====================================================================
//   SOLDIER BOY - NUKLEER ENERJI SALINIMI + BILESIK V'YI YOK ETME  (Mappet Script)  v1.0
//
//   1) RADYASYON DEPOSU : gogsunde radyasyon biriktirirsin (SARJ). Geiger sayaci hizlanir, gogsun parlar.
//   2) NUKLEER SALINIM  : depolanan radyasyonu gogsunden devasa bir PATLAMA DALGASI olarak salar:
//                         implozyon -> beyaz flas -> genisleyen sok dalgasi -> MANTAR BULUTU -> radyoaktif serpinti.
//                         Dalga cevresindeki canlilari savurur, yakar, radyasyonla zehirler ve BINALARI YERLE BIR EDER
//                         (silindirik yikim + krater; bolge korumasi ve ac/kapat ayari var).
//   3) BILESIK V YOK ETME (GUC SIFIRLAMA): dalga SUPERLERE degince kanlarindaki Bilesik V yanar:
//                         guclerinin kalici olarak elinden alinir, siradan insana donusurler.
//                         (yoneticiler "Superler" sekmesinden geri verebilir)
//
//   NASIL "GUC ALINIR"? Her sup er icin su isaretler konur:  cv_yok = 1  (kalici)
//     - Diger Leetha/Knull/Zihin Tasi/Necroplasm/Kaos/Energy Beam scriptleri bu isareti gorunce
//       "yetkin yok" der (bu scriptler guncellendi). Kendi eski scriptlerin icin AYAR.ekKomutlar kullan.
//     - AYAR.gucAnahtarlari listesindeki state'ler (enerji, aura, ...) sifirlanir.
//     - Pozitif iksir etkileri temizlenir (hiz, guc, yenilenme ...).
//
//   Script adi Mappet panelinde "soldier_boy" olmali (sonuna .js yazma).
//
//   BAGLANTILAR (Mappet esya olaylari / tuslar)
//   --------------------------------------
//   main        -> GUI (reaktor, superler, ayarlar, rehber)
//   sarj        -> radyasyon sarjini baslat / durdur
//   patlama     -> NUKLEER SALINIM (depo en az %20 dolu olmali)
//   sbGiris / sbCikis -> oyuncu girisi / cikisi tetikleyicileri
//   sbAcil      -> yonetici: suren patlamayi keser (guc alinanlari geri VERMEZ)
//
//   UYARI: yikim ayari AKTIFKEN gercek bloklar silinir. korumaBolgeleri'ni doldur, yedek al!
// =====================================================================

var AYAR = {
    sahipler: [],            // gucu kullanabilecekler (kucuk harf). Bos = esyaya sahip herkes. DOLDUR!
    yoneticiler: [],         // "Bilesik V geri ver" / super isaretleme yetkisi. Bos = sahipler
    korumali: [],            // patlamadan etkilenmeyecek oyuncular (kucuk harf)
    dongu: 2,                // dongu araligi (tick)
    sarjHizi: 18,            // saniyede dolan radyasyon (%)
    pasifSarj: 0.5,          // bosta saniyede dolan radyasyon (%) ...
    pasifTavan: 40,          // ... bu seviyeye kadar
    minPatlama: 20,          // en az bu kadar sarj gerekir (%)
    bekleMs: 20000,          // iki salinim arasi bekleme
    yaricap: [0, 18, 30, 48],        // guc seviyesi: taktik, standart, nukleer (blok)
    hasar: [0, 40, 80, 150],         // merkezdeki en yuksek hasar (HP), sarj oranina gore olceklenir
    yikimYukseklik: [0, 22, 32, 45], // zeminden yukari silinen yukseklik
    yikimDerinlik: 2,        // zeminin altina silinen derinlik
    kraterDerinlik: [0, 5, 8, 12],
    korumaBolgeleri: [],     // yikimdan korunan alanlar: [[x1, z1, x2, z2], ...]
    fallout: 400,            // serpinti suresi (tick)
    yikimKomutSayisi: 70,    // bir dongu adiminda calistirilacak en fazla /fill
    // BILESIK V: super sayilma ve guc silme
    gucAnahtarlari: ["zt_e", "zt_sel", "kn_e", "lt_e", "hs_e", "zk_st_adet", "ts_t_zihin", "eb_e", "sari_gozler", "immun_on"],
    sifirlanacak: ["zt_on", "zt_sk", "zt_e", "zt_sel", "kn_on", "kn_e", "lt_on", "lt_e", "hs_on", "hs_e", "zk_on", "zk_cd",
        "ts_t_zihin", "ts_t_zaman", "ts_t_uzay", "ts_t_gercek", "ts_t_guc", "ts_t_ruh", "eb_e", "eb_sk", "immun_on"],
    pozitifEfektler: ["speed", "strength", "jump_boost", "resistance", "regeneration", "haste", "night_vision", "invisibility", "fire_resistance", "water_breathing", "absorption", "health_boost"],
    ekKomutlar: [],          // guc silinince calisacak komutlar, ornek: "clear {player} mod:esya", "tag {player} remove super"
    geriKomutlar: [],        // guc geri verilince calisacak komutlar
    morphSifirla: false,     // guc silinince morph'u da kaldir
    yaratici: false
};

var SS = "\u00a7";

var BEYAZ = [1.0, 1.0, 1.0];
var SARI = [1.0, 0.9, 0.25];
var TURUNCU = [1.0, 0.5, 0.08];
var KIRMIZI = [0.95, 0.12, 0.05];
var GRI = [0.42, 0.4, 0.38];
var KOYUGRI = [0.2, 0.19, 0.18];
var YESIL = [0.55, 1.0, 0.2];
var MAVI = [0.25, 0.65, 1.0];
var CYAN = [0.7, 0.95, 1.0];

// ---------------------------------------------------------------------
//  YARDIMCILAR
// ---------------------------------------------------------------------
function simdi() { return new Date().getTime(); }
function lc(s) { return String(s).toLowerCase(); }
function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
function lerp(a, b, t) { return a + (b - a) * t; }
function C(a, rgb) { return (a << 24) | rgb; }
function rnd(a, b) { return a + Math.random() * (b - a); }

function ease(t)
{
    t = clamp(t, 0, 1);

    return t * t * (3 - 2 * t);
}

function trunc(s, n)
{
    s = String(s);

    return s.length > n ? s.substring(0, Math.max(0, n - 1)) + "\u2026" : s;
}

function num(st, k, d) { return st.has(k) ? Number(st.getNumber(k)) : d; }

function str(st, k) { return st.has(k) ? String(st.getString(k)) : ""; }

function liste(l)
{
    var a = [];

    if (l === null || l === undefined) return a;

    for (var i = 0; i < l.size(); i++) a.push(l.get(i));

    return a;
}

function fmtTarih(ts)
{
    var d = new Date(Number(ts));

    return ("0" + d.getDate()).slice(-2) + "." + ("0" + (d.getMonth() + 1)).slice(-2) + " " + ("0" + d.getHours()).slice(-2) + ":" + ("0" + d.getMinutes()).slice(-2);
}

function hataGoster(c, yer, err)
{
    try
    {
        var satir = (err && err.lineNumber !== undefined) ? " (satir " + err.lineNumber + ")" : "";

        c.getSubject().send(SS + "c[Soldier Boy hatasi @" + yer + "] " + SS + "f" + String(err && err.message ? err.message : err) + satir);
    }
    catch (e2) { }
}

function mesaj(p, m)
{
    try { p.sendActionBar(SS + "e\u2622 " + SS + "f" + m); } catch (err) { }
}

function ST(c) { return c.getServer().getStates(); }

function dget(c, key, def)
{
    var st = ST(c);

    if (!st.has(key)) return def;

    try { return JSON.parse(String(st.getString(key))); }
    catch (e) { return def; }
}

function dset(c, key, obj) { ST(c).setString(key, JSON.stringify(obj)); }

function cevrimici(c, ad)
{
    try { return c.getServer().getPlayer(String(ad)); } catch (err) { return null; }
}

function oyuncular(c) { return liste(c.getServer().getAllPlayers()); }

function potion(ad)
{
    try { return mappet.getPotion(ad); } catch (err) { return null; }
}

function efektVer(h, ad, sure, seviye)
{
    try
    {
        var po = potion(ad);

        if (po !== null && po !== undefined && h.isLivingBase()) h.applyPotion(po, sure, seviye, false);
    }
    catch (err) { }
}

function efektAl(h, ad)
{
    try
    {
        var po = potion(ad);

        if (po !== null && po !== undefined) h.removePotion(po);
    }
    catch (err) { }
}

var PT = {};

function ptip(ad)
{
    if (PT[ad] === undefined)
    {
        try { PT[ad] = mappet.getParticleType(ad); } catch (err) { PT[ad] = null; }
    }

    return PT[ad];
}

function par(w, ad, x, y, z, n, dx, dy, dz, hiz)
{
    var t = ptip(ad);

    if (t === null) return;

    try { w.spawnParticles(t, true, x, y, z, n, dx, dy, dz, hiz); } catch (err) { }
}

function toz(w, x, y, z, col)
{
    par(w, "reddust", x, y, z, 0, Math.max(0.001, col[0]), Math.max(0.001, col[1]), Math.max(0.001, col[2]), 1.0);
}

function ses(w, olay, x, y, z, v, ton)
{
    try { w.playSound(olay, x, y, z, v, ton); } catch (err) { }
}

function sesYakin(ps, x, z, menzil, olay, v, ton)
{
    for (var i = 0; i < ps.length; i++)
    {
        try
        {
            var pos = ps[i].getPosition();

            if (Math.sqrt(Math.pow(pos.x - x, 2) + Math.pow(pos.z - z, 2)) <= menzil) ps[i].playSound(olay, pos.x, pos.y, pos.z, v, ton);
        }
        catch (err) { }
    }
}

function baslikYakin(ps, x, z, menzil, baslik, alt, giris, kal, cik)
{
    for (var i = 0; i < ps.length; i++)
    {
        try
        {
            var pos = ps[i].getPosition();

            if (Math.sqrt(Math.pow(pos.x - x, 2) + Math.pow(pos.z - z, 2)) <= menzil)
            {
                ps[i].sendTitleDurations(giris, kal, cik);
                ps[i].sendTitle(baslik);
                ps[i].sendSubtitle(alt);
            }
        }
        catch (err) { }
    }
}

function cvYoksa(p)
{
    try
    {
        var s = p.getStates();

        return s.has("cv_yok") && Number(s.getNumber("cv_yok")) === 1;
    }
    catch (err) { return false; }
}

function kullanabilirMi(p)
{
    if (cvYoksa(p)) return false;

    return AYAR.sahipler.length === 0 || AYAR.sahipler.indexOf(lc(p.getName())) >= 0;
}

function yonetici(p)
{
    if (AYAR.yoneticiler.length > 0) return AYAR.yoneticiler.indexOf(lc(p.getName())) >= 0;

    return AYAR.sahipler.length === 0 || AYAR.sahipler.indexOf(lc(p.getName())) >= 0;
}

function oyuncuAl(c)
{
    var p = c.getSubject();

    if (p === null || p === undefined || !p.isPlayer()) return null;

    return p;
}

function zemin(w, x, y, z)
{
    for (var dy = 0; dy <= 12; dy++)
    {
        var yy = Math.floor(y) - dy;

        try
        {
            if (String(w.getBlock(Math.floor(x), yy, Math.floor(z)).getBlockId()) !== "minecraft:air") return yy + 1;
        }
        catch (err) { return y; }
    }

    return y;
}

// ---------------------------------------------------------------------
//  AYARLAR, RADYASYON DEPOSU
// ---------------------------------------------------------------------
function ayarOku(st)
{
    return {
        guc: clamp(num(st, "sb_s_guc", 2), 1, 3),
        yikim: num(st, "sb_s_yikim", 1) === 1,
        cv: num(st, "sb_s_cv", 1) === 1,
        radz: num(st, "sb_s_radz", 1) === 1,
        fx: clamp(num(st, "sb_s_fx", 2), 1, 3),
        lethal: num(st, "sb_s_lethal", 0) === 1,
        notify: num(st, "sb_s_notify", 1) === 1
    };
}

function sarjDevam(st) { return num(st, "sb_sarj", 0) === 1; }

function dongudeMi(st) { return simdi() - num(st, "sb_hb", 0) < 3000; }

// bosta yavasca dolar (tavana kadar)
function radOku(st)
{
    var r = num(st, "sb_rad", 0);

    if (!dongudeMi(st) && r < AYAR.pasifTavan)
    {
        r = Math.min(AYAR.pasifTavan, r + (simdi() - num(st, "sb_rt", simdi())) / 1000 * AYAR.pasifSarj);
    }

    return r;
}

function radYaz(st, r)
{
    st.setNumber("sb_rad", clamp(r, 0, 100));
    st.setNumber("sb_rt", simdi());
}

function istat(st, k, d) { st.setNumber(k, num(st, k, 0) + d); }

function kuyrukOku(p)
{
    var raw = mappet.get("sb.q." + lc(p.getName()));

    if (raw === null || raw === undefined) return [];

    try { var a = JSON.parse(String(raw)); return (a && a.length !== undefined) ? a : []; }
    catch (err) { return []; }
}

function kuyrukYaz(p, a) { mappet.set("sb.q." + lc(p.getName()), JSON.stringify(a)); }

// ---------------------------------------------------------------------
//  SUPER / BILESIK V
// ---------------------------------------------------------------------
function superMi(h)
{
    try
    {
        if (!h.isPlayer()) return false;

        var s = h.getStates();

        if (s.has("cv_yok") && Number(s.getNumber("cv_yok")) === 1) return false;
        if (s.has("cv_v") && Number(s.getNumber("cv_v")) === 1) return true;

        for (var i = 0; i < AYAR.gucAnahtarlari.length; i++) if (s.has(AYAR.gucAnahtarlari[i])) return true;
    }
    catch (err) { }

    return false;
}

function cvDurum(h)
{
    try
    {
        var s = h.getStates();

        if (s.has("cv_yok") && Number(s.getNumber("cv_yok")) === 1) return "yok";
        if (superMi(h)) return "super";
    }
    catch (err) { }

    return "insan";
}

// kalici guc silme
function bilesikVYak(c, owner, h, ayar, sayac)
{
    var hs = h.getStates();
    var ad = String(h.getName());
    var w = h.getWorld();
    var pos = h.getPosition();
    var i;

    hs.setNumber("cv_yok", 1);
    hs.setNumber("cv_ts", simdi());
    hs.setString("cv_by", String(owner.getName()));

    for (i = 0; i < AYAR.sifirlanacak.length; i++) hs.reset(AYAR.sifirlanacak[i]);

    for (i = 0; i < AYAR.pozitifEfektler.length; i++) efektAl(h, AYAR.pozitifEfektler[i]);

    try { h.unlockPosition(); h.unlockRotation(); } catch (e1) { }

    if (AYAR.morphSifirla) { try { h.setMorph(null); } catch (e2) { } }

    for (i = 0; i < AYAR.ekKomutlar.length; i++)
    {
        try { c.executeCommand("/" + String(AYAR.ekKomutlar[i]).replace(/\{player\}/g, ad)); } catch (e3) { }
    }

    // sok: yenilgi hissi
    efektVer(h, "weakness", 400, 1);
    efektVer(h, "slowness", 100, 1);
    efektVer(h, "nausea", 160, 0);

    // elektrik mavisi bosalma: kandaki Bilesik V yaniyor
    for (i = 0; i < 70; i++)
    {
        var a = rnd(0, Math.PI * 2), r = rnd(0.2, 0.6);

        toz(w, pos.x + Math.cos(a) * r, pos.y + rnd(0, 2), pos.z + Math.sin(a) * r, i % 3 === 0 ? BEYAZ : (i % 2 ? MAVI : CYAN));
    }

    par(w, "crit", pos.x, pos.y + 1, pos.z, 30, 0.5, 0.8, 0.5, 0.6);
    par(w, "smoke", pos.x, pos.y + 1, pos.z, 16, 0.4, 0.7, 0.4, 0.05);
    ses(w, "minecraft:entity.lightning.impact", pos.x, pos.y, pos.z, 0.7, 1.6);
    ses(w, "minecraft:entity.wither.hurt", pos.x, pos.y, pos.z, 0.9, 0.6);

    if (ayar.notify)
    {
        try
        {
            h.sendTitleDurations(10, 100, 40);
            h.sendTitle(SS + "9" + SS + "lB\u0130LE\u015e\u0130K V YANDI");
            h.sendSubtitle(SS + "7G\u00fcc\u00fcn kal\u0131c\u0131 olarak yok edildi. S\u0131radan bir insans\u0131n.");
            h.send(SS + "9[Bile\u015fik V] " + SS + "7Kan\u0131ndaki Bile\u015fik V yand\u0131. Art\u0131k s\u0131radan bir insans\u0131n.");
        }
        catch (e4) { }
    }

    var log = dget(c, "cv.log", []);

    log.unshift({ n: ad, u: String(h.getUniqueId()), ts: simdi(), by: String(owner.getName()) });

    if (log.length > 40) log.length = 40;

    dset(c, "cv.log", log);
    sayac.n++;
}

function cvGeriVer(c, lad)
{
    var h = cevrimici(c, lad);
    var log = dget(c, "cv.log", []);
    var yeni = [];

    for (var i = 0; i < log.length; i++) if (lc(log[i].n) !== lad) yeni.push(log[i]);

    dset(c, "cv.log", yeni);

    if (h === null || h === undefined)
    {
        ST(c).setNumber("cv.geri." + lad, 1);

        return true;
    }

    cvUygula(c, h);

    return true;
}

function cvUygula(c, h)
{
    var hs = h.getStates();
    var ad = String(h.getName());

    hs.setNumber("cv_yok", 0);
    hs.setNumber("cv_v", 1);

    for (var i = 0; i < AYAR.geriKomutlar.length; i++)
    {
        try { c.executeCommand("/" + String(AYAR.geriKomutlar[i]).replace(/\{player\}/g, ad)); } catch (e1) { }
    }

    var w = h.getWorld();
    var pos = h.getPosition();

    for (var k = 0; k < 40; k++) toz(w, pos.x + rnd(-0.5, 0.5), pos.y + rnd(0, 2), pos.z + rnd(-0.5, 0.5), k % 2 ? CYAN : MAVI);

    ses(w, "minecraft:entity.player.levelup", pos.x, pos.y, pos.z, 0.8, 1.2);

    try
    {
        h.sendTitleDurations(10, 80, 30);
        h.sendTitle(SS + "b" + SS + "lB\u0130LE\u015e\u0130K V GER\u0130 VER\u0130LD\u0130");
        h.sendSubtitle(SS + "7G\u00fc\u00e7lerin sana geri d\u00f6nd\u00fc.");
    }
    catch (e2) { }
}

// ---------------------------------------------------------------------
//  GIRIS NOKTALARI
// ---------------------------------------------------------------------
function sarj(c)
{
    try
    {
        var p = oyuncuAl(c);

        if (p === null) return;

        if (!kullanabilirMi(p)) { mesaj(p, "Bu g\u00fcc\u00fc kullanma yetkin yok."); return; }

        var st = p.getStates();

        if (sarjDevam(st)) sarjDurdur(c, p, st);
        else sarjBaslat(c, p, st);
    }
    catch (err) { hataGoster(c, "sarj", err); }
}

function sarjBaslat(c, p, st)
{
    if (kuyrukOku(p).length > 0) { mesaj(p, "Patlama s\u00fcr\u00fcrken \u015farj edilemez."); return false; }

    var r = radOku(st);

    radYaz(st, r);

    if (r >= 100) { mesaj(p, "Depo dolu: " + SS + "c%100" + SS + "f \u2014 KR\u0130T\u0130K."); return false; }

    st.setNumber("sb_sarj", 1);

    var w = p.getWorld();
    var pos = p.getPosition();

    ses(w, "minecraft:block.beacon.activate", pos.x, pos.y, pos.z, 0.8, 0.6);
    mesaj(p, "Radyasyon depolan\u0131yor...");
    loopBaslat(c, p);

    return true;
}

function sarjDurdur(c, p, st)
{
    st.setNumber("sb_sarj", 0);
    efektAl(p, "slowness");
    mesaj(p, "\u015earj durduruldu: %" + Math.floor(num(st, "sb_rad", 0)));
}

function patlama(c)
{
    try
    {
        var p = oyuncuAl(c);

        if (p !== null) patlamaBaslat(c, p);
    }
    catch (err) { hataGoster(c, "patlama", err); }
}

function patlamaBaslat(c, p)
{
    var st = p.getStates();

    if (!kullanabilirMi(p)) { mesaj(p, "Bu g\u00fcc\u00fc kullanma yetkin yok."); return false; }
    if (kuyrukOku(p).length > 0) { mesaj(p, "Zaten bir patlama s\u00fcr\u00fcyor."); return false; }

    var bek = num(st, "sb_cd", 0) - simdi();

    if (bek > 0) { mesaj(p, "Reakt\u00f6r so\u011fuyor: " + Math.ceil(bek / 1000) + " sn"); return false; }

    var r = radOku(st);

    if (r < AYAR.minPatlama) { mesaj(p, "Yetersiz radyasyon: %" + Math.floor(r) + " (en az %" + AYAR.minPatlama + ")"); return false; }

    var ayar = ayarOku(st);
    var w = p.getWorld();
    var pos = p.getPosition();
    var q = r / 100;
    var R = Math.max(8, Math.round(AYAR.yaricap[ayar.guc] * (0.45 + 0.55 * q)));

    st.setNumber("sb_sarj", 0);
    radYaz(st, 0);
    st.setNumber("sb_cd", simdi() + AYAR.bekleMs);
    istat(st, "sb_st_pat", 1);

    efektVer(p, "resistance", 160, 4);
    efektVer(p, "slowness", 60, 5);

    var gy = zemin(w, pos.x, pos.y + 0.5, pos.z);
    var dim = 0;

    try { dim = Number(w.getDimensionId()); } catch (e1) { }

    var rec = {
        t: "pl", x: pos.x, y: pos.y, z: pos.z, gy: gy, dim: dim, tt0: Number(w.getTotalTime()), q: q, lvl: ayar.guc, R: R,
        T: 20 + Math.round(R * 0.5), hit: {}, prev: 0, asama: 0, f: 0, sess: 0, seed: Math.floor(Math.random() * 9999),
        cv: ayar.cv, yikim: ayar.yikim, radz: ayar.radz, lethal: ayar.lethal, notify: ayar.notify, fx: ayar.fx, yq: [], sb: 0, cvn: 0
    };

    kuyrugaEkle(p, rec);

    var ps = oyuncular(c);

    baslikYakin(ps, pos.x, pos.z, R * 2.2 + 40, SS + "e" + SS + "l\u2622 RADYASYON UYARISI", SS + "7" + p.getName() + " n\u00fckleer sal\u0131n\u0131ma haz\u0131rlan\u0131yor! Siper al!", 5, 50, 15);
    sesYakin(ps, pos.x, pos.z, R * 2.2 + 40, "minecraft:entity.wither.spawn", 0.8, 0.5);
    sesYakin(ps, pos.x, pos.z, R * 2.2 + 40, "minecraft:block.beacon.power_select", 1.0, 0.5);

    loopBaslat(c, p);

    return true;
}

function kuyrugaEkle(p, rec)
{
    var l = kuyrukOku(p);

    l.push(rec);
    kuyrukYaz(p, l);
}

// ---------------------------------------------------------------------
//  DONGU
// ---------------------------------------------------------------------
function loopBaslat(c, p)
{
    var st = p.getStates();

    if (dongudeMi(st)) return;

    st.setNumber("sb_hb", simdi());
    st.setNumber("sb_lt", simdi());

    try { c.scheduleScript("sbTick", 1); } catch (err) { }
}

function sbTick(c)
{
    var sonraki = AYAR.dongu;

    try { sonraki = dongu(c); }
    catch (err) { hataGoster(c, "tick", err); sonraki = 6; }

    if (sonraki > 0)
    {
        try { c.scheduleScript("sbTick", sonraki); } catch (e2) { }
    }
}

function dongu(c)
{
    var p0 = c.getSubject();

    if (p0 === null || p0 === undefined) return 0;

    var p = cevrimici(c, p0.getName());

    if (p === null || p === undefined) return 0;

    var st = p.getStates();
    var sarjda = sarjDevam(st);
    var q = kuyrukOku(p);

    if (!sarjda && q.length === 0)
    {
        st.setNumber("sb_hb", 0);

        return 0;
    }

    var now = simdi();
    var w = p.getWorld();
    var tt = Number(w.getTotalTime());
    var ayar = ayarOku(st);
    var dt = clamp((now - num(st, "sb_lt", now)) / 1000, 0, 1);
    var kalan = [];

    st.setNumber("sb_hb", now);
    st.setNumber("sb_lt", now);

    if (sarjda) sarjAdim(c, p, w, st, tt, dt, ayar);

    for (var i = 0; i < q.length; i++)
    {
        if (q[i].t === "pl" && plAdim(c, p, w, q[i], tt, ayar, st)) kalan.push(q[i]);
    }

    kuyrukYaz(p, kalan);

    return AYAR.dongu;
}

// ---------------------------------------------------------------------
//  SARJ: radyasyon birikir, Geiger sayaci hizlanir
// ---------------------------------------------------------------------
function sarjAdim(c, p, w, st, tt, dt, ayar)
{
    var r = num(st, "sb_rad", 0) + AYAR.sarjHizi * dt;
    var pos = p.getPosition();
    var f = clamp(r / 100, 0, 1);
    var i;

    if (r >= 100)
    {
        r = 100;
        st.setNumber("sb_sarj", 0);
        efektAl(p, "slowness");
        ses(w, "minecraft:entity.lightning.thunder", pos.x, pos.y, pos.z, 0.8, 1.2);
        ses(w, "minecraft:block.beacon.power_select", pos.x, pos.y, pos.z, 1.0, 1.8);
        mesaj(p, SS + "c\u2622 KR\u0130T\u0130K K\u00dcTLE: " + SS + "f%100 \u2014 sal\u0131n\u0131ma haz\u0131r.");
    }

    st.setNumber("sb_rad", r);
    st.setNumber("sb_rt", simdi());

    if (tt % 10 === 0) efektVer(p, "slowness", 30, 1);

    // gogus parlamasi: dolulukla buyur
    var gy = pos.y + 1.25;
    var yog = [0, 6, 10, 16][ayar.fx];

    for (i = 0; i < yog; i++)
    {
        var a = rnd(0, Math.PI * 2), ph = Math.acos(rnd(-1, 1));
        var rr = 0.25 + f * 0.35;

        toz(w, pos.x + Math.sin(ph) * Math.cos(a) * rr, gy + Math.cos(ph) * rr, pos.z + Math.sin(ph) * Math.sin(a) * rr, i % 3 === 0 ? BEYAZ : (i % 2 ? SARI : YESIL));
    }

    // cevreden gogse ceken radyasyon (iceri akan cizgiler)
    for (i = 0; i < yog; i++)
    {
        var a2 = rnd(0, Math.PI * 2), ph2 = Math.acos(rnd(-1, 1)), d = rnd(2.5, 6);
        var sx = pos.x + Math.sin(ph2) * Math.cos(a2) * d, sy = gy + Math.cos(ph2) * d * 0.7, sz = pos.z + Math.sin(ph2) * Math.sin(a2) * d;

        for (var k = 0; k < 4; k++) toz(w, lerp(sx, pos.x, k / 4), lerp(sy, gy, k / 4), lerp(sz, pos.z, k / 4), k % 2 ? YESIL : SARI);
    }

    // yerde parlayan catlaklar
    var cat = Math.round(f * 5);

    for (i = 0; i < cat; i++)
    {
        var ca = hr2(i, tt) * Math.PI * 2;
        var cl = 0.5 + f * 4.5 * hr2(i + 7, 3);

        for (var m = 0; m <= cl * 3; m++) toz(w, pos.x + Math.cos(ca) * m / 3 + rnd(-0.06, 0.06), pos.y + 0.08, pos.z + Math.sin(ca) * m / 3 + rnd(-0.06, 0.06), m % 2 ? TURUNCU : SARI);
    }

    // elektrik arklari (yuksek dolulukta)
    if (f > 0.7 && tt % 4 === 0)
    {
        for (i = 0; i < 2; i++)
        {
            var ea = rnd(0, Math.PI * 2);

            for (var q2 = 0; q2 < 8; q2++) toz(w, pos.x + Math.cos(ea) * q2 * 0.25 + rnd(-0.12, 0.12), gy + rnd(-0.6, 0.6), pos.z + Math.sin(ea) * q2 * 0.25 + rnd(-0.12, 0.12), q2 % 2 ? CYAN : BEYAZ);
        }
    }

    // Geiger sayaci: dolulukla hizlanan tikirti
    if (Math.random() < 0.08 + f * 0.8) ses(w, "minecraft:block.note.hat", pos.x, pos.y, pos.z, 0.7, 1.7 + Math.random() * 0.6);

    if (tt % 20 === 0) ses(w, "minecraft:block.beacon.ambient", pos.x, pos.y, pos.z, 0.8, 0.5 + f * 1.2);
}

// deterministik rastgele (catlak yonleri sabit kalsin)
function hr2(i, tt)
{
    var x = Math.sin(i * 12.9898 + Math.floor(tt / 30) * 78.233) * 43758.5453;

    return x - Math.floor(x);
}

// ---------------------------------------------------------------------
//  PATLAMA SEKANSI
// ---------------------------------------------------------------------
function plAdim(c, p, w, rec, tt, ayar, st)
{
    var age = tt - rec.tt0;
    var T = rec.T;
    var R = rec.R;
    var ps = oyuncular(c);
    var cy = rec.y + 1.25;
    var i;

    // ---- 1) implozyon (0..20 tick): her sey gogse cekilir
    if (age < 20)
    {
        var k = age / 20;
        var n = [0, 18, 30, 44][rec.fx];

        for (i = 0; i < n; i++)
        {
            var a = rnd(0, Math.PI * 2), ph = Math.acos(rnd(-1, 1));
            var d = lerp(9, 0.6, k) * rnd(0.7, 1.0);

            toz(w, rec.x + Math.sin(ph) * Math.cos(a) * d, cy + Math.cos(ph) * d * 0.8, rec.z + Math.sin(ph) * Math.sin(a) * d, i % 3 === 0 ? BEYAZ : (i % 2 ? SARI : YESIL));
        }

        toz(w, rec.x, cy, rec.z, BEYAZ);

        if (age % 2 === 0) ses(w, "minecraft:block.note.hat", rec.x, rec.y, rec.z, 1.0, 1.5 + k);

        efektVer(p, "slowness", 30, 5);

        return true;
    }

    // ---- 2) flas
    if (!rec.f)
    {
        rec.f = 1;

        baslikYakin(ps, rec.x, rec.z, R * 1.8 + 30, SS + "f" + SS + "l\u2622", SS + "f", 0, 30, 30);

        for (var q = 0; q < ps.length; q++)
        {
            var pp = ps[q].getPosition();
            var dist = Math.sqrt(Math.pow(pp.x - rec.x, 2) + Math.pow(pp.z - rec.z, 2));

            if (dist <= R * 1.8 + 20 && ps[q] !== p) efektVer(ps[q], "blindness", clamp(Math.round(120 - dist), 40, 120), 0);
        }

        sesYakin(ps, rec.x, rec.z, R * 3 + 80, "minecraft:entity.generic.explode", 1.0, 0.5);
        sesYakin(ps, rec.x, rec.z, R * 3 + 80, "minecraft:entity.lightning.thunder", 1.0, 0.5);
        sesYakin(ps, rec.x, rec.z, R * 3 + 80, "minecraft:entity.wither.death", 1.0, 0.5);
        sesYakin(ps, rec.x, rec.z, R * 3 + 80, "minecraft:entity.enderdragon.death", 0.8, 0.5);

        par(w, "explode", rec.x, cy, rec.z, 8, 2, 1.5, 2, 0.0);
        par(w, "flame", rec.x, cy, rec.z, 60, 2.5, 2, 2.5, 0.25);

        // beyaz kure patlamasi
        for (i = 0; i < 160; i++)
        {
            var fa = rnd(0, Math.PI * 2), fp = Math.acos(rnd(-1, 1)), fr = rnd(0.2, 3);

            toz(w, rec.x + Math.sin(fp) * Math.cos(fa) * fr, cy + Math.cos(fp) * fr, rec.z + Math.sin(fp) * Math.sin(fa) * fr, i % 2 ? BEYAZ : SARI);
        }
    }

    var t = age - 20;
    var k2 = clamp(t / T, 0, 1);
    var r = R * (1 - Math.pow(1 - k2, 2.2));       // hizli baslar, yavaslar

    // ---- 3) sok dalgasi
    if (t <= T + 6)
    {
        sokGorseli(w, rec, cy, r, k2, tt);
        sokHasari(c, p, w, rec, ps, cy, r, ayar, st);

        // zemin sarsintisi (yakin oyuncular)
        if (t % 4 === 0)
        {
            for (var s = 0; s < ps.length; s++)
            {
                var sp = ps[s].getPosition();

                if (Math.sqrt(Math.pow(sp.x - rec.x, 2) + Math.pow(sp.z - rec.z, 2)) < R * 1.5) efektVer(ps[s], "nausea", 80, 0);
            }
        }
    }

    // ---- yikim asamalari (%25, %50, %75, %100)
    var esik = [0.25, 0.5, 0.75, 1.0];

    while (rec.asama < esik.length && k2 >= esik[rec.asama] - 0.0001)
    {
        var r0 = rec.asama === 0 ? 0 : Math.round(R * (1 - Math.pow(1 - esik[rec.asama - 1], 2.2)));
        var r1 = Math.round(R * (1 - Math.pow(1 - esik[rec.asama], 2.2)));

        if (rec.yikim && yikimIzni(rec)) yikimKuyrugu(rec, r0, r1);

        rec.asama++;

        if (rec.asama === esik.length && rec.yikim && yikimIzni(rec)) kraterKuyrugu(rec);
    }

    // kuyruktaki /fill komutlarini dagit
    yikimIsle(c, rec);

    // ---- mantar bulutu
    if (t >= 2 && t < 210) mantar(w, rec, t, tt);

    // ---- sessizlik + serpinti
    if (t >= T && !rec.sess)
    {
        rec.sess = 1;

        for (var z = 0; z < ps.length; z++) { try { ps[z].playSound("minecraft:ambient.cave", ps[z].getPosition().x, ps[z].getPosition().y, ps[z].getPosition().z, 0.8, 0.5); } catch (e1) { } }

        if (rec.cv && rec.cvn > 0)
        {
            baslikYakin(ps, rec.x, rec.z, R * 3 + 60, SS + "9" + SS + "lB\u0130LE\u015e\u0130K V YANDI", SS + "7" + rec.cvn + " s\u00fcper s\u0131radan insana d\u00f6n\u00fc\u015ft\u00fc.", 10, 80, 30);
        }

        mesaj(p, "N\u00fckleer sal\u0131n\u0131m tamamland\u0131. " + (rec.cv ? rec.cvn + " s\u00fcper g\u00fcc\u00fcn\u00fc kaybetti." : ""));
    }

    if (t >= T) serpinti(c, p, w, rec, tt, ayar, st, t - T);

    return t < T + AYAR.fallout || rec.yq.length > 0;
}

// ---------------------------------------------------------------------
//  SOK DALGASI GORSELI + HASARI
// ---------------------------------------------------------------------
function sokGorseli(w, rec, cy, r, k, tt)
{
    var n = [0, 70, 110, 160][rec.fx];
    var i;

    // kure kabugu
    for (i = 0; i < n; i++)
    {
        var a = rnd(0, Math.PI * 2), ph = Math.acos(rnd(-1, 1));
        var c = i % 6 === 0 ? BEYAZ : (i % 3 === 0 ? SARI : TURUNCU);

        toz(w, rec.x + Math.sin(ph) * Math.cos(a) * r, cy + Math.cos(ph) * r * 0.75, rec.z + Math.sin(ph) * Math.sin(a) * r, c);
    }

    // yere yayilan halka (iki katman) + toz eteği
    var hn = Math.round(40 + r * 3);

    for (i = 0; i < hn; i++)
    {
        var ra = i * Math.PI * 2 / hn;

        toz(w, rec.x + Math.cos(ra) * r, rec.gy + 0.15, rec.z + Math.sin(ra) * r, i % 2 ? BEYAZ : SARI);
        toz(w, rec.x + Math.cos(ra) * (r - 1.5), rec.gy + 0.6, rec.z + Math.sin(ra) * (r - 1.5), TURUNCU);

        if (i % 4 === 0) par(w, "largesmoke", rec.x + Math.cos(ra) * r, rec.gy + 0.5, rec.z + Math.sin(ra) * r, 1, 0.3, 0.8, 0.3, 0.02);
        if (i % 7 === 0) par(w, "flame", rec.x + Math.cos(ra) * (r - 1), rec.gy + 0.4, rec.z + Math.sin(ra) * (r - 1), 1, 0.2, 0.4, 0.2, 0.05);
    }

    // dalganin ardindaki yangin duvari
    if (k < 0.9)
    {
        for (i = 0; i < Math.round(hn / 3); i++)
        {
            var fa = rnd(0, Math.PI * 2), fr = r * rnd(0.55, 0.95);

            par(w, "flame", rec.x + Math.cos(fa) * fr, rec.gy + rnd(0.2, 2.5), rec.z + Math.sin(fa) * fr, 1, 0.1, 0.5, 0.1, 0.07);
        }
    }
}

function sokHasari(c, p, w, rec, ps, cy, r, ayar, st)
{
    var ents = liste(w.getEntities(rec.x, cy, rec.z, r + 3));
    var sayac = { n: rec.cvn };

    for (var i = 0; i < ents.length; i++)
    {
        var h = ents[i];

        if (h === null || h === undefined || h.isSame(p)) continue;

        try { if (!h.isLivingBase()) continue; } catch (e1) { continue; }

        if (h.isPlayer())
        {
            if (AYAR.korumali.indexOf(lc(h.getName())) >= 0) continue;

            if (!AYAR.yaratici)
            {
                try { var gm = h.getGameMode(); if (gm === 1 || gm === 3) continue; } catch (e2) { }
            }
        }

        var u = String(h.getUniqueId());

        if (rec.hit[u]) continue;

        var hp = h.getPosition();
        var dx = hp.x - rec.x, dy = (hp.y + 1) - cy, dz = hp.z - rec.z;
        var dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

        if (dist > r + 1) continue;

        rec.hit[u] = 1;

        var f = 1 - clamp(dist / rec.R, 0, 1) * 0.75;
        var hasar = AYAR.hasar[rec.lvl] * rec.q * f;

        // hasar (olumcul kapaliysa 1 HP birakir)
        var cur = 20;

        try { cur = Number(h.getHp()); } catch (e3) { }

        var d = rec.lethal ? hasar : Math.min(hasar, Math.max(0, cur - 1));

        if (d > 0)
        {
            try { h.damageAs(p, d); } catch (e4) { try { h.damage(d); } catch (e5) { } }
        }

        istat(st, "sb_st_hasar", d);

        // sok dalgasi savrulmasi
        var L = Math.sqrt(dx * dx + dz * dz) || 1;
        var kuv = clamp(0.8 + 2.4 * f * (0.5 + rec.q), 0.8, 3.2);

        try { h.addMotion(dx / L * kuv, 0.6 + f * 0.9, dz / L * kuv); } catch (e6) { }

        try { h.setFire(6 + Math.round(f * 6)); } catch (e7) { }

        // radyasyon zehirlenmesi
        if (rec.radz)
        {
            efektVer(h, "nausea", 300, 0);
            efektVer(h, "hunger", 400, 1);
            efektVer(h, "weakness", 600, 1);
            efektVer(h, "slowness", 160, 1);
            efektVer(h, "mining_fatigue", 400, 1);

            if (rec.lethal) efektVer(h, "wither", 200, 1);
        }

        par(w, "explode", hp.x, hp.y + 1, hp.z, 1, 0, 0, 0, 0.0);
        par(w, "flame", hp.x, hp.y + 1, hp.z, 12, 0.4, 0.6, 0.4, 0.08);

        // BILESIK V yok etme
        if (rec.cv && superMi(h)) bilesikVYak(c, p, h, ayar, sayac);
    }

    rec.cvn = sayac.n;

    if (sayac.n > num(st, "sb_st_cv_say", 0)) st.setNumber("sb_st_cv_say", sayac.n);
}

// ---------------------------------------------------------------------
//  MANTAR BULUTU
// ---------------------------------------------------------------------
function mantar(w, rec, t, tt)
{
    var R = rec.R;
    var hMax = R * 0.95 + 8;
    var h = hMax * ease(t / 90);
    var capR = (R * 0.32 + 4) * ease(t / 110);
    var cx = rec.x, cz = rec.z;
    var base = rec.gy;
    var solma = t > 150 ? clamp(1 - (t - 150) / 60, 0, 1) : 1;
    var sk = [0, 0.5, 0.75, 1.0][rec.fx];
    var i, j;

    // govde: alttan yukari kalinlasan sutun, altta ates ustte duman
    var kat = Math.max(2, Math.round(h / 1.6));

    for (i = 0; i <= kat; i++)
    {
        var f = i / kat;
        var yy = base + f * h;
        var rr = (1.1 + capR * 0.18 + Math.sin(f * 7 + tt * 0.1) * 0.35) * (1 - f * 0.25) + (f < 0.12 ? (0.12 - f) * 14 : 0);
        var adet = Math.round(5 * sk * solma);

        for (j = 0; j < adet; j++)
        {
            var a = rnd(0, Math.PI * 2);
            var kol = f < 0.3 ? (j % 2 ? TURUNCU : KIRMIZI) : (f < 0.65 ? (j % 3 === 0 ? TURUNCU : GRI) : KOYUGRI);

            toz(w, cx + Math.cos(a) * rr, yy, cz + Math.sin(a) * rr, kol);
        }

        if (i % 3 === 0 && solma > 0.2) par(w, f < 0.35 ? "flame" : "largesmoke", cx + rnd(-rr, rr), yy, cz + rnd(-rr, rr), 1, 0.2, 0.3, 0.2, 0.02);
    }

    // sapka: yuvarlanan halka (torus)
    if (capR > 0.5)
    {
        var Rm = capR * 0.72, rm = capR * 0.4;
        var n = Math.round(90 * sk * solma);

        for (i = 0; i < n; i++)
        {
            var u = rnd(0, Math.PI * 2), v = rnd(0, Math.PI * 2) + tt * 0.08;
            var rad = Rm + rm * Math.cos(v);
            var sh = Math.sin(v);
            var kol2 = sh > 0.3 ? (i % 3 === 0 ? TURUNCU : KIRMIZI) : (sh < -0.5 ? KOYUGRI : GRI);

            toz(w, cx + Math.cos(u) * rad, base + h + rm * sh * 0.85 + capR * 0.15, cz + Math.sin(u) * rad, kol2);
        }

        // ust kubbe
        for (i = 0; i < Math.round(28 * sk * solma); i++)
        {
            var u2 = rnd(0, Math.PI * 2), rr2 = rnd(0, Rm);

            toz(w, cx + Math.cos(u2) * rr2, base + h + rm * 0.9 + (1 - rr2 / Math.max(Rm, 1)) * capR * 0.3, cz + Math.sin(u2) * rr2, i % 2 ? TURUNCU : GRI);
        }

        if (tt % 3 === 0) par(w, "largesmoke", cx + rnd(-Rm, Rm), base + h + rm, cz + rnd(-Rm, Rm), 2, 0.5, 0.4, 0.5, 0.02);
        if (tt % 5 === 0 && t < 120) par(w, "flame", cx + rnd(-Rm * 0.6, Rm * 0.6), base + h, cz + rnd(-Rm * 0.6, Rm * 0.6), 2, 0.3, 0.3, 0.3, 0.05);
    }
}

// ---------------------------------------------------------------------
//  RADYOAKTIF SERPINTI
// ---------------------------------------------------------------------
function serpinti(c, p, w, rec, tt, ayar, st, t)
{
    if (t > AYAR.fallout) return;

    var R = rec.R * 0.55;
    var n = [0, 3, 5, 8][rec.fx];
    var i;

    for (i = 0; i < n; i++)
    {
        var a = rnd(0, Math.PI * 2), r = Math.sqrt(Math.random()) * R;

        toz(w, rec.x + Math.cos(a) * r, rec.gy + rnd(0.1, 1.6), rec.z + Math.sin(a) * r, i % 3 === 0 ? SARI : YESIL);
    }

    if (tt % 6 === 0)
    {
        var ga = rnd(0, Math.PI * 2), gr = Math.sqrt(Math.random()) * R;

        ses(w, "minecraft:block.note.hat", rec.x + Math.cos(ga) * gr, rec.gy, rec.z + Math.sin(ga) * gr, 0.6, 1.8 + Math.random() * 0.5);
    }

    // saniyede bir: serpintidekilere hafif zehirlenme
    if (rec.radz && tt % 20 === 0)
    {
        var ents = liste(w.getEntities(rec.x, rec.gy + 1, rec.z, R));

        for (var e = 0; e < ents.length; e++)
        {
            var h = ents[e];

            if (h === null || h === undefined || h.isSame(p)) continue;

            try { if (!h.isLivingBase()) continue; } catch (e1) { continue; }

            if (h.isPlayer() && AYAR.korumali.indexOf(lc(h.getName())) >= 0) continue;

            efektVer(h, "nausea", 100, 0);
            efektVer(h, "hunger", 100, 0);
            efektVer(h, "weakness", 100, 0);
        }
    }
}

// ---------------------------------------------------------------------
//  BINA YIKIMI (/fill ile silindirik yikim + krater)
// ---------------------------------------------------------------------
function bolgeKesisir(x1, x2, z)
{
    for (var i = 0; i < AYAR.korumaBolgeleri.length; i++)
    {
        var b = AYAR.korumaBolgeleri[i];
        var bx1 = Math.min(b[0], b[2]), bx2 = Math.max(b[0], b[2]), bz1 = Math.min(b[1], b[3]), bz2 = Math.max(b[1], b[3]);

        if (z >= bz1 && z <= bz2 && x2 >= bx1 && x1 <= bx2) return true;
    }

    return false;
}

function yikimIzni(rec)
{
    if (rec.dim !== 0) return false;

    return !bolgeKesisir(Math.floor(rec.x), Math.floor(rec.x), Math.floor(rec.z));
}

// r0..r1 halkasi icin satir satir (z sirasi) dolgu girdileri uretir
function halkaSatirlari(rec, r0, r1, y1, y2)
{
    var cx = Math.floor(rec.x), cz = Math.floor(rec.z);

    y1 = clamp(y1, 1, 254);
    y2 = clamp(y2, 1, 255);

    if (y2 < y1) return;

    for (var dz = -r1; dz <= r1; dz++)
    {
        var ho = Math.floor(Math.sqrt(Math.max(0, r1 * r1 - dz * dz)));
        var hi = Math.abs(dz) < r0 ? Math.floor(Math.sqrt(Math.max(0, r0 * r0 - dz * dz))) : -1;
        var z = cz + dz;

        if (hi < 0) ekleSegment(rec, cx - ho, cx + ho, y1, y2, z);
        else
        {
            ekleSegment(rec, cx - ho, cx - hi - 1, y1, y2, z);
            ekleSegment(rec, cx + hi + 1, cx + ho, y1, y2, z);
        }
    }
}

function ekleSegment(rec, x1, x2, y1, y2, z)
{
    if (x2 < x1) return;
    if (bolgeKesisir(x1, x2, z)) return;

    rec.yq.push([x1, y1, z, x2, y2]);
}

function yikimKuyrugu(rec, r0, r1)
{
    var g = Math.floor(rec.gy);

    halkaSatirlari(rec, r0, r1, g - AYAR.yikimDerinlik, g + AYAR.yikimYukseklik[rec.lvl]);
}

// merkezde kase seklinde krater
function kraterKuyrugu(rec)
{
    var g = Math.floor(rec.gy);
    var D = AYAR.kraterDerinlik[rec.lvl];
    var kr = Math.round(rec.R * 0.34);

    halkaSatirlari(rec, 0, kr, g - Math.round(D * 0.45), g - AYAR.yikimDerinlik - 1);
    halkaSatirlari(rec, 0, Math.round(kr * 0.7), g - Math.round(D * 0.75), g - Math.round(D * 0.45) - 1);
    halkaSatirlari(rec, 0, Math.round(kr * 0.4), g - D, g - Math.round(D * 0.75) - 1);
}

function yikimIsle(c, rec)
{
    var n = 0;

    while (rec.yq.length > 0 && n < AYAR.yikimKomutSayisi)
    {
        var e = rec.yq.shift();

        try { c.executeCommand("/fill " + e[0] + " " + e[1] + " " + e[2] + " " + e[3] + " " + e[4] + " " + e[2] + " air"); } catch (err) { }

        n++;
    }
}

// ---------------------------------------------------------------------
//  OTURUM
// ---------------------------------------------------------------------
function temizOyuncu(c, p)
{
    kuyrukYaz(p, []);
    p.getStates().setNumber("sb_sarj", 0);
    p.getStates().setNumber("sb_hb", 0);
    efektAl(p, "slowness");
    efektAl(p, "resistance");
}

function sbCikis(c)
{
    try
    {
        var p = oyuncuAl(c);

        if (p !== null) { p.getStates().setNumber("sb_sarj", 0); p.getStates().setNumber("sb_hb", 0); }
    }
    catch (err) { hataGoster(c, "cikis", err); }
}

function sbGiris(c)
{
    try
    {
        var p = oyuncuAl(c);

        if (p === null) return;

        var ad = lc(p.getName());
        var st = ST(c);

        p.getStates().setNumber("sb_hb", 0);

        if (num(st, "cv.geri." + ad, 0) === 1)
        {
            st.reset("cv.geri." + ad);
            cvUygula(c, p);
        }
    }
    catch (err) { hataGoster(c, "giris", err); }
}

function sbAcil(c)
{
    try
    {
        var ps = oyuncular(c);

        for (var i = 0; i < ps.length; i++) temizOyuncu(c, ps[i]);

        c.getSubject().send(SS + "a[Soldier Boy] S\u00fcren sal\u0131n\u0131mlar kesildi. (G\u00fc\u00e7leri al\u0131nanlar geri verilmedi.)");
    }
    catch (err) { hataGoster(c, "acil", err); }
}

// ---------------------------------------------------------------------
//  ARAYUZ
// ---------------------------------------------------------------------
var W = 480, H = 340;

var TH = {
    bg: 0x05060a, panel: 0x0b0d14, card: 0x131722, card2: 0x1e2434, border: 0x3a4262,
    blue: 0x2e5cff, navy: 0x13235a, red: 0xe0283c, yellow: 0xffd400, green: 0x9cff2e, orange: 0xff8a1a, cyan: 0x7dd8ff, white: 0xffffff, vial: 0x3a9cff,
    text: 0xeef2ff, dim: 0x98a2c4, faint: 0x555e80
};

var BTN = {
    primary: { top: 0xffe14a, bot: 0xc89a00, fg: 0x1a1400 },
    danger: { top: 0xff4a5e, bot: 0x8a0c20, fg: 0xffffff },
    success: { top: 0x69f0ae, bot: 0x2f9a6a, fg: 0x06150e },
    blue: { top: 0x4a7aff, bot: 0x1a3aa8, fg: 0xffffff },
    secondary: { top: 0x2c3558, bot: 0x1a2038, fg: 0xeef2ff },
    ghost: { top: 0x1e2434, bot: 0x131722, fg: 0xb0b8da },
    disabled: { top: 0x151a28, bot: 0x0e121c, fg: 0x555e80 }
};

function tw(s) { return Math.round(String(s).length * 5.5); }

function mixc(a, b, t)
{
    var ar = (a >> 16) & 255, ag = (a >> 8) & 255, ab = a & 255;
    var br = (b >> 16) & 255, bg = (b >> 8) & 255, bb = b & 255;

    return (Math.round(ar + (br - ar) * t) << 16) | (Math.round(ag + (bg - ag) * t) << 8) | Math.round(ab + (bb - ab) * t);
}

function Pen(g) { this.g = g; }

Pen.prototype.rect = function (x, y, w, h, rgb, a) { this.g.rect(x, y, w, h, C(a === undefined ? 0xff : a, rgb)); };

Pen.prototype.grad = function (x, y, w, h, top, bot, a)
{
    var al = a === undefined ? 0xff : a;

    this.g.gradient(x, y, w, h, C(al, top), C(al, bot));
};

Pen.prototype.text = function (s, x, y, rgb, ax) { this.g.text(String(s), x, y, rgb === undefined ? TH.text : rgb, ax === undefined ? 0 : ax, 0); };

Pen.prototype.card = function (x, y, w, h, accent)
{
    this.rect(x - 1, y - 1, w + 2, h + 2, TH.border);
    this.grad(x, y, w, h, TH.card2, TH.card);

    if (accent !== undefined) this.rect(x, y, 3, h, accent);
};

Pen.prototype.pill = function (x, y, label, rgb, ax)
{
    var w = tw(label) + 12;
    var px = ax === 1 ? x - w : x;

    this.rect(px, y, w, 12, rgb, 0x44);
    this.rect(px, y, w, 1, rgb, 0xaa);
    this.text(label, px + w / 2, y + 2, rgb, 0.5);

    return w;
};

Pen.prototype.bar = function (x, y, w, h, frac, top, bot)
{
    this.rect(x, y, w, h, 0x030408);

    var fw = Math.max(0, Math.round((w - 2) * clamp(frac, 0, 1)));

    if (fw > 0) this.grad(x + 1, y + 1, fw, h - 2, top, bot === undefined ? top : bot);
};

Pen.prototype.face = function (label, x, y, w, h, style, disabled)
{
    var st = disabled ? BTN.disabled : BTN[style || "secondary"];

    this.rect(x, y + h, w, 1, 0x000000, 0x90);
    this.grad(x, y, w, h, st.top, st.bot);
    this.rect(x, y, w, 1, 0xffffff, 0x50);
    this.text(label, x + w / 2, y + Math.floor((h - 8) / 2), st.fg, 0.5);
};

Pen.prototype.circle = function (cx, cy, r, rgb, a)
{
    for (var dy = -r; dy <= r; dy++)
    {
        var w = Math.floor(Math.sqrt(r * r - dy * dy));

        this.rect(cx - w, cy + dy, w * 2 + 1, 1, rgb, a);
    }
};

// radyasyon isareti (uc kanatli)
Pen.prototype.trefoil = function (cx, cy, r, rgb, a)
{
    var d0 = r * 0.2;

    for (var y = -r; y <= r; y++)
    {
        var x0 = null;

        for (var x = -r; x <= r + 1; x++)
        {
            var on = false;

            if (x <= r)
            {
                var d = Math.sqrt(x * x + y * y);

                if (d <= r)
                {
                    if (d <= d0 * 0.8) on = true;
                    else if (d >= d0 * 1.35)
                    {
                        var ang = Math.atan2(y, x) * 180 / Math.PI;

                        for (var k = 0; k < 3; k++)
                        {
                            var c0 = -90 + k * 120;
                            var df = Math.abs(((ang - c0 + 540) % 360) - 180);

                            if (df <= 30) { on = true; break; }
                        }
                    }
                }
            }

            if (on && x0 === null) x0 = x;

            if (!on && x0 !== null) { this.rect(cx + x0, cy + y, x - x0, 1, rgb, a); x0 = null; }
        }
    }
};

// besgen yildiz
Pen.prototype.yildiz = function (cx, cy, R, rgb, a)
{
    for (var y = -R; y <= R; y++)
    {
        var x0 = null;

        for (var x = -R; x <= R + 1; x++)
        {
            var on = false;

            if (x <= R)
            {
                var d = Math.sqrt(x * x + y * y);
                var ang = (Math.atan2(y, x) * 180 / Math.PI + 90 + 360) % 72;
                var fi = Math.min(ang, 72 - ang);
                var rs = R * (1 - 0.62 * (fi / 36));

                on = d <= rs;
            }

            if (on && x0 === null) x0 = x;

            if (!on && x0 !== null) { this.rect(cx + x0, cy + y, x - x0, 1, rgb, a); x0 = null; }
        }
    }
};

// reaktor cekirdegi: dolan halka + radyasyon isareti + Geiger kadrani
Pen.prototype.reaktor = function (cx, cy, R, frac, pulse)
{
    var i;
    var n = 72;
    var kritik = frac >= 0.999;

    // hare
    this.circle(cx, cy, R + 16, kritik ? TH.red : TH.green, kritik ? 0x18 : 0x0e);
    this.circle(cx, cy, R + 8, kritik ? TH.red : TH.yellow, 0x14);

    // dis halka (doluluk)
    for (i = 0; i < n; i++)
    {
        var an = -Math.PI / 2 + i * Math.PI * 2 / n;
        var f = i / n;
        var dolu = f < frac;
        var renk = f < 0.4 ? mixc(0x9cff2e, 0xffd400, f / 0.4) : (f < 0.75 ? mixc(0xffd400, 0xff8a1a, (f - 0.4) / 0.35) : mixc(0xff8a1a, 0xff2a2a, (f - 0.75) / 0.25));

        this.rect(cx + Math.round(Math.cos(an) * R) - 2, cy + Math.round(Math.sin(an) * R) - 2, 5, 5, dolu ? renk : 0x1c2230, 0xff);

        if (dolu) this.rect(cx + Math.round(Math.cos(an) * (R + 4)) - 1, cy + Math.round(Math.sin(an) * (R + 4)) - 1, 2, 2, renk, 0x70);
    }

    // olcek cizgileri
    for (i = 0; i <= 10; i++)
    {
        var a2 = -Math.PI / 2 + i * Math.PI * 2 / 10;
        var r0 = R - 7 - (i % 5 === 0 ? 3 : 0);

        this.rect(cx + Math.round(Math.cos(a2) * r0), cy + Math.round(Math.sin(a2) * r0), 2, 2, TH.dim, 0xa0);
    }

    // ic disk
    this.circle(cx, cy, R - 12, 0x07090f);
    this.circle(cx, cy, R - 14, 0x0e1320);
    this.circle(cx, cy, R - 18, kritik ? 0x2a0a0e : 0x101a14, 0xff);

    // radyasyon isareti (siyah kontur + sari)
    var tr = Math.round((R - 22) * (0.92 + pulse * 0.06));

    this.trefoil(cx, cy, tr + 2, 0x000000, 0xff);
    this.trefoil(cx, cy, tr, kritik ? TH.red : mixc(0xffd400, 0xff8a1a, frac * 0.6), 0xff);
    this.circle(cx, cy, Math.round(tr * 0.14), 0x000000, 0xff);

    // parlama
    this.circle(cx, cy, tr + 6, kritik ? TH.red : TH.yellow, Math.round(0x10 + 0x18 * frac));
};

// Geiger yarim kadran
Pen.prototype.geiger = function (cx, cy, R, frac)
{
    var i;

    for (i = 0; i <= 40; i++)
    {
        var f = i / 40;
        var an = Math.PI + f * Math.PI;
        var renk = f < 0.4 ? TH.green : (f < 0.75 ? TH.yellow : TH.red);

        this.rect(cx + Math.round(Math.cos(an) * R), cy + Math.round(Math.sin(an) * R), 2, 2, f <= frac ? renk : 0x2a3148, 0xff);
    }

    for (i = 0; i <= 10; i++)
    {
        var a2 = Math.PI + i * Math.PI / 10;
        var l = i % 5 === 0 ? 7 : 4;

        for (var j = 0; j < l; j++) this.rect(cx + Math.round(Math.cos(a2) * (R - 3 - j)), cy + Math.round(Math.sin(a2) * (R - 3 - j)), 1, 1, TH.dim, 0xb0);
    }

    // ibre
    var na = Math.PI + frac * Math.PI;

    for (i = 0; i <= R - 6; i++) this.rect(cx + Math.round(Math.cos(na) * i), cy + Math.round(Math.sin(na) * i), 2, 2, TH.red, 0xff);

    this.circle(cx, cy, 4, 0x2a3148, 0xff);
    this.circle(cx, cy, 2, TH.red, 0xff);
};

// Bilesik V sisesi
Pen.prototype.sise = function (x, y, seviye, parla)
{
    this.circle(x + 8, y + 22, 22, TH.vial, parla ? 0x28 : 0x10);
    this.rect(x + 3, y + 4, 10, 4, 0x6a6e84);
    this.rect(x + 4, y + 8, 8, 4, 0xc8cde0, 0xb0);
    this.rect(x, y + 12, 16, 34, 0x1a1f30);
    this.rect(x + 1, y + 13, 14, 32, 0x0c1020);
    this.grad(x + 2, y + 14 + Math.round((1 - seviye) * 28), 12, Math.round(28 * seviye) + 2, parla ? 0x9ad4ff : 0x4a6a8a, parla ? 0x1e5aff : 0x1a2a40);
    this.rect(x + 3, y + 15, 2, 28, 0xffffff, 0x50);
    this.text("V", x + 8, y + 24, 0xffffff, 0.5);
};

function Shell(c, p, nav)
{
    this.c = c;
    this.p = p;
    this.nav = nav;
    this.ui = mappet.createUI(c, "handler").background();
    this.ui.paused(false);
    this.bg = new Pen(this.ui.graphics().id("bg").rxy(0.5, 0.5).wh(W, H).anchor(0.5));
    this.g = this.ui.graphics().id("ct").rxy(0.5, 0.5).wh(W, H).anchor(0.5);
}

Shell.prototype = Object.create(Pen.prototype);
Shell.prototype.constructor = Shell;

Shell.prototype.click = function (id, x, y, w, h, tip)
{
    var k = this.ui.click().id(id);

    k.rx(0.5, Math.round(x - W / 2)).ry(0.5, Math.round(y - H / 2)).wh(w, h);

    if (tip) k.tooltip(tip);
};

Shell.prototype.button = function (id, label, x, y, w, h, style, tip, disabled)
{
    this.face(label, x, y, w, h, style, disabled);

    if (!disabled && id) this.click(id, x, y, w, h, tip);
};

Shell.prototype.chips = function (prefix, opts, x, y, w, gap, cur)
{
    var n = opts.length;
    var cw = Math.floor((w - gap * (n - 1)) / n);

    for (var i = 0; i < n; i++)
    {
        var cx = x + i * (cw + gap);
        var on = (String(cur) === String(opts[i].v));

        this.rect(cx - 1, y - 1, cw + 2, 20, on ? TH.yellow : TH.border);
        this.grad(cx, y, cw, 18, on ? 0x8a6a00 : TH.card2, on ? 0x5a4400 : TH.card);
        this.text(opts[i].label, cx + cw / 2, y + 5, on ? 0xffffff : TH.dim, 0.5);
        this.click(prefix + ":" + opts[i].v, cx, y, cw, 18, opts[i].tip);
    }
};

Shell.prototype.toggle = function (id, label, x, y, w, on, tip)
{
    this.rect(x - 1, y - 1, w + 2, 20, on ? TH.green : TH.border);
    this.grad(x, y, w, 18, on ? 0x2f7a30 : TH.card2, on ? 0x1f5a22 : TH.card);
    this.text((on ? "\u2714 " : "\u25cb ") + label, x + w / 2, y + 5, on ? 0xffffff : TH.dim, 0.5);
    this.click(id, x, y, w, 18, tip);
};

var TABLAR = [{ id: "rek", label: "Reakt\u00f6r" }, { id: "sup", label: "S\u00fcperler" }, { id: "set", label: "Ayarlar" }, { id: "guide", label: "Rehber" }];

function getNav(p)
{
    var raw = mappet.get("sb.nav." + lc(p.getName()));
    var nav = null;

    try { nav = JSON.parse(String(raw)); } catch (err) { nav = null; }

    if (!nav || typeof nav !== "object") nav = { tab: "rek" };

    return nav;
}

function saveNav(p, nav) { mappet.set("sb.nav." + lc(p.getName()), JSON.stringify(nav)); }

function toast(nav, t, c) { nav.toast = { t: t, c: c === undefined ? TH.green : c, ts: simdi() }; }

var GUC_ADI = ["", "Taktik", "Standart", "N\u00fckleer"];

function show(c, p, nav)
{
    var st = p.getStates();
    var ayar = ayarOku(st);
    var now = simdi();
    var S = new Shell(c, p, nav);
    var g = S.bg;
    var i;

    g.rect(0, 0, W, H, TH.bg, 0xfa);
    g.rect(0, 58, W, H - 58, TH.panel);
    g.grad(0, 0, W, 36, 0x13235a, 0x070a16);
    g.grad(0, 36, W / 3, 2, TH.navy, TH.blue);
    g.grad(W / 3, 36, W / 3, 2, TH.white, TH.white);
    g.grad(2 * W / 3, 36, W / 3, 2, TH.red, TH.red);

    // Soldier Boy kalkan amblemi
    g.circle(22, 18, 13, TH.white, 0xff);
    g.circle(22, 18, 11, TH.navy, 0xff);
    g.yildiz(22, 18, 8, TH.white, 0xff);

    g.text("SOLDIER BOY \u2022 N\u00dcKLEER SAL\u0130NIM", 44, 9, TH.yellow, 0);
    g.text("Radyasyon Deposu \u2022 Bile\u015fik V Yok Etme", 44, 22, TH.dim, 0);

    var kuy = kuyrukOku(p);
    var sd = sarjDevam(st);
    var durum = kuy.length > 0 ? "PATLAMA S\u00dcR\u00dcYOR" : (sd ? "\u015eARJ OLUYOR" : (cvYoksa(p) ? "G\u00dcC\u00dcN YOK" : "HAZIR"));
    var dr = kuy.length > 0 ? TH.red : (sd ? TH.yellow : (cvYoksa(p) ? TH.dim : TH.green));

    g.pill(W - 14, 13, durum, dr, 1);

    var x = 10;

    for (i = 0; i < TABLAR.length; i++)
    {
        var t = TABLAR[i], on = (nav.tab === t.id), w = tw(t.label) + 22;

        g.rect(x, 40, w, 18, on ? TH.card2 : 0x070810);
        g.rect(x, 40, w, 1, on ? TH.yellow : TH.border);

        if (on) g.rect(x, 57, w, 1, TH.yellow);

        g.text(t.label, x + w / 2, 45, on ? TH.yellow : TH.dim, 0.5);
        S.click("tab:" + t.id, x, 40, w, 18);
        x += w + 3;
    }

    g.rect(0, H - 20, W, 20, 0x04050a);
    g.rect(0, H - 20, W, 1, TH.border);
    g.text("\u2726 Athena Roleplay  \u2022  v1.0", W - 12, H - 14, TH.faint, 1);

    var tt = nav.toast;

    if (tt && now - tt.ts < 8000) g.text(tt.t, 12, H - 14, tt.c === undefined ? TH.green : tt.c, 0);
    else g.text("ESC ile kapat", 12, H - 14, TH.faint, 0);

    if (nav.tab === "sup") ekranSuper(S, c, p, now);
    else if (nav.tab === "set") ekranAyar(S, ayar);
    else if (nav.tab === "guide") ekranRehber(S);
    else ekranReaktor(S, c, p, st, ayar, kuy, sd, now);

    p.openUI(S.ui);
}

function ekranReaktor(S, c, p, st, ayar, kuy, sd, now)
{
    var i;
    var rad = radOku(st);
    var frac = rad / 100;
    var kritik = frac >= 0.999;
    var izin = kullanabilirMi(p);
    var bek = num(st, "sb_cd", 0) - now;
    var R = Math.round(AYAR.yaricap[ayar.guc] * (0.45 + 0.55 * frac));

    // ---- sol: reaktor
    S.card(10, 64, 204, 256, kritik ? TH.red : TH.yellow);

    for (i = 0; i < 28; i++) S.rect(16 + ((i * 53 + 9) % 192), 68 + ((i * 29 + 5) % 246), 1, 1, 0xffffff, 0x18 + (i % 4) * 0x10);

    S.reaktor(112, 128, 56, frac, 0);

    S.text("RADYASYON DEPOSU", 112, 70, TH.dim, 0.5);
    S.text(SS + "l" + Math.floor(rad) + "%", 112, 194, kritik ? TH.red : TH.yellow, 0.5);
    S.text(kritik ? "KR\u0130T\u0130K K\u00dcTLE" : (sd ? "\u015earj oluyor..." : "Depo"), 112, 206, kritik ? TH.red : TH.dim, 0.5);

    S.geiger(112, 244, 42, frac);
    S.text("\u00b5Sv", 112, 249, TH.faint, 0.5);

    S.button("do:sarj", sd ? "\u23f9 \u015earj\u0131 Durdur" : "\u2622 \u015earj Et", 20, 262, 184, 18, sd ? "ghost" : "primary", "Radyasyon biriktir (saniyede %" + AYAR.sarjHizi + ")", !izin || kuy.length > 0 || kritik);
    S.button("do:patlama", bek > 0 ? "So\u011fuyor " + Math.ceil(bek / 1000) + " sn" : "\u2622 PATLAT", 20, 284, 184, 30, "danger", "N\u00fckleer sal\u0131n\u0131m: yar\u0131\u00e7ap ~" + R + " blok", !izin || kuy.length > 0 || bek > 0 || rad < AYAR.minPatlama);

    // ---- sa\u011f \u00fcst: patlama \u00f6nizleme
    S.card(224, 64, 246, 100, TH.red);
    S.text(SS + "lN\u00dcKLEER SAL\u0130NIM", 236, 70, TH.text);
    S.pill(462, 69, GUC_ADI[ayar.guc].toUpperCase(), TH.yellow, 1);

    S.text("Tahmini yar\u0131\u00e7ap", 236, 86, TH.dim, 0);
    S.text(SS + "l" + R + " blok", 462, 86, TH.text, 1);
    S.text("Merkez hasar\u0131", 236, 99, TH.dim, 0);
    S.text(SS + "c" + Math.round(AYAR.hasar[ayar.guc] * frac) + " HP", 462, 99, TH.text, 1);
    S.text("Bina y\u0131k\u0131m\u0131", 236, 112, TH.dim, 0);
    S.text(ayar.yikim ? SS + "aA\u00c7IK  (" + AYAR.yikimYukseklik[ayar.guc] + " blok y\u00fckseklik)" : SS + "7kapal\u0131", 462, 112, TH.text, 1);
    S.text("\u00d6l\u00fcmc\u00fcl", 236, 125, TH.dim, 0);
    S.text(ayar.lethal ? SS + "cA\u00c7IK" : SS + "7kapal\u0131 (1 HP b\u0131rak\u0131r)", 462, 125, TH.text, 1);

    S.bar(236, 142, 222, 6, bek > 0 ? 1 - bek / AYAR.bekleMs : 1, bek > 0 ? 0xff8a1a : 0x7dff9e, bek > 0 ? 0xb3321a : 0x1a8a40);
    S.text(bek > 0 ? "Reakt\u00f6r so\u011fuyor" : "Reakt\u00f6r haz\u0131r", 236, 152, bek > 0 ? TH.orange : TH.green, 0);

    // ---- sa\u011f orta: Bile\u015fik V
    var supSay = 0, ps = oyuncular(c);

    for (i = 0; i < ps.length; i++) if (ps[i] !== p && superMi(ps[i])) supSay++;

    S.card(224, 170, 246, 78, TH.vial);
    S.sise(236, 176, 1.0, ayar.cv);
    S.text(SS + "lB\u0130LE\u015e\u0130K V YOK ETME", 262, 176, TH.text, 0);
    S.text("Dalga s\u00fcperlere de\u011fince Bile\u015fik V", 262, 189, TH.dim, 0);
    S.text("yanar, g\u00fc\u00e7leri KALICI olarak al\u0131n\u0131r.", 262, 200, TH.dim, 0);
    S.text("\u00c7evrimi\u00e7i s\u00fcper: " + SS + "b" + supSay, 262, 214, TH.dim, 0);
    S.toggle("tg:cv", ayar.cv ? "A\u00c7IK" : "KAPALI", 262, 226, 200, ayar.cv, "Bile\u015fik V yok etmeyi a\u00e7 / kapat");

    // ---- sa\u011f alt: g\u00fc\u00e7 se\u00e7ici
    S.card(224, 254, 246, 66, TH.yellow);
    S.text(SS + "lPATLAMA G\u00dcC\u00dc", 236, 259, TH.text);
    S.chips("set:guc", [1, 2, 3].map(function (v) { return { v: v, label: GUC_ADI[v] + " (" + AYAR.yaricap[v] + ")", tip: "Azami yar\u0131\u00e7ap " + AYAR.yaricap[v] + " blok" }; }), 236, 272, 222, 3, ayar.guc);
    S.text("Toplam sal\u0131n\u0131m: " + SS + "e" + num(st, "sb_st_pat", 0) + SS + "7   Hasar: " + SS + "c" + Math.floor(num(st, "sb_st_hasar", 0)) + SS + "7   G\u00fc\u00e7 silinen: " + SS + "9" + dget(c, "cv.log", []).length, 347, 300, TH.dim, 0.5);
}

function ekranSuper(S, c, p, now)
{
    var i;
    var ps = oyuncular(c);
    var liste2 = [];
    var yon = yonetici(p);
    var log = dget(c, "cv.log", []);

    for (i = 0; i < ps.length; i++) if (ps[i] !== p) liste2.push(ps[i]);

    S.card(10, 64, 276, 256, TH.vial);
    S.text(SS + "lOYUNCULAR \u2022 B\u0130LE\u015e\u0130K V DURUMU", 22, 70, TH.text);

    if (liste2.length === 0) S.text("\u00c7evrimi\u00e7i ba\u015fka oyuncu yok.", 148, 170, TH.faint, 0.5);

    for (i = 0; i < Math.min(9, liste2.length); i++)
    {
        var h = liste2[i];
        var y = 86 + i * 25;
        var d = cvDurum(h);
        var ad = String(h.getName());

        S.rect(18, y, 262, 22, TH.card);
        S.rect(18, y, 3, 22, d === "super" ? TH.vial : (d === "yok" ? TH.red : TH.border));
        S.sise2(26, y + 3, d === "super");
        S.text(trunc(ad, 12), 46, y + 7, TH.text, 0);

        var etk = d === "super" ? "S\u00dcPER (V)" : (d === "yok" ? "V YOK ED\u0130LD\u0130" : "SIRADAN");

        S.pill(158, y + 5, etk, d === "super" ? TH.vial : (d === "yok" ? TH.red : TH.dim));

        if (d === "yok") S.button("cv:geri:" + lc(ad), "Geri", 238, y + 3, 38, 16, "success", "Bile\u015fik V'yi geri ver", !yon);
        else S.button("cv:sup:" + lc(ad), d === "super" ? "Ç\u0131kar" : "S\u00fcper", 238, y + 3, 38, 16, "ghost", d === "super" ? "S\u00fcper i\u015faretini kald\u0131r" : "S\u00fcper olarak i\u015faretle", !yon);
    }

    if (liste2.length > 9) S.text("+" + (liste2.length - 9) + " oyuncu daha", 148, 312, TH.faint, 0.5);

    // kay\u0131t defteri
    S.card(296, 64, 174, 256, TH.red);
    S.text(SS + "lG\u00dcC S\u0130L\u0130NENLER", 308, 70, TH.text);

    if (log.length === 0) S.text("Kay\u0131t yok.", 383, 170, TH.faint, 0.5);

    for (i = 0; i < Math.min(8, log.length); i++)
    {
        var yy = 86 + i * 28;

        S.rect(304, yy, 158, 25, TH.card);
        S.text(trunc(log[i].n, 14), 310, yy + 4, TH.text, 0);
        S.text(fmtTarih(log[i].ts) + " \u2022 " + trunc(log[i].by, 8), 310, yy + 15, TH.faint, 0);
    }

    S.text(yon ? "Y\u00f6netici: i\u015faretleyebilir/geri verebilirsin" : "Sadece y\u00f6neticiler de\u011fi\u015ftirebilir", 383, 308, TH.faint, 0.5);
}

Pen.prototype.sise2 = function (x, y, parla)
{
    this.rect(x, y, 8, 14, 0x1a1f30);
    this.grad(x + 1, y + 4, 6, 9, parla ? 0x9ad4ff : 0x3a4a62, parla ? 0x1e5aff : 0x1a2434);
    this.rect(x + 2, y - 2, 4, 3, 0x6a6e84);
};

function ekranAyar(S, ayar)
{
    S.card(10, 64, 460, 256, TH.yellow);

    S.text(SS + "lPatlama g\u00fcc\u00fc", 24, 72, TH.text);
    S.chips("set:guc", [1, 2, 3].map(function (v) { return { v: v, label: GUC_ADI[v] + " (" + AYAR.yaricap[v] + " blok, " + AYAR.hasar[v] + " HP)" }; }), 24, 86, 432, 4, ayar.guc);

    S.text(SS + "lEfekt yo\u011funlu\u011fu", 24, 114, TH.text);
    S.chips("set:fx", [{ v: 1, label: "D\u00fc\u015f\u00fck" }, { v: 2, label: "Orta" }, { v: 3, label: "Y\u00fcksek" }], 24, 128, 432, 4, ayar.fx);

    S.toggle("tg:yikim", "Bina y\u0131k\u0131m\u0131 (ger\u00e7ek bloklar silinir!)", 24, 160, 432, ayar.yikim, "Overworld'de silindirik y\u0131k\u0131m + krater; korumaBolgeleri hari\u00e7");
    S.toggle("tg:cv", "Bile\u015fik V yok etme (g\u00fc\u00e7 s\u0131f\u0131rlama)", 24, 186, 432, ayar.cv, "S\u00fcperlerin g\u00fcc\u00fc kal\u0131c\u0131 olarak al\u0131n\u0131r");
    S.toggle("tg:radz", "Radyasyon zehirlenmesi", 24, 212, 210, ayar.radz, "Bulant\u0131, a\u00e7l\u0131k, zay\u0131fl\u0131k, yava\u015flama");
    S.toggle("tg:lethal", "\u00d6l\u00fcmc\u00fcl hasar", 246, 212, 210, ayar.lethal, "Kapal\u0131yken hedefler 1 HP'de kal\u0131r");
    S.toggle("tg:notify", "Ekran mesajlar\u0131 / ba\u015fl\u0131klar", 24, 238, 432, ayar.notify, "G\u00fcc\u00fc yananlara ba\u015fl\u0131k g\u00f6ster");

    S.text("Y\u0131k\u0131m sadece Overworld'de \u00e7al\u0131\u015f\u0131r; y\u00fcklenmemi\u015f chunk'lar etkilenmez.", 24, 272, TH.faint, 0);
    S.text("Dikkat: silinen bloklar geri gelmez. D\u00fcnyan\u0131n yede\u011fini al!", 24, 286, TH.orange, 0);
}

function ekranRehber(S)
{
    S.card(10, 64, 460, 256, TH.yellow);

    var satir = [
        [TH.yellow, "\u2622 RADYASYON DEPOSU", "\u015earj et: g\u00f6\u011fs\u00fcn parlar, Geiger say\u0131c\u0131 h\u0131zlan\u0131r. En az %" + AYAR.minPatlama + " gerekir."],
        [TH.orange, "N\u00dcKLEER SAL\u0130NIM", "Implozyon, beyaz fla\u015f, sok dalgas\u0131, mantar bulutu, radyoaktif serpinti. \u015earj ne kadar doluysa o kadar b\u00fcy\u00fck."],
        [TH.red, "B\u0130NA Y\u0130K\u0130M\u0130", "Dalga bloklar\u0131 silindir \u015feklinde siler, merkezde krater a\u00e7ar. Ayarlardan kapat\u0131labilir."],
        [TH.vial, "B\u0130LE\u015e\u0130K V YOK ETME", "Dalgaya yakalanan S\u00dcPERLER kal\u0131c\u0131 olarak s\u0131radan insana d\u00f6n\u00fc\u015f\u00fcr; di\u011fer g\u00fc\u00e7 scriptleri onlara i\u015flemez."]
    ];

    for (var i = 0; i < satir.length; i++)
    {
        S.text(SS + "l" + satir[i][1], 24, 74 + i * 32, satir[i][0], 0);
        S.text(satir[i][2], 24, 87 + i * 32, TH.dim, 0);
    }

    S.rect(24, 206, 432, 1, TH.border);
    S.text(SS + "lE\u015fya / tu\u015f ba\u011flant\u0131lar\u0131", 24, 214, TH.text);
    S.text("sarj \u2192 sa\u011f t\u0131k (\u015farj)     patlama \u2192 sol t\u0131k (patlat)     main \u2192 panel", 24, 228, TH.yellow, 0);
    S.text("sbGiris / sbCikis \u2192 oyuncu tetikleyicileri     sbAcil \u2192 y\u00f6netici", 24, 242, TH.yellow, 0);
    S.text("S\u00fcper tan\u0131ma: yan\u0131ndaki \u201cS\u00fcper\u201d d\u00fc\u011fmesiyle i\u015faretle ya da di\u011fer g\u00fc\u00e7 scriptlerini kullananlar otomatik say\u0131l\u0131r.", 24, 260, TH.faint, 0);
    S.text("G\u00fcc\u00fc yananlar\u0131 geri vermek i\u00e7in S\u00fcperler sekmesinden \u201cGeri\u201d (yetkili).", 24, 274, TH.faint, 0);
}

function main(c)
{
    try
    {
        var p = oyuncuAl(c);

        if (p === null) return;

        if (sarjDevam(p.getStates()) || kuyrukOku(p).length > 0) loopBaslat(c, p);

        var nav = getNav(p);

        nav.tab = "rek";
        nav.toast = null;
        saveNav(p, nav);
        show(c, p, nav);
    }
    catch (err) { hataGoster(c, "main", err); }
}

function handler(c)
{
    try
    {
        var p = c.getSubject();

        if (!p) return;

        var ctx = p.getUIContext();

        if (!ctx || ctx.isClosed()) return;

        var id = String(ctx.getLast());

        if (id === "" || id === "null" || id === "undefined") return;

        var st = p.getStates();
        var nav = getNav(p);
        var parts = id.split(":");
        var kapat = false;

        if (parts[0] === "tab") nav.tab = parts[1];
        else if (parts[0] === "set") st.setNumber("sb_s_" + parts[1], Number(parts[2]));
        else if (parts[0] === "tg")
        {
            var key = "sb_s_" + parts[1];
            var def = parts[1] === "lethal" ? 0 : 1;

            st.setNumber(key, num(st, key, def) === 1 ? 0 : 1);
        }
        else if (parts[0] === "do")
        {
            if (parts[1] === "sarj")
            {
                if (!kullanabilirMi(p)) toast(nav, "Yetkin yok.", TH.red);
                else if (sarjDevam(st)) sarjDurdur(c, p, st);
                else if (!sarjBaslat(c, p, st)) toast(nav, "\u015earj ba\u015flat\u0131lamad\u0131.", TH.orange);
            }
            else if (parts[1] === "patlama")
            {
                if (patlamaBaslat(c, p)) kapat = true;
                else toast(nav, "Patlama ba\u015flat\u0131lamad\u0131 (eylem \u00e7ubu\u011funa bak).", TH.orange);
            }
        }
        else if (parts[0] === "cv")
        {
            if (!yonetici(p)) toast(nav, "Yetkin yok.", TH.red);
            else if (parts[1] === "geri") { cvGeriVer(c, parts[2]); toast(nav, "G\u00fc\u00e7 geri verildi."); }
            else if (parts[1] === "sup")
            {
                var h = cevrimici(c, parts[2]);

                if (h !== null && h !== undefined)
                {
                    var hs = h.getStates();

                    hs.setNumber("cv_v", num(hs, "cv_v", 0) === 1 ? 0 : 1);
                    toast(nav, num(hs, "cv_v", 0) === 1 ? "S\u00fcper olarak i\u015faretlendi." : "S\u00fcper i\u015fareti kald\u0131r\u0131ld\u0131.");
                }
            }
        }

        saveNav(p, nav);

        if (kapat) p.closeUI();
        else show(c, p, nav);
    }
    catch (err) { hataGoster(c, "handler", err); }
}