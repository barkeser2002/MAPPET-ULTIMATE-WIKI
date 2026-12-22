// =====================================================================
//   ENERGY BEAM  -  Enerji I\u015f\u0131n\u0131 ve Enerji Kalkan\u0131  (Mappet Script)  v1.0
//
//   * ENERJ\u0130 I\u015eINI: Menzil i\u00e7inde (k\u0131sa mesafe) bakt\u0131\u011f\u0131n yerleri HEDEF olarak i\u015faretlersin
//     (en fazla 5 nokta). "Ate\u015f" deyince etraf\u0131nda d\u00f6nen enerji k\u00fcrelerinden her
//     hedefe s\u0131rayla LAZER yaylar. I\u015f\u0131n\u0131n de\u011fdi\u011fi yerde patlama + hasar olur.
//     \u0130\u015faretlemeden tek seferlik "H\u0131zl\u0131 I\u015f\u0131n" da atabilirsin.
//   * ENERJ\u0130 KALKANI: etraf\u0131nda \u015feffaf bir enerji k\u00fcresi kurar. Gelen oklar/mermiler
//     k\u00fcreye \u00e7arp\u0131p yok olur, yakla\u015fanlar itilir, vuru\u015flar hasar vermez. Kalkan enerjisi
//     biter ya da \u00e7ok vuru\u015f al\u0131rsa K\u0130R\u0130LIR ve bir s\u00fcre bekler.
//   * ENERJ\u0130: her \u015fey tek bir enerji havuzundan harcan\u0131r ve kendili\u011finden dolar.
//
//   Script ad\u0131 Mappet panelinde "enerji_isini" olmal\u0131 (sonuna .js yazma).
//
//   BA\u011eLANTILAR (Mappet tetikleyicileri / e\u015fya olaylar\u0131)
//   -------------------------------------------------
//   main           -> GUI (radar + hedef listesi + ayarlar)
//   isaretle       -> bakt\u0131\u011f\u0131n noktay\u0131/varl\u0131\u011f\u0131 hedef olarak ekler        (\u00f6neri: sa\u011f t\u0131k)
//   ates           -> i\u015faretli t\u00fcm hedeflere lazer yaylar (i\u015faret yoksa H\u0131zl\u0131 I\u015f\u0131n)  (\u00f6neri: sol t\u0131k)
//   kalkanToggle   -> enerji kalkan\u0131n\u0131 a\u00e7ar/kapat\u0131r                         (\u00f6neri: shift + sa\u011f t\u0131k)
//   hedefTemizle   -> t\u00fcm i\u015faretleri siler
//   enerjiCikis    -> oyuncu \u00e7\u0131k\u0131\u015f\u0131 tetikleyicisi (kalkan\u0131 kapat\u0131r)
//   enerjiGiris    -> oyuncu giri\u015fi tetikleyicisi (d\u00f6ng\u00fcy\u00fc toparlar)
//   enerjiAcil     -> y\u00f6netici: herkesin kalkan\u0131n\u0131/i\u015faretlerini s\u0131f\u0131rlar
// =====================================================================

var AYAR = {
    kullanicilar: [],        // dolu ise sadece bu oyuncular (k\u00fc\u00e7\u00fck harf). Bo\u015f = herkes
    korumali: [],            // lazerden/ kalkan itmesinden etkilenmeyecek oyuncular (k\u00fc\u00e7\u00fck harf)
    maxIsaret: 5,            // en fazla i\u015faretli hedef
    enerjiMax: 100,
    yenilenmeSn: 6,          // saniyede dolan enerji (kalkan kapal\u0131yken)
    isinMaliyet: 10,         // her lazer i\u015f\u0131n\u0131n\u0131n enerjisi
    atesBeklemeMs: 1200,     // iki ate\u015f aras\u0131 bekleme
    isinGecikmeTick: 3,      // \u00e7oklu ate\u015fte i\u015f\u0131nlar aras\u0131 gecikme (tick)
    isinSureTick: 14,        // bir i\u015f\u0131n\u0131n g\u00f6r\u00fcn\u00fcr kalma s\u00fcresi
    hasarYaricap: 1.8,       // darbe yar\u0131\u00e7ap\u0131 (blok)
    hasarlar: [0, 6, 12, 24, 50],   // g\u00fc\u00e7 seviyesi 1..4 hasar\u0131 (HP)
    menzilSecenek: [10, 15, 20],    // "k\u0131sa mesafe" se\u00e7enekleri (blok)
    kalkanMaliyet: 15,       // kalkan a\u00e7ma enerjisi
    kalkanBakim: 1.5,        // a\u00e7\u0131kken saniyede enerji gideri
    kalkanHavuz: 100,        // kalkan dayan\u0131m\u0131
    kalkanYaricap: 2.5,
    kalkanVurusBedeli: 12,   // al\u0131nan her vuru\u015fta kalkandan d\u00fc\u015fen
    kalkanMermiBedeli: 5,    // yok edilen her mermide kalkandan d\u00fc\u015fen
    kalkanBeklemeSn: 8,      // kalkan k\u0131r\u0131l\u0131nca bekleme
    dongu: 2                 // ana d\u00f6ng\u00fc aral\u0131\u011f\u0131 (tick)
};

var RENKLER = [
    { ad: "Mavi", c: [0.15, 0.9, 1.0], rgb: 0x26e6ff },
    { ad: "K\u0131z\u0131l", c: [1.0, 0.15, 0.25], rgb: 0xff2640 },
    { ad: "Ye\u015fil", c: [0.2, 1.0, 0.4], rgb: 0x33ff66 },
    { ad: "Mor", c: [0.7, 0.3, 1.0], rgb: 0xb44dff },
    { ad: "Alt\u0131n", c: [1.0, 0.8, 0.2], rgb: 0xffcc33 },
    { ad: "Beyaz", c: [1.0, 1.0, 1.0], rgb: 0xffffff }
];

var GUC_ADI = ["", "D\u00fc\u015f\u00fck", "Orta", "Y\u00fcksek", "Y\u0131k\u0131c\u0131"];
var PROJ = /arrow|fireball|snowball|egg|trident|bullet|skull|spit|potion|thrown|firework|projectile|laser|rocket/;
var SS = "\u00a7";

// ---------------------------------------------------------------------
//  YARDIMCILAR
// ---------------------------------------------------------------------
function simdi() { return new Date().getTime(); }
function lc(s) { return String(s).toLowerCase(); }
function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
function C(a, rgb) { return (a << 24) | rgb; }
function rnd(a, b) { return a + Math.random() * (b - a); }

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

function hataGoster(c, yer, err)
{
    try
    {
        var satir = (err && err.lineNumber !== undefined) ? " (sat\u0131r " + err.lineNumber + ")" : "";

        c.getSubject().send(SS + "c[Energy Beam hatas\u0131 @" + yer + "] " + SS + "f" + String(err && err.message ? err.message : err) + satir);
    }
    catch (e2) { }
}

function mesaj(p, m)
{
    try { p.send(SS + "b[Energy Beam] " + SS + "f" + m); p.sendActionBar(SS + "b" + m); } catch (err) { }
}

function potion(ad)
{
    try { return mappet.getPotion(ad); } catch (err) { return null; }
}

function efektVer(p, ad, sure, seviye)
{
    try
    {
        var po = potion(ad);

        if (po !== null && po !== undefined) p.applyPotion(po, sure, seviye, false);
    }
    catch (err) { }
}

function efektAl(p, ad)
{
    try
    {
        var po = potion(ad);

        if (po !== null && po !== undefined) p.removePotion(po);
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

// d\u00fcnyaya par\u00e7ac\u0131k (yak\u0131ndaki herkes g\u00f6r\u00fcr)
function par(w, ad, x, y, z, n, dx, dy, dz, hiz)
{
    var t = ptip(ad);

    if (t === null) return;

    try { w.spawnParticles(t, true, x, y, z, n, dx, dy, dz, hiz); } catch (err) { }
}

// renkli toz: n=0 oldu\u011fu i\u00e7in dx,dy,dz = RGB (0..1)
function toz(w, x, y, z, col)
{
    par(w, "reddust", x, y, z, 0, Math.max(0.001, col[0]), Math.max(0.001, col[1]), Math.max(0.001, col[2]), 1.0);
}

function ses(w, olay, x, y, z, v, ton)
{
    try { w.playSound(olay, x, y, z, v, ton); } catch (err) { }
}

function kullanabilirMi(p)
{
    return AYAR.kullanicilar.length === 0 || AYAR.kullanicilar.indexOf(lc(p.getName())) >= 0;
}

function cevrimici(c, ad)
{
    try { return c.getServer().getPlayer(String(ad)); } catch (err) { return null; }
}

// ---------------------------------------------------------------------
//  OYUNCU AYARLARI, ENERJ\u0130, \u0130STAT\u0130ST\u0130K
// ---------------------------------------------------------------------
function ayarOku(st)
{
    return {
        col: clamp(num(st, "eb_s_col", 0), 0, RENKLER.length - 1),
        pow: clamp(num(st, "eb_s_pow", 2), 1, 4),
        rng: num(st, "eb_s_rng", 20),
        fx: clamp(num(st, "eb_s_fx", 2), 1, 3),
        pierce: num(st, "eb_s_pierce", 0) === 1,
        keep: num(st, "eb_s_keep", 0) === 1,
        push: num(st, "eb_s_push", 1) === 1,
        track: num(st, "eb_s_track", 1) === 1
    };
}

function kalkanDurumu(st) { return num(st, "eb_sk", 0); }     // 0 kapal\u0131, 1 a\u00e7\u0131k, 2 k\u0131r\u0131k (bekleme)

// kalkan kapal\u0131yken enerji tembel\u00e7e dolar
function enerjiOku(st)
{
    var e = num(st, "eb_e", AYAR.enerjiMax);
    var t = num(st, "eb_et", simdi());

    if (kalkanDurumu(st) !== 1)
    {
        e = Math.min(AYAR.enerjiMax, e + (simdi() - t) / 1000 * AYAR.yenilenmeSn);
    }

    return e;
}

function enerjiYaz(st, e)
{
    st.setNumber("eb_e", clamp(e, 0, AYAR.enerjiMax));
    st.setNumber("eb_et", simdi());
}

function istat(st, k, d) { st.setNumber(k, num(st, k, 0) + d); }

function isaretOku(st)
{
    var raw = str(st, "eb_mk");

    if (raw === "") return [];

    try { var a = JSON.parse(raw); return (a && a.length !== undefined) ? a : []; }
    catch (err) { return []; }
}

function isaretYaz(st, a) { st.setString("eb_mk", JSON.stringify(a)); }

function isinlariOku(p)
{
    var raw = mappet.get("eb.b." + lc(p.getName()));

    if (raw === null || raw === undefined) return [];

    try { var a = JSON.parse(String(raw)); return (a && a.length !== undefined) ? a : []; }
    catch (err) { return []; }
}

function isinlariYaz(p, a) { mappet.set("eb.b." + lc(p.getName()), JSON.stringify(a)); }

// ---------------------------------------------------------------------
//  HEDEF \u0130\u015eARETLEME
// ---------------------------------------------------------------------
// bak\u0131lan hedefi bulur: { ok, x, y, z, e, n, k, err }
function hedefBak(p, menzil)
{
    var r;

    try { r = p.rayTrace(menzil); } catch (err) { return { ok: false, err: "Hedef al\u0131namad\u0131." }; }

    if (r.isEntity())
    {
        var e = r.getEntity();

        if (e !== null && e !== undefined && !e.isSame(p))
        {
            var pos = e.getPosition();
            var h = 1;

            try { h = Number(e.getHeight()); } catch (e2) { }

            return { ok: true, x: pos.x, y: pos.y + h * 0.5, z: pos.z, e: String(e.getUniqueId()), n: String(e.getName()), k: "e" };
        }
    }

    if (r.isBlock())
    {
        var hp = r.getHitPosition();
        var id = "Blok";

        try
        {
            var bp = r.getBlock();

            id = String(p.getWorld().getBlock(Math.floor(bp.x), Math.floor(bp.y), Math.floor(bp.z)).getBlockId()).replace("minecraft:", "");
        }
        catch (e3) { }

        return { ok: true, x: hp.x, y: hp.y, z: hp.z, e: "", n: id, k: "b" };
    }

    return { ok: false, err: "Menzil i\u00e7inde (" + menzil + " blok) hedef yok." };
}

function isaretle(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) return;

        isaretEkle(c, p);
    }
    catch (err) { hataGoster(c, "isaretle", err); }
}

function isaretEkle(c, p)
{
    var st = p.getStates();

    if (!kullanabilirMi(p)) { mesaj(p, "Bu g\u00fcc\u00fc kullanamazs\u0131n."); return false; }

    var ayar = ayarOku(st);
    var mk = isaretOku(st);

    if (mk.length >= AYAR.maxIsaret) { mesaj(p, "En fazla " + AYAR.maxIsaret + " hedef i\u015faretlenebilir. Ate\u015f et ya da temizle."); return false; }

    var h = hedefBak(p, ayar.rng);

    if (!h.ok) { mesaj(p, h.err); return false; }

    mk.push({ x: h.x, y: h.y, z: h.z, e: h.e, n: h.n, k: h.k });
    isaretYaz(st, mk);

    var w = p.getWorld();

    ses(w, "minecraft:block.note.pling", h.x, h.y, h.z, 0.7, 1.6);
    par(w, "endRod", h.x, h.y, h.z, 12, 0.3, 0.3, 0.3, 0.05);
    mesaj(p, "Hedef " + mk.length + "/" + AYAR.maxIsaret + " i\u015faretlendi: " + trunc(h.n, 18));

    loopBaslat(c, p);

    return true;
}

function hedefTemizle(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) return;

        isaretYaz(p.getStates(), []);
        mesaj(p, "T\u00fcm hedefler temizlendi.");
    }
    catch (err) { hataGoster(c, "temizle", err); }
}

// ---------------------------------------------------------------------
//  ATE\u015e (lazer)
// ---------------------------------------------------------------------
function ates(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) return;

        atesEt(c, p);
    }
    catch (err) { hataGoster(c, "ates", err); }
}

function atesEt(c, p)
{
    var st = p.getStates();

    if (!kullanabilirMi(p)) { mesaj(p, "Bu g\u00fcc\u00fc kullanamazs\u0131n."); return false; }

    var now = simdi();

    if (now < num(st, "eb_cd", 0)) { mesaj(p, "I\u015f\u0131n \u015farj oluyor: " + Math.ceil((num(st, "eb_cd", 0) - now) / 1000) + " sn"); return false; }

    var ayar = ayarOku(st);
    var mk = isaretOku(st);
    var hedefler = [], i;

    if (mk.length === 0)
    {
        var h = hedefBak(p, ayar.rng);

        if (!h.ok) { mesaj(p, h.err); return false; }

        hedefler.push(h);
    }
    else
    {
        hedefler = mk;
    }

    var enerji = enerjiOku(st);
    var adet = Math.min(hedefler.length, Math.floor(enerji / AYAR.isinMaliyet));

    if (adet <= 0) { mesaj(p, "Enerji yetersiz! (" + Math.floor(enerji) + "/" + AYAR.isinMaliyet + ")"); return false; }

    var w = p.getWorld();
    var tt = Number(w.getTotalTime());
    var liste2 = isinlariOku(p);

    for (i = 0; i < adet; i++)
    {
        liste2.push({ i: i, t: tt + i * AYAR.isinGecikmeTick, x: hedefler[i].x, y: hedefler[i].y, z: hedefler[i].z, e: hedefler[i].e || "", d: 0 });
    }

    isinlariYaz(p, liste2);
    enerjiYaz(st, enerji - adet * AYAR.isinMaliyet);
    st.setNumber("eb_cd", now + AYAR.atesBeklemeMs);
    istat(st, "eb_st_beams", adet);

    if (mk.length > 0 && !ayar.keep) isaretYaz(st, mk.slice(adet));

    var pos = p.getPosition();

    ses(w, "minecraft:entity.guardian.attack", pos.x, pos.y, pos.z, 1.0, 1.4);

    if (adet < hedefler.length) mesaj(p, "Enerji yetti\u011fi kadar: " + adet + "/" + hedefler.length + " hedefe ate\u015flendi.");

    loopBaslat(c, p);

    return true;
}

// ---------------------------------------------------------------------
//  KALKAN
// ---------------------------------------------------------------------
function kalkanToggle(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) return;

        if (kalkanDurumu(p.getStates()) === 1) kalkanKapat(c, p, "Enerji kalkan\u0131 kapat\u0131ld\u0131.");
        else kalkanAc(c, p);
    }
    catch (err) { hataGoster(c, "kalkan", err); }
}

function kalkanAc(c, p)
{
    var st = p.getStates();

    if (!kullanabilirMi(p)) { mesaj(p, "Bu g\u00fcc\u00fc kullanamazs\u0131n."); return false; }
    if (kalkanDurumu(st) === 1) return false;

    var now = simdi();

    if (now < num(st, "eb_skc", 0)) { mesaj(p, "Kalkan yeniden kuruluyor: " + Math.ceil((num(st, "eb_skc", 0) - now) / 1000) + " sn"); return false; }

    var enerji = enerjiOku(st);

    if (enerji < AYAR.kalkanMaliyet) { mesaj(p, "Kalkan i\u00e7in enerji yetersiz! (" + AYAR.kalkanMaliyet + " gerekir)"); return false; }

    enerjiYaz(st, enerji - AYAR.kalkanMaliyet);
    st.setNumber("eb_sk", 1);
    st.setNumber("eb_sp", AYAR.kalkanHavuz);
    st.setNumber("eb_lt", now);
    st.setNumber("eb_lasthp", Number(p.getHp()));
    st.setNumber("eb_hurt", 0);

    var w = p.getWorld();
    var pos = p.getPosition();

    ses(w, "minecraft:block.beacon.activate", pos.x, pos.y, pos.z, 1.0, 1.5);
    par(w, "endRod", pos.x, pos.y + 1, pos.z, 40, 1.4, 1.0, 1.4, 0.15);
    mesaj(p, "Enerji kalkan\u0131 a\u00e7\u0131ld\u0131!");

    loopBaslat(c, p);

    return true;
}

function kalkanKapat(c, p, neden)
{
    var st = p.getStates();

    if (kalkanDurumu(st) !== 1) return;

    st.setNumber("eb_sk", 0);
    enerjiYaz(st, num(st, "eb_e", 0));
    efektAl(p, "resistance");

    var w = p.getWorld();
    var pos = p.getPosition();

    ses(w, "minecraft:block.beacon.deactivate", pos.x, pos.y, pos.z, 0.9, 1.3);
    par(w, "cloud", pos.x, pos.y + 1, pos.z, 20, 1.0, 0.8, 1.0, 0.05);

    if (neden !== "") mesaj(p, neden);
}

function kalkanKir(c, p)
{
    var st = p.getStates();
    var w = p.getWorld();
    var pos = p.getPosition();
    var col = RENKLER[ayarOku(st).col].c;

    st.setNumber("eb_sk", 2);
    st.setNumber("eb_sp", 0);
    st.setNumber("eb_skc", simdi() + AYAR.kalkanBeklemeSn * 1000);
    istat(st, "eb_st_brk", 1);
    enerjiYaz(st, num(st, "eb_e", 0));
    efektAl(p, "resistance");

    ses(w, "minecraft:block.glass.break", pos.x, pos.y, pos.z, 1.2, 0.7);
    ses(w, "minecraft:entity.generic.explode", pos.x, pos.y, pos.z, 0.6, 1.3);
    par(w, "explode", pos.x, pos.y + 1.2, pos.z, 3, 0.8, 0.6, 0.8, 0.0);

    for (var i = 0; i < 70; i++)
    {
        var th = rnd(0, Math.PI * 2), ph = Math.acos(rnd(-1, 1)), r = AYAR.kalkanYaricap;

        toz(w, pos.x + r * Math.sin(ph) * Math.cos(th), pos.y + 1.2 + r * Math.cos(ph), pos.z + r * Math.sin(ph) * Math.sin(th), col);
    }

    mesaj(p, "KALKAN K\u0130R\u0130LDI! " + AYAR.kalkanBeklemeSn + " sn sonra yeniden kurulabilir.");
}

// ---------------------------------------------------------------------
//  D\u00d6NG\u00dc
// ---------------------------------------------------------------------
function loopBaslat(c, p)
{
    var st = p.getStates();

    if (simdi() - num(st, "eb_hb", 0) < 3000) return;

    st.setNumber("eb_hb", simdi());

    try { c.scheduleScript("enerjiTick", 1); } catch (err) { }
}

function enerjiTick(c)
{
    var sonraki = AYAR.dongu;

    try { sonraki = dongu(c); }
    catch (err) { hataGoster(c, "tick", err); sonraki = 6; }

    if (sonraki > 0)
    {
        try { c.scheduleScript("enerjiTick", sonraki); } catch (e2) { }
    }
}

// dondurdu\u011fu de\u011fer: sonraki \u00e7a\u011fr\u0131ya tick (0 = d\u00f6ng\u00fc biter)
function dongu(c)
{
    var p0 = c.getSubject();

    if (p0 === null || p0 === undefined) return 0;

    var p = cevrimici(c, p0.getName());

    if (p === null || p === undefined) return 0;

    var st = p.getStates();
    var now = simdi();
    var w = p.getWorld();
    var tt = Number(w.getTotalTime());
    var ayar = ayarOku(st);
    var mk = isaretOku(st);
    var isinlar = isinlariOku(p);
    var kalkan = kalkanDurumu(st) === 1;

    st.setNumber("eb_hb", now);

    if (kalkan === false && mk.length === 0 && isinlar.length === 0)
    {
        st.setNumber("eb_hb", 0);   // d\u00f6ng\u00fc bitti: bir sonraki eylem hemen yeniden ba\u015flatabilsin

        return 0;
    }

    var pos = p.getPosition();

    // 1) enerji k\u00fcreleri (hedef/ate\u015f/kalkan varken)
    orbGorseli(w, p, pos, ayar, tt);

    // 2) hedef i\u015faretleri
    if (mk.length > 0 && tt % 4 === 0) isaretGorseli(c, w, mk, ayar, tt, st);

    // 3) i\u015f\u0131nlar
    if (isinlar.length > 0)
    {
        var kalanlar = [];

        for (var i = 0; i < isinlar.length; i++)
        {
            var b = isinlar[i];
            var yas = tt - b.t;

            if (yas < 0) { kalanlar.push(b); continue; }

            isinCiz(c, p, w, b, yas, ayar, tt);

            if (yas >= AYAR.isinGecikmeTick && !b.d)
            {
                b.d = 1;
                darbe(c, p, w, b, ayar, st);
            }

            if (yas <= AYAR.isinSureTick) kalanlar.push(b);
        }

        isinlariYaz(p, kalanlar);
    }

    // 4) kalkan
    if (kalkan) kalkanAdim(c, p, w, st, ayar, now, tt, pos);

    // 5) HUD
    if (tt % 10 === 0) hud(p, st, mk.length);

    return AYAR.dongu;
}

function hud(p, st, mkSay)
{
    var ks = kalkanDurumu(st);
    var kt = ks === 1 ? " " + SS + "3\u25c6 " + Math.round(num(st, "eb_sp", 0)) + "%" : (ks === 2 ? " " + SS + "c\u25c6 K\u0130R\u0130K" : "");

    try { p.sendActionBar(SS + "b\u26a1 " + Math.floor(enerjiOku(st)) + kt + (mkSay > 0 ? "  " + SS + "e\u25ce " + mkSay + "/" + AYAR.maxIsaret : "")); } catch (err) { }
}

// ---------------------------------------------------------------------
//  G\u00d6RSEL: k\u00fcreler, i\u015faretler, i\u015f\u0131n, darbe
// ---------------------------------------------------------------------
function orbKonum(pos, i, n, tt)
{
    var ang = tt * 0.11 + i * (Math.PI * 2 / n);

    return { x: pos.x + Math.cos(ang) * 1.15, y: pos.y + 1.85 + Math.sin(tt * 0.2 + i * 1.7) * 0.12, z: pos.z + Math.sin(ang) * 1.15 };
}

function orbGorseli(w, p, pos, ayar, tt)
{
    var col = RENKLER[ayar.col].c;

    for (var i = 0; i < 4; i++)
    {
        var o = orbKonum(pos, i, 4, tt);

        toz(w, o.x, o.y, o.z, col);
        toz(w, o.x + rnd(-0.08, 0.08), o.y + rnd(-0.08, 0.08), o.z + rnd(-0.08, 0.08), [1, 1, 1]);

        if (ayar.fx >= 2 && tt % 6 === 0) par(w, "endRod", o.x, o.y, o.z, 1, 0, 0, 0, 0.0);
    }
}

function isaretGorseli(c, w, mk, ayar, tt, st)
{
    var col = RENKLER[ayar.col].c;

    for (var i = 0; i < mk.length; i++)
    {
        var m = mk[i];
        var x = m.x, y = m.y, z = m.z;

        if (m.e !== "" && ayar.track)
        {
            try
            {
                var en = c.getServer().getEntity(m.e);

                if (en !== null && en !== undefined)
                {
                    var ep = en.getPosition();

                    x = ep.x; y = ep.y + Number(en.getHeight()) * 0.5; z = ep.z;
                }
            }
            catch (err) { }
        }

        // d\u00f6nen hedef halkas\u0131
        for (var k = 0; k < 8; k++)
        {
            var a = tt * 0.25 + k * Math.PI / 4;

            toz(w, x + Math.cos(a) * 0.7, y, z + Math.sin(a) * 0.7, col);
        }

        toz(w, x, y + 0.9, z, [1, 1, 1]);
        toz(w, x, y - 0.9, z, [1, 1, 1]);
    }
}

// bir i\u015f\u0131n\u0131n o anki g\u00f6r\u00fcnt\u00fcs\u00fc
function isinCiz(c, p, w, b, yas, ayar, tt)
{
    var pos = p.getPosition();
    var o = orbKonum(pos, b.i % 4, 4, tt);
    var tx = b.x, ty = b.y, tz = b.z;

    if (b.e !== "" && ayar.track)
    {
        try
        {
            var en = c.getServer().getEntity(b.e);

            if (en !== null && en !== undefined)
            {
                var ep = en.getPosition();

                tx = ep.x; ty = ep.y + Number(en.getHeight()) * 0.5; tz = ep.z;
            }
        }
        catch (err) { }
    }

    var uzama = clamp((yas + 1) / AYAR.isinGecikmeTick, 0, 1);
    var sol = clamp(1 - (yas - AYAR.isinGecikmeTick - 4) / (AYAR.isinSureTick - AYAR.isinGecikmeTick - 4), 0, 1);
    var hx = o.x + (tx - o.x) * uzama, hy = o.y + (ty - o.y) * uzama, hz = o.z + (tz - o.z) * uzama;
    var dx = hx - o.x, dy = hy - o.y, dz = hz - o.z;
    var uzun = Math.sqrt(dx * dx + dy * dy + dz * dz);
    var col = RENKLER[ayar.col].c;
    var adim = [0, 0.9, 0.6, 0.4][ayar.fx];
    var n = Math.max(2, Math.floor(uzun / adim));

    for (var i = 0; i <= n; i++)
    {
        var f = i / n;
        var x = o.x + dx * f, y = o.y + dy * f, z = o.z + dz * f;

        toz(w, x, y, z, [1, 1, 1]);                                   // beyaz \u00e7ekirdek

        if (Math.random() < sol)
        {
            toz(w, x + rnd(-0.07, 0.07), y + rnd(-0.07, 0.07), z + rnd(-0.07, 0.07), col);    // renkli hare

            if (ayar.fx >= 2 && i % 3 === 0) toz(w, x + rnd(-0.18, 0.18), y + rnd(-0.18, 0.18), z + rnd(-0.18, 0.18), col);
        }

        if (ayar.fx >= 3 && i % 4 === 0) par(w, "endRod", x, y, z, 1, 0, 0, 0, 0.0);
    }

    // k\u00fcre \u00e7\u0131k\u0131\u015f\u0131 parlamas\u0131
    if (yas === 0) par(w, "flame", o.x, o.y, o.z, 6, 0.1, 0.1, 0.1, 0.02);
}

// i\u015f\u0131n hedefe ula\u015ft\u0131: patlama + hasar
function darbe(c, p, w, b, ayar, st)
{
    var x = b.x, y = b.y, z = b.z, i;

    if (b.e !== "" && ayar.track)
    {
        try
        {
            var en = c.getServer().getEntity(b.e);

            if (en !== null && en !== undefined)
            {
                var ep = en.getPosition();

                x = ep.x; y = ep.y + Number(en.getHeight()) * 0.5; z = ep.z;
            }
        }
        catch (err) { }
    }

    var col = RENKLER[ayar.col].c;
    var R = AYAR.hasarYaricap;

    // g\u00f6rsel: flas, halka, k\u0131v\u0131lc\u0131m
    par(w, "explode", x, y, z, 1, 0, 0, 0, 0.0);
    par(w, "flame", x, y, z, 18, 0.5, 0.5, 0.5, 0.08);
    par(w, "endRod", x, y, z, 24, 0.7, 0.7, 0.7, 0.18);

    for (i = 0; i < 36; i++)
    {
        var a = i * Math.PI / 18;

        toz(w, x + Math.cos(a) * R, y, z + Math.sin(a) * R, col);
        toz(w, x + Math.cos(a) * R * 0.55, y + 0.1, z + Math.sin(a) * R * 0.55, [1, 1, 1]);
    }

    ses(w, "minecraft:entity.generic.explode", x, y, z, 0.7, 1.6);
    ses(w, "minecraft:entity.firework.twinkle", x, y, z, 1.0, 1.2);

    // hasar
    var hasar = AYAR.hasarlar[ayar.pow];
    var vurulan = {};
    var kime = liste(w.getEntities(x, y, z, R + 0.6));
    var adet = 0;

    for (i = 0; i < kime.length; i++)
    {
        var e = kime[i];

        if (!gecerliHedef(p, e)) continue;

        if (hasarVer(p, e, hasar))
        {
            vurulan[String(e.getUniqueId())] = true;
            adet++;
            vurusEtkisi(e, p, 0.5);
            istat(st, "eb_st_dmg", hasar);
        }
    }

    // delici \u0131\u015f\u0131n: hat boyunca yar\u0131 hasar
    if (ayar.pierce)
    {
        var pos = p.getPosition();
        var o = orbKonum(pos, b.i % 4, 4, Number(w.getTotalTime()));
        var dx = x - o.x, dy = y - o.y, dz = z - o.z;
        var L = Math.sqrt(dx * dx + dy * dy + dz * dz);
        var n = Math.floor(L);

        for (i = 1; i < n; i++)
        {
            var f = i / n;
            var yak = liste(w.getEntities(o.x + dx * f, o.y + dy * f, o.z + dz * f, 0.9));

            for (var j = 0; j < yak.length; j++)
            {
                var e2 = yak[j];

                if (!gecerliHedef(p, e2) || vurulan[String(e2.getUniqueId())]) continue;

                if (hasarVer(p, e2, hasar * 0.5))
                {
                    vurulan[String(e2.getUniqueId())] = true;
                    istat(st, "eb_st_dmg", hasar * 0.5);
                    vurusEtkisi(e2, p, 0.25);
                }
            }
        }
    }
}

function gecerliHedef(p, e)
{
    if (e === null || e === undefined || e.isSame(p)) return false;

    try { if (!e.isLivingBase()) return false; } catch (err) { return false; }

    if (e.isPlayer())
    {
        if (AYAR.korumali.indexOf(lc(e.getName())) >= 0) return false;

        try { var gm = e.getGameMode(); if (gm === 1 || gm === 3) return false; } catch (e3) { }
    }

    return true;
}

function hasarVer(p, e, miktar)
{
    try { e.damageAs(p, miktar); return true; } catch (err) { }

    try { e.damage(miktar); return true; } catch (e2) { }

    return false;
}

// patlama noktas\u0131ndan uzak ve hafif yukar\u0131 it
function vurusEtkisi(e, p, guc)
{
    try
    {
        var a = e.getPosition(), b = p.getPosition();
        var dx = a.x - b.x, dz = a.z - b.z;
        var l = Math.sqrt(dx * dx + dz * dz) || 1;

        e.addMotion(dx / l * guc, 0.25, dz / l * guc);
    }
    catch (err) { }
}

// ---------------------------------------------------------------------
//  KALKAN ADIMI
// ---------------------------------------------------------------------
function kalkanAdim(c, p, w, st, ayar, now, tt, pos)
{
    var dt = clamp((now - num(st, "eb_lt", now)) / 1000, 0, 1);
    var havuz = num(st, "eb_sp", 0);
    var e = num(st, "eb_e", 0) - AYAR.kalkanBakim * dt;
    var R = AYAR.kalkanYaricap;
    var cx = pos.x, cy = pos.y + 1.1, cz = pos.z;
    var i;

    st.setNumber("eb_lt", now);

    // koruma: Diren\u00e7 V (hasar tamamen s\u0131f\u0131rlan\u0131r)
    efektVer(p, "resistance", 40, 4);

    // vuru\u015f alg\u0131la (HurtTime y\u00fckselen kenar\u0131) + can d\u00fc\u015f\u00fc\u015f\u00fc geri alma
    var ht = 0;

    try { ht = Number(p.getFullData().getInt("HurtTime")); } catch (err) { }

    var son = num(st, "eb_hurt", 0);
    var hp = 0;

    try { hp = Number(p.getHp()); } catch (e2) { }

    var lastHp = num(st, "eb_lasthp", hp);
    var hpDus = hp < lastHp - 0.01;

    if (hpDus) { try { p.setHp(lastHp); hp = lastHp; } catch (e3) { } }

    st.setNumber("eb_lasthp", hp);
    st.setNumber("eb_hurt", ht);

    var vuruldu = (ht >= 8 && son < 8) || hpDus;

    if (vuruldu)
    {
        havuz -= AYAR.kalkanVurusBedeli;
        kalkanVurus(w, p, cx, cy, cz, R, ayar);
    }

    // mermileri yok et
    var yak = liste(w.getEntities(cx, cy, cz, R + 1.2));

    for (i = 0; i < yak.length; i++)
    {
        var en = yak[i];

        if (en === null || en === undefined || en.isSame(p)) continue;

        var living = false;

        try { living = en.isLivingBase(); } catch (e4) { }

        var ep = en.getPosition();
        var dx = ep.x - cx, dy = ep.y - cy, dz = ep.z - cz;
        var d = Math.sqrt(dx * dx + dy * dy + dz * dz);

        if (!living)
        {
            var id = "";

            try { id = lc(en.getEntityId()); } catch (e5) { }

            if (PROJ.test(id) && d <= R + 0.8)
            {
                try { en.remove(); } catch (e6) { }

                havuz -= AYAR.kalkanMermiBedeli;
                kalkanVurus(w, p, ep.x, ep.y, ep.z, 0.3, ayar);
            }
        }
        else if (ayar.push && d < R && !(en.isPlayer() && AYAR.korumali.indexOf(lc(en.getName())) >= 0))
        {
            // yakla\u015fanlar\u0131 nazik\u00e7e it
            var l = Math.sqrt(dx * dx + dz * dz) || 1;

            try { en.addMotion(dx / l * 0.28, 0.06, dz / l * 0.28); } catch (e7) { }
        }
    }

    // kalkan k\u00fcresi
    kureGorseli(w, cx, cy, cz, R, ayar, havuz, tt);

    st.setNumber("eb_sp", Math.max(0, havuz));
    st.setNumber("eb_e", Math.max(0, e));

    if (havuz <= 0) { kalkanKir(c, p); return; }

    if (e <= 0)
    {
        st.setNumber("eb_e", 0);
        kalkanKapat(c, p, "Enerji bitti, kalkan kapand\u0131!");
    }
}

function kalkanVurus(w, p, x, y, z, R, ayar)
{
    var col = RENKLER[ayar.col].c;
    var pos = p.getPosition();
    var dx = x - pos.x, dz = z - pos.z;
    var l = Math.sqrt(dx * dx + dz * dz) || 1;
    var bx = pos.x + dx / l * R, bz = pos.z + dz / l * R;

    par(w, "crit", bx, y, bz, 14, 0.3, 0.4, 0.3, 0.4);

    for (var i = 0; i < 18; i++) toz(w, bx + rnd(-0.6, 0.6), y + rnd(-0.6, 0.6), bz + rnd(-0.6, 0.6), i % 3 === 0 ? [1, 1, 1] : col);

    ses(w, "minecraft:block.anvil.land", x, y, z, 0.5, 1.8);
    ses(w, "minecraft:entity.firework.twinkle", x, y, z, 0.7, 1.5);
}

function kureGorseli(w, cx, cy, cz, R, ayar, havuz, tt)
{
    var oran = clamp(havuz / AYAR.kalkanHavuz, 0, 1);
    var col = oran > 0.3 ? RENKLER[ayar.col].c : [1.0, 0.25, 0.2];
    var n = [0, 10, 18, 30][ayar.fx];

    // k\u00fcre y\u00fczeyi: rastgele noktalar + d\u00f6nen e\u015fit halkalar (hex hissi)
    for (var i = 0; i < n; i++)
    {
        var th = rnd(0, Math.PI * 2), ph = Math.acos(rnd(-1, 1));

        toz(w, cx + R * Math.sin(ph) * Math.cos(th), cy + R * Math.cos(ph), cz + R * Math.sin(ph) * Math.sin(th), col);
    }

    var halka = tt * 0.15;

    for (var k = 0; k < 12; k++)
    {
        var a = halka + k * Math.PI / 6;

        toz(w, cx + Math.cos(a) * R, cy + Math.sin(tt * 0.1) * R * 0.9, cz + Math.sin(a) * R, col);
    }

    // d\u00fc\u015f\u00fck dayan\u0131mda titre\u015fim
    if (oran < 0.3 && tt % 6 === 0) par(w, "crit", cx, cy, cz, 6, R * 0.6, R * 0.6, R * 0.6, 0.2);
}

// ---------------------------------------------------------------------
//  ARAY\u00dcZ (GUI)
// ---------------------------------------------------------------------
var W = 460, H = 322;

var TH = {
    bg: 0x050a12, panel: 0x0a1320, card: 0x0f1d30, card2: 0x15304e, border: 0x1f4a73,
    cyan: 0x26e6ff, blue: 0x2b8cff, green: 0x4dffa6, red: 0xff4d6d, gold: 0xffd24a, orange: 0xffa94d, violet: 0xb44dff,
    text: 0xe6f6ff, dim: 0x7fa4c4, faint: 0x4a6a88
};

var BTN = {
    primary: { top: 0x3fe8ff, bot: 0x0a88b8, fg: 0x021018 },
    danger: { top: 0xff5a78, bot: 0xa3152f, fg: 0xffffff },
    success: { top: 0x4dffa6, bot: 0x14946a, fg: 0x021a10 },
    secondary: { top: 0x24557f, bot: 0x173a58, fg: 0xe6f6ff },
    ghost: { top: 0x15304e, bot: 0x0f1d30, fg: 0x9fc4e0 },
    disabled: { top: 0x13222f, bot: 0x0e1822, fg: 0x4a6a88 }
};

function tw(s) { return Math.round(String(s).length * 5.5); }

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
    this.rect(x, y, w, h, 0x03070c);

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

// halka: noktalarla \u00e7izilir
Pen.prototype.ring = function (cx, cy, r, rgb, a, adim)
{
    var step = adim || 3;

    for (var d = 0; d < 360; d += step)
    {
        var an = d * Math.PI / 180;

        this.rect(cx + Math.round(Math.cos(an) * r), cy + Math.round(Math.sin(an) * r), 1, 1, rgb, a);
    }
};

function Shell(c, p)
{
    this.c = c;
    this.p = p;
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
        var col = opts[i].rgb === undefined ? TH.cyan : opts[i].rgb;

        this.rect(cx - 1, y - 1, cw + 2, 20, on ? col : TH.border);
        this.grad(cx, y, cw, 18, on ? mixc(col, 0x000000, 0.55) : TH.card2, on ? mixc(col, 0x000000, 0.75) : TH.card);

        if (opts[i].rgb !== undefined) this.rect(cx + 2, y + 2, 4, 14, col);

        this.text(opts[i].label, cx + cw / 2 + (opts[i].rgb !== undefined ? 2 : 0), y + 5, on ? 0xffffff : TH.dim, 0.5);
        this.click(prefix + ":" + opts[i].v, cx, y, cw, 18, opts[i].tip);
    }
};

Shell.prototype.toggle = function (id, label, x, y, w, on, tip)
{
    this.rect(x - 1, y - 1, w + 2, 20, on ? TH.green : TH.border);
    this.grad(x, y, w, 18, on ? 0x1c7a58 : TH.card2, on ? 0x105a3e : TH.card);
    this.text((on ? "\u2714 " : "\u25cb ") + label, x + w / 2, y + 5, on ? 0xffffff : TH.dim, 0.5);
    this.click(id, x, y, w, 18, tip);
};

function mixc(a, b, t)
{
    var ar = (a >> 16) & 255, ag = (a >> 8) & 255, ab = a & 255;
    var br = (b >> 16) & 255, bg = (b >> 8) & 255, bb = b & 255;

    return (Math.round(ar + (br - ar) * t) << 16) | (Math.round(ag + (bg - ag) * t) << 8) | Math.round(ab + (bb - ab) * t);
}

var TABLAR = [{ id: "ctl", label: "Kontrol" }, { id: "set", label: "Ayarlar" }, { id: "guide", label: "Rehber" }];

function getNav(p)
{
    var raw = mappet.get("eb.nav." + lc(p.getName()));
    var nav = null;

    try { nav = JSON.parse(String(raw)); } catch (err) { nav = null; }

    if (!nav || typeof nav !== "object") nav = { tab: "ctl" };

    return nav;
}

function saveNav(p, nav) { mappet.set("eb.nav." + lc(p.getName()), JSON.stringify(nav)); }

function toast(nav, t, c) { nav.toast = { t: t, c: c === undefined ? TH.green : c, ts: simdi() }; }

// ---- radar: oyuncu merkezde, \u00f6n yukar\u0131; i\u015faretler noktalar
function radar(S, cx, cy, R, p, st, mk, ayar, tt)
{
    var kalkan = kalkanDurumu(st) === 1;
    var rot = p.getRotations();
    var yaw = Number(rot.y) * Math.PI / 180;
    var pos = p.getPosition();
    var ol = ayar.rng;
    var olcek = R / ol;
    var i;

    S.circle(cx, cy, R + 3, TH.border, 0xff);
    S.circle(cx, cy, R + 1, 0x03101a, 0xff);

    // arkaplan \u0131zgara + halkalar
    for (i = 1; i <= 4; i++) S.ring(cx, cy, Math.round(R * i / 4), TH.cyan, i === 4 ? 0x90 : 0x38, i === 4 ? 2 : 4);

    S.rect(cx - R, cy, R * 2, 1, TH.cyan, 0x30);
    S.rect(cx, cy - R, 1, R * 2, TH.cyan, 0x30);

    // \u00f6n koni (g\u00f6r\u00fc\u015f a\u00e7\u0131s\u0131)
    for (i = 0; i < 40; i++)
    {
        var f = i / 40;

        S.rect(cx - Math.round(R * f * 0.55), cy - Math.round(R * f), 1, 1, TH.cyan, 0x55);
        S.rect(cx + Math.round(R * f * 0.55), cy - Math.round(R * f), 1, 1, TH.cyan, 0x55);
    }

    S.grad(cx - 18, cy - R + 2, 36, 20, TH.cyan, 0x03101a, 0x28);

    // mesafe etiketleri
    S.text(Math.round(ol / 2) + "m", cx + 3, cy - Math.round(R / 2) - 4, TH.faint, 0);
    S.text(ol + "m", cx + 3, cy - R + 4, TH.faint, 0);
    S.text("\u00d6N", cx, cy - R - 12, TH.dim, 0.5);

    // i\u015faretler
    for (i = 0; i < mk.length; i++)
    {
        var dx = mk[i].x - pos.x, dz = mk[i].z - pos.z;
        var fwd = -Math.sin(yaw) * dx + Math.cos(yaw) * dz;
        var rgt = -Math.cos(yaw) * dx - Math.sin(yaw) * dz;
        var px = Math.round(rgt * olcek), py = Math.round(-fwd * olcek);
        var d = Math.sqrt(px * px + py * py);

        if (d > R - 5) { px = Math.round(px * (R - 5) / d); py = Math.round(py * (R - 5) / d); }

        var rx = cx + px, ry = cy + py;
        var col = mk[i].k === "e" ? TH.red : TH.gold;

        S.circle(rx, ry, 6, col, 0x40);
        S.rect(rx - 3, ry - 3, 7, 7, col, 0xff);
        S.rect(rx - 2, ry - 2, 5, 5, 0x03101a, 0xff);
        S.text(String(i + 1), rx, ry - 3, col, 0.5);
    }

    // oyuncu
    if (kalkan)
    {
        S.ring(cx, cy, Math.round(AYAR.kalkanYaricap * olcek) + 3, TH.cyan, 0xff, 5);
        S.circle(cx, cy, Math.round(AYAR.kalkanYaricap * olcek) + 3, TH.cyan, 0x18);
    }

    S.circle(cx, cy, 4, TH.cyan, 0xff);
    S.circle(cx, cy, 2, 0xffffff, 0xff);
    S.rect(cx - 1, cy - 9, 3, 5, 0xffffff, 0xff);
}

function show(c, p, nav)
{
    var st = p.getStates();
    var ayar = ayarOku(st);
    var mk = isaretOku(st);
    var now = simdi();
    var tt = 0;

    try { tt = Number(p.getWorld().getTotalTime()); } catch (err) { }

    var S = new Shell(c, p);
    var g = S.bg;
    var enerji = enerjiOku(st);
    var ks = kalkanDurumu(st);
    var kalanSk = Math.max(0, Math.ceil((num(st, "eb_skc", 0) - now) / 1000));

    if (ks === 2 && kalanSk === 0) { st.setNumber("eb_sk", 0); ks = 0; }

    // --- \u00e7er\u00e7eve
    g.rect(0, 0, W, H, TH.bg, 0xfa);
    g.rect(0, 58, W, H - 58, TH.panel);
    g.grad(0, 0, W, 36, 0x0e3a5c, 0x07121e);
    g.grad(0, 36, W / 2, 2, TH.blue, TH.cyan);
    g.grad(W / 2, 36, W / 2, 2, TH.cyan, TH.green);

    g.text("\u26a1 ENERGY BEAM", 14, 9, TH.cyan, 0);
    g.text("Enerji I\u015f\u0131n\u0131 & Enerji Kalkan\u0131", 14, 23, TH.dim, 0);

    var durum = ks === 1 ? "KALKAN A\u00c7IK" : (ks === 2 ? "KALKAN K\u0130R\u0130K" : (mk.length > 0 ? "H\u0130ZALANDI" : "HAZIR"));
    var dr = ks === 1 ? TH.cyan : (ks === 2 ? TH.red : (mk.length > 0 ? TH.gold : TH.green));

    g.pill(W - 14, 13, durum, dr, 1);

    var x = 10;

    for (var i = 0; i < TABLAR.length; i++)
    {
        var t = TABLAR[i], on = (nav.tab === t.id), w = tw(t.label) + 24;

        g.rect(x, 40, w, 18, on ? TH.card2 : 0x08101a);
        g.rect(x, 40, w, 1, on ? TH.cyan : TH.border);

        if (on) g.rect(x, 57, w, 1, TH.cyan);

        g.text(t.label, x + w / 2, 45, on ? TH.cyan : TH.dim, 0.5);
        S.click("tab:" + t.id, x, 40, w, 18);
        x += w + 3;
    }

    g.rect(0, H - 20, W, 20, 0x060d16);
    g.rect(0, H - 20, W, 1, TH.border);
    g.text("\u2726 Athena Roleplay  \u2022  v1.0", W - 12, H - 14, TH.faint, 1);

    var tt2 = nav.toast;

    if (tt2 && now - tt2.ts < 8000) g.text(tt2.t, 12, H - 14, tt2.c === undefined ? TH.green : tt2.c, 0);
    else g.text("ESC ile kapat", 12, H - 14, TH.faint, 0);

    if (nav.tab === "set") ekranAyar(S, st, ayar);
    else if (nav.tab === "guide") ekranRehber(S, st);
    else ekranKontrol(S, c, p, st, ayar, mk, enerji, ks, kalanSk, tt);

    p.openUI(S.ui);
}

function ekranKontrol(S, c, p, st, ayar, mk, enerji, ks, kalanSk, tt)
{
    var izin = kullanabilirMi(p);

    // sol: radar
    S.card(12, 64, 200, 206, TH.cyan);
    S.text("HEDEF RADARI", 112, 70, TH.dim, 0.5);
    radar(S, 112, 172, 78, p, st, mk, ayar, tt);

    S.text("Menzil " + ayar.rng + " blok  \u2022  " + mk.length + "/" + AYAR.maxIsaret + " hedef", 112, 254, TH.dim, 0.5);

    S.text("I\u015f\u0131n: " + SS + "b" + num(st, "eb_st_beams", 0) + SS + "7   Hasar: " + SS + "c" + Math.floor(num(st, "eb_st_dmg", 0)) + SS + "7   K\u0131r\u0131lan kalkan: " + SS + "e" + num(st, "eb_st_brk", 0), 112, 278, TH.dim, 0.5);
    S.text("\u0130\u015faret: bak + sa\u011f t\u0131k  \u2022  Ate\u015f: sol t\u0131k", 112, 291, TH.faint, 0.5);

    // sa\u011f \u00fcst: enerji
    S.card(224, 64, 224, 38, TH.cyan);
    S.text("ENERJ\u0130", 236, 70, TH.dim, 0);
    S.text(Math.floor(enerji) + " / " + AYAR.enerjiMax, 438, 70, TH.cyan, 1);
    S.bar(236, 83, 200, 10, enerji / AYAR.enerjiMax, enerji > 30 ? 0x6df0ff : 0xff8a5c, enerji > 30 ? 0x0a88b8 : 0xb3321a);

    // kalkan
    var kcol = ks === 1 ? TH.cyan : (ks === 2 ? TH.red : TH.dim);

    S.card(224, 108, 224, 42, kcol);
    S.text("ENERJ\u0130 KALKANI", 236, 114, TH.dim, 0);
    S.text(ks === 1 ? Math.round(num(st, "eb_sp", 0)) + "%" : (ks === 2 ? "K\u0130R\u0130K \u2022 " + kalanSk + " sn" : "kapal\u0131"), 438, 114, kcol, 1);
    S.bar(236, 128, 124, 10, ks === 1 ? num(st, "eb_sp", 0) / AYAR.kalkanHavuz : 0, 0x6df0ff, 0x1c5fd6);
    S.button("ac:shield", ks === 1 ? "Kapat" : "A\u00e7", 366, 124, 72, 18, ks === 1 ? "danger" : "success", izin ? "Kalkan: " + AYAR.kalkanMaliyet + " enerji" : "", !izin || ks === 2);

    // hedef listesi
    S.text(SS + "lHedefler", 224, 156, TH.text);

    var pos = p.getPosition();

    if (mk.length === 0)
    {
        S.text("\u0130\u015faretli hedef yok.", 336, 192, TH.faint, 0.5);
        S.text("Bir yere bak ve \u201c\u0130\u015faretle\u201d.", 336, 205, TH.faint, 0.5);
    }

    for (var i = 0; i < mk.length; i++)
    {
        var y = 168 + i * 16;
        var m = mk[i];
        var d = Math.sqrt(Math.pow(m.x - pos.x, 2) + Math.pow(m.y - pos.y, 2) + Math.pow(m.z - pos.z, 2));
        var col = m.k === "e" ? TH.red : TH.gold;

        S.rect(224, y, 224, 14, TH.card);
        S.rect(224, y, 3, 14, col);
        S.text(String(i + 1), 233, y + 3, col, 0);
        S.text(trunc(m.n, 14), 246, y + 3, TH.text, 0);
        S.text(d.toFixed(1) + "m", 396, y + 3, d > ayar.rng + 3 ? TH.red : TH.dim, 1);
        S.button("mk:del:" + i, "\u2716", 402, y, 24, 14, "ghost", "Hedefi sil");
    }

    // eylemler
    S.button("ac:mark", "\u25ce \u0130\u015eARETLE", 224, 254, 106, 24, "secondary", "Bakt\u0131\u011f\u0131n yeri hedef ekle", !izin);
    S.button("ac:fire", "\u26a1 ATE\u015e!", 336, 254, 112, 24, "primary", mk.length ? "T\u00fcm hedeflere lazer yayl\u0131r" : "\u0130\u015faret yok: bakt\u0131\u011f\u0131n yere h\u0131zl\u0131 \u0131\u015f\u0131n", !izin);
    S.button("ac:quick", "H\u0131zl\u0131 I\u015f\u0131n (bakt\u0131\u011f\u0131n yer)", 224, 282, 160, 20, "ghost", "\u0130\u015faretlemeden tek \u0131\u015f\u0131n at", !izin);
    S.button("ac:clear", "Temizle", 390, 282, 58, 20, "ghost", "T\u00fcm i\u015faretleri sil", mk.length === 0);
}

function ekranAyar(S, st, ayar)
{
    S.card(12, 64, 436, 244, TH.cyan);

    S.text(SS + "lI\u015f\u0131n rengi", 26, 72, TH.text);

    var cs = [];

    for (var i = 0; i < RENKLER.length; i++) cs.push({ v: i, label: RENKLER[i].ad, rgb: RENKLER[i].rgb });

    S.chips("set:col", cs, 26, 86, 408, 4, ayar.col);

    S.text(SS + "lI\u015f\u0131n g\u00fcc\u00fc  " + SS + "7(hasar)", 26, 114, TH.text);
    S.chips("set:pow", [1, 2, 3, 4].map(function (v) { return { v: v, label: GUC_ADI[v] + " (" + AYAR.hasarlar[v] + ")" }; }), 26, 128, 408, 4, ayar.pow);

    S.text(SS + "lMenzil  " + SS + "7(k\u0131sa mesafe)", 26, 156, TH.text);
    S.chips("set:rng", AYAR.menzilSecenek.map(function (v) { return { v: v, label: v + " blok" }; }), 26, 170, 408, 4, ayar.rng);

    S.text(SS + "lEfekt yo\u011funlu\u011fu", 26, 198, TH.text);
    S.chips("set:fx", [{ v: 1, label: "D\u00fc\u015f\u00fck" }, { v: 2, label: "Orta" }, { v: 3, label: "Y\u00fcksek" }], 26, 212, 408, 4, ayar.fx);

    S.toggle("tg:pierce", "Delici \u0131\u015f\u0131n", 26, 242, 198, ayar.pierce, "I\u015f\u0131n hatt\u0131ndaki herkese yar\u0131m hasar");
    S.toggle("tg:keep", "Hedefleri koru", 234, 242, 200, ayar.keep, "Ate\u015f ettikten sonra i\u015faretler silinmez");
    S.toggle("tg:push", "Kalkan iter", 26, 268, 198, ayar.push, "Yakla\u015fanlar\u0131 kalkan geri iter");
    S.toggle("tg:track", "Hedef takibi", 234, 268, 200, ayar.track, "\u0130\u015faretli varl\u0131klar\u0131 hareket ettik\u00e7e izle");
}

function ekranRehber(S, st)
{
    S.card(12, 64, 436, 244, TH.cyan);

    var satirlar = [
        [TH.cyan, "\u26a1 ENERJ\u0130 I\u015eINI", "Bakt\u0131\u011f\u0131n noktalar\u0131 i\u015faretle (en fazla " + AYAR.maxIsaret + "), sonra ate\u015f et."],
        [TH.text, "", "Her hedefe etraf\u0131ndaki k\u00fcrelerden s\u0131rayla lazer yaylar; de\u011fdi\u011fi yerde patlama + hasar."],
        [TH.text, "", "\u0130\u015faretlemeden H\u0131zl\u0131 I\u015f\u0131n ile bakt\u0131\u011f\u0131n yere tek \u0131\u015f\u0131n da atabilirsin."],
        [TH.cyan, "\u25c6 ENERJ\u0130 KALKANI", "Etraf\u0131nda enerji k\u00fcresi kurar: mermiler yok olur, yakla\u015fanlar itilir,"],
        [TH.text, "", "vuru\u015flar hasar vermez. Dayan\u0131m biterse kalkan K\u0130R\u0130L\u0131r ve " + AYAR.kalkanBeklemeSn + " sn bekler."],
        [TH.cyan, "\u2726 ENERJ\u0130", "Her \u0131\u015f\u0131n " + AYAR.isinMaliyet + ", kalkan a\u00e7mak " + AYAR.kalkanMaliyet + " enerji; kalkan a\u00e7\u0131kken saniyede " + AYAR.kalkanBakim + " gider."],
        [TH.text, "", "Kalkan kapal\u0131yken enerji saniyede " + AYAR.yenilenmeSn + " dolar."]
    ];

    var y = 76;

    for (var i = 0; i < satirlar.length; i++)
    {
        var s = satirlar[i];

        if (s[1] !== "") { S.text(SS + "l" + s[1], 26, y, s[0], 0); y += 12; }

        S.text(s[2], 26, y, TH.dim, 0);
        y += 14;
    }

    S.rect(26, y + 4, 408, 1, TH.border);
    S.text(SS + "lE\u015fya / tu\u015f ba\u011flant\u0131lar\u0131", 26, y + 12, TH.text);
    S.text("isaretle \u2192 sa\u011f t\u0131k    ates \u2192 sol t\u0131k    kalkanToggle \u2192 shift + sa\u011f t\u0131k    main \u2192 GUI", 26, y + 26, TH.cyan, 0);
}

// ---------------------------------------------------------------------
//  G\u0130R\u0130\u015e NOKTALARI
// ---------------------------------------------------------------------
function main(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) return;

        var nav = getNav(p);

        nav.tab = "ctl";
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
        else if (parts[0] === "set") st.setNumber("eb_s_" + parts[1], Number(parts[2]));
        else if (parts[0] === "tg")
        {
            var key = "eb_s_" + parts[1];

            st.setNumber(key, num(st, key, 0) === 1 ? 0 : 1);
        }
        else if (parts[0] === "mk" && parts[1] === "del")
        {
            var mk = isaretOku(st);

            mk.splice(Number(parts[2]), 1);
            isaretYaz(st, mk);
        }
        else if (parts[0] === "ac")
        {
            if (parts[1] === "mark") { if (isaretEkle(c, p)) toast(nav, "Hedef i\u015faretlendi."); else toast(nav, "\u0130\u015faretlenemedi (bak\u0131\u015f\u0131n bir hedefe m\u00fc?).", TH.orange); }
            else if (parts[1] === "fire") { kapat = atesEt(c, p); if (!kapat) toast(nav, "Ate\u015f edilemedi.", TH.orange); }
            else if (parts[1] === "quick")
            {
                var mk2 = isaretOku(st);

                isaretYaz(st, []);
                kapat = atesEt(c, p);
                isaretYaz(st, mk2);

                if (!kapat) toast(nav, "I\u015f\u0131n at\u0131lamad\u0131.", TH.orange);
            }
            else if (parts[1] === "clear") { isaretYaz(st, []); toast(nav, "Hedefler temizlendi."); }
            else if (parts[1] === "shield")
            {
                if (kalkanDurumu(st) === 1) kalkanKapat(c, p, "Enerji kalkan\u0131 kapat\u0131ld\u0131.");
                else if (!kalkanAc(c, p)) toast(nav, "Kalkan a\u00e7\u0131lamad\u0131.", TH.orange);
            }
        }

        saveNav(p, nav);

        if (kapat) p.closeUI();
        else show(c, p, nav);
    }
    catch (err) { hataGoster(c, "handler", err); }
}

function enerjiCikis(c)
{
    try
    {
        var p = c.getSubject();

        if (p !== null && p !== undefined && p.isPlayer()) kalkanKapat(c, p, "");
    }
    catch (err) { hataGoster(c, "cikis", err); }
}

function enerjiGiris(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) return;

        var st = p.getStates();

        // \u00e7\u0131kt\u0131\u011f\u0131nda a\u00e7\u0131k kalm\u0131\u015f kalkan: s\u0131f\u0131rla
        if (kalkanDurumu(st) === 1) { st.setNumber("eb_sk", 0); efektAl(p, "resistance"); }

        st.setNumber("eb_hb", 0);

        if (isaretOku(st).length > 0) loopBaslat(c, p);
    }
    catch (err) { hataGoster(c, "giris", err); }
}

function enerjiAcil(c)
{
    try
    {
        var ps = liste(c.getServer().getAllPlayers());

        for (var i = 0; i < ps.length; i++)
        {
            var st = ps[i].getStates();

            st.setNumber("eb_sk", 0);
            st.setNumber("eb_hb", 0);
            isaretYaz(st, []);
            isinlariYaz(ps[i], []);
            efektAl(ps[i], "resistance");
        }

        c.getSubject().send(SS + "a[Energy Beam] T\u00fcm kalkanlar ve i\u015faretler s\u0131f\u0131rland\u0131.");
    }
    catch (err) { hataGoster(c, "acil", err); }
}