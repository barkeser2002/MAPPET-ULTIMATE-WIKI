// =====================================================================
//   Z\u0130H\u0130N TA\u015eI  (Mind Stone)  -  Sonsuzluk Ta\u015f\u0131  (Mappet Script)  v1.0
//
//   Sar\u0131 ta\u015f: zihinler \u00fczerinde mutlak h\u00e2kimiyet. Yedi g\u00fc\u00e7:
//
//   1) Z\u0130H\u0130N KONTROL\u00dc : bakt\u0131\u011f\u0131n\u0131 ele ge\u00e7irir. KUKLA modunda sen y\u00fcr\u00fcd\u00fck\u00e7e o da y\u00fcr\u00fcr ve
//                       senin bakt\u0131\u011f\u0131n yere bakar; TAK\u0130P modunda arkandan gelir. G\u00f6zleri parlar.
//   2) TELEPAT\u0130       : zihnini okur: can, a\u00e7l\u0131k, eli/z\u0131rh\u0131, konum ve D\u00dc\u015e\u00dcNCELER\u0130.
//   3) PS\u0130\u015e\u0130K I\u015eIN   : alnndan sar\u0131 bir \u0131\u015f\u0131n f\u0131rlat\u0131r: hasar + bula\u015f\u0131k, k\u00f6r ve savrulma.
//   4) TELEK\u0130NEZ\u0130     : bir\u0131n\u0131 havaya kald\u0131r\u0131r, zihninle ta\u015f\u0131rs\u0131n; tekrar kullan\u0131rsan F\u0130RLATIR.
//   5) YANILSAMA       : hedef ger\u00e7ek olmayan sesler, patlamalar ve g\u00f6lgeler g\u00f6r\u00fcr (kimse zarar g\u00f6rmez).
//   6) Z\u0130H\u0130N SES\u0130     : hedefin zihnine t\u0131tlatepatik mesaj f\u0131s\u0131ldar (ba\u015fl\u0131k + sohbet).
//   7) Z\u0130H\u0130N KALKANI : kendi zihnini korur; ba\u015fkalar\u0131n\u0131n zihin g\u00fc\u00e7leri sana i\u015flemez.
//
//   Her g\u00fc\u00e7 ZIH\u0130N ENERJ\u0130S\u0130 harcar (kendili\u011finden dolar). Kontrol/telekinezi/kalkan s\u00fcrerken
//   saniyede enerji gider; enerji bitince her \u015fey serbest kal\u0131r.
//
//   Script ad\u0131 Mappet panelinde "zihin_tasi" olmal\u0131 (sonuna .js yazma).
//
//   BA\u011eLANTILAR (Mappet e\u015fya olaylar\u0131 / tu\u015flar)
//   --------------------------------------
//   main          -> GUI (g\u00fc\u00e7 se\u00e7imi, hedef penceresi, ayarlar)
//   kullan        -> SE\u00c7\u0130L\u0130 g\u00fcc\u00fc kullan\u0131r                    (\u00f6neri: sa\u011f t\u0131k)
//   sonrakiGuc    -> bir sonraki g\u00fcce ge\u00e7er                   (\u00f6neri: sol t\u0131k)
//   birak         -> kontrol / telekinezi / yanilsamay\u0131 b\u0131rak\u0131r (\u00f6neri: shift + sa\u011f t\u0131k)
//   zihinGiris    -> oyuncu giri\u015fi tetikleyicisi
//   zihinCikis    -> oyuncu \u00e7\u0131k\u0131\u015f\u0131 tetikleyicisi (hedefleri serbest b\u0131rak\u0131r)
//   zihinAcil     -> y\u00f6netici: herkesi serbest b\u0131rak\u0131r
// =====================================================================

var AYAR = {
    kullanicilar: [],        // dolu ise sadece bu oyuncular (k\u00fc\u00e7\u00fck harf). Bo\u015f = e\u015fyaya sahip herkes
    korumali: [],            // zihin g\u00fc\u00e7lerinden etkilenmeyecek oyuncular (k\u00fc\u00e7\u00fck harf)
    enerjiMax: 100,
    yenilenmeSn: 4,          // saniyede dolan enerji
    maxTutma: 2,             // ayn\u0131 anda kontrol/telekinezi/yan\u0131lsama alt\u0131ndaki ki\u015fi
    dongu: 2,                // d\u00f6ng\u00fc aral\u0131\u011f\u0131 (tick)
    isinHasar: [0, 8, 16, 30],      // \u0131\u015f\u0131n hasar\u0131 (HP) seviye 1,2,3
    tasiMesafe: 4.5,         // telekinezide hedefin sana uzakl\u0131\u011f\u0131
    takipMesafe: 2.6,        // takip modunda hedef sana ne kadar uzak durur
    yaratici: false          // creative/spectator oyuncular etkilenebilsin mi
};

// ---- g\u00fc\u00e7ler
var GUCLER = [
    { id: "kontrol", ad: "Zihin Kontrol\u00fc", kisa: "Kontrol", ikon: "\u25ce", maliyet: 20, bekle: 3000, renk: 0xffcc33, tip: "Bakt\u0131\u011f\u0131n\u0131 ele ge\u00e7ir: kukla ya da takip\u00e7i yap" },
    { id: "okuma", ad: "Telepati", kisa: "Okuma", ikon: "\u2726", maliyet: 5, bekle: 1500, renk: 0x7df9ff, tip: "Zihnini oku: can, e\u015fya, konum ve d\u00fc\u015f\u00fcnceler" },
    { id: "isin", ad: "Psi\u015fik I\u015f\u0131n", kisa: "I\u015f\u0131n", ikon: "\u26a1", maliyet: 25, bekle: 2500, renk: 0xff9f1c, tip: "Sar\u0131 zihin \u0131\u015f\u0131n\u0131: hasar + sersemletme" },
    { id: "kaldir", ad: "Telekinezi", kisa: "Kald\u0131r", ikon: "\u25b2", maliyet: 15, bekle: 2000, renk: 0xb388ff, tip: "Havaya kald\u0131r, ta\u015f\u0131, tekrar kullan\u0131nca f\u0131rlat" },
    { id: "yanil", ad: "Yan\u0131lsama", kisa: "Yan\u0131lsama", ikon: "\u2601", maliyet: 15, bekle: 3000, renk: 0xff6f91, tip: "Sahte sesler, patlamalar ve g\u00f6lgeler g\u00f6sterir" },
    { id: "ses", ad: "Zihin Sesi", kisa: "Ses", ikon: "\u2709", maliyet: 3, bekle: 1000, renk: 0x69f0ae, tip: "Hedefin zihnine telepatik mesaj f\u0131s\u0131lda" },
    { id: "kalkan", ad: "Zihin Kalkan\u0131", kisa: "Kalkan", ikon: "\u25c6", maliyet: 10, bekle: 1000, renk: 0x4fc3f7, tip: "Zihnini korur; zihin g\u00fc\u00e7leri sana i\u015flemez" }
];

var SS = "\u00a7";
var ALTIN = [1.0, 0.82, 0.12];
var ACIK = [1.0, 0.95, 0.55];
var MAVI = [0.3, 0.65, 1.0];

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

        c.getSubject().send(SS + "c[Zihin Ta\u015f\u0131 hatas\u0131 @" + yer + "] " + SS + "f" + String(err && err.message ? err.message : err) + satir);
    }
    catch (e2) { }
}

function mesaj(p, m)
{
    try { p.sendActionBar(SS + "e\u25c6 " + SS + "f" + m); } catch (err) { }
}

function cevrimici(c, ad)
{
    try { return c.getServer().getPlayer(String(ad)); } catch (err) { return null; }
}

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

function kullanabilirMi(p)
{
    return AYAR.kullanicilar.length === 0 || AYAR.kullanicilar.indexOf(lc(p.getName())) >= 0;
}

// ---------------------------------------------------------------------
//  OYUNCU AYARLARI, ENERJ\u0130
// ---------------------------------------------------------------------
function ayarOku(st)
{
    return {
        mod: num(st, "zt_s_mod", 0),                // kontrol modu: 0 kukla, 1 takip
        sure: num(st, "zt_s_sure", 20),             // kontrol/yan\u0131lsama s\u00fcresi (sn)
        isin: clamp(num(st, "zt_s_isin", 2), 1, 3),
        rng: num(st, "zt_s_rng", 30),
        fx: clamp(num(st, "zt_s_fx", 2), 1, 3),
        notify: num(st, "zt_s_notify", 1) === 1,
        sel: clamp(num(st, "zt_sel", 0), 0, GUCLER.length - 1)
    };
}

function kalkanVar(st) { return num(st, "zt_sk", 0) === 1; }

function dongudeMi(st) { return simdi() - num(st, "zt_hb", 0) < 3000; }

function enerjiOku(st)
{
    var e = num(st, "zt_e", AYAR.enerjiMax);

    if (!dongudeMi(st)) e = Math.min(AYAR.enerjiMax, e + (simdi() - num(st, "zt_et", simdi())) / 1000 * AYAR.yenilenmeSn);

    return e;
}

function enerjiYaz(st, e)
{
    st.setNumber("zt_e", clamp(e, 0, AYAR.enerjiMax));
    st.setNumber("zt_et", simdi());
}

function istat(st, k, d) { st.setNumber(k, num(st, k, 0) + d); }

// ---------------------------------------------------------------------
//  TUTULANLAR (kontrol / telekinezi / yan\u0131lsama) - bellekte JSON
// ---------------------------------------------------------------------
function tutOku(p)
{
    var raw = mappet.get("zt.h." + lc(p.getName()));

    if (raw === null || raw === undefined) return [];

    try { var a = JSON.parse(String(raw)); return (a && a.length !== undefined) ? a : []; }
    catch (err) { return []; }
}

function tutYaz(p, a) { mappet.set("zt.h." + lc(p.getName()), JSON.stringify(a)); }

// ---------------------------------------------------------------------
//  HEDEF
// ---------------------------------------------------------------------
// { h, err }: bak\u0131lan ge\u00e7erli hedef
function hedefAl(p, menzil, ayarlar)
{
    var r;

    try { r = p.rayTrace(menzil); } catch (err) { return { h: null, err: "Hedef al\u0131namad\u0131." }; }

    if (!r.isEntity()) return { h: null, err: "Bir canl\u0131ya bak (menzil " + menzil + " blok)." };

    var h = r.getEntity();

    if (h === null || h === undefined || h.isSame(p)) return { h: null, err: "Ge\u00e7erli bir hedef yok." };

    try { if (!h.isLivingBase()) return { h: null, err: "Bu hedefin bir zihni yok." }; } catch (e2) { return { h: null, err: "Ge\u00e7ersiz hedef." }; }

    if (h.isPlayer())
    {
        if (AYAR.korumali.indexOf(lc(h.getName())) >= 0) return { h: h, err: "Bu oyuncunun zihni korunuyor." };
        if (kalkanVar(h.getStates())) return { h: h, err: "Hedefin zihni bir kalkanla korunuyor!" };

        if (!AYAR.yaratici)
        {
            try { var gm = h.getGameMode(); if (gm === 1 || gm === 3) return { h: h, err: "Bu oyuncu etkilenemez (creative/spectator)." }; } catch (e3) { }
        }
    }

    return { h: h, err: "" };
}

function hedefMorph(h)
{
    var hm = null;

    try { hm = h.getMorph(); } catch (err) { }

    if (hm !== null && hm !== undefined)
    {
        try { return hm.copy(); } catch (e2) { return hm; }
    }

    if (h.isPlayer())
    {
        try { return mappet.createMorph('{Name:"blockbuster.fred",Skin:"' + h.getSkin() + '"}'); } catch (e3) { }
    }

    return null;
}

// ---------------------------------------------------------------------
//  TELEPAT\u0130: zihin okuma
// ---------------------------------------------------------------------
function esyaAdi(s)
{
    try
    {
        if (s === null || s === undefined || s.isEmpty()) return "\u2014";

        var n = String(s.getDisplayName());

        return n === "" ? String(s.getItem().getId()).replace("minecraft:", "") : n;
    }
    catch (err) { return "\u2014"; }
}

function okuma(h)
{
    var d = { n: String(h.getName()), t: h.isPlayer() ? "Oyuncu" : (h.isNpc() ? "NPC" : "Canl\u0131"), hp: 0, mhp: 20, food: -1, el: "\u2014", zirh: 0, x: 0, y: 0, z: 0, dus: [] };

    try { d.hp = Number(h.getHp()); d.mhp = Math.max(1, Number(h.getMaxHp())); } catch (e1) { }

    var pos = h.getPosition();

    d.x = Math.floor(pos.x); d.y = Math.floor(pos.y); d.z = Math.floor(pos.z);

    try { d.el = esyaAdi(h.getMainItem()); } catch (e2) { }

    try
    {
        var parcalar = [h.getHelmet(), h.getChestplate(), h.getLeggings(), h.getBoots()];

        for (var i = 0; i < parcalar.length; i++) if (parcalar[i] !== null && parcalar[i] !== undefined && !parcalar[i].isEmpty()) d.zirh++;
    }
    catch (e3) { }

    if (h.isPlayer()) { try { d.food = Number(h.getHunger()); } catch (e4) { } }

    // d\u00fc\u015f\u00fcnceler
    var oran = d.hp / d.mhp;

    if (oran < 0.3) d.dus.push("\u201cCan\u0131m \u00e7ok az... korkuyorum.\u201d");
    else if (oran < 0.7) d.dus.push("\u201cYaral\u0131y\u0131m ama dayanabilirim.\u201d");
    else d.dus.push("\u201cKendimi g\u00fc\u00e7l\u00fc hissediyorum.\u201d");

    if (d.food >= 0 && d.food <= 6) d.dus.push("\u201cMidem kazg\u0131n... bir \u015fey yemeliyim.\u201d");

    if (d.zirh === 0) d.dus.push("\u201cKorunmas\u0131z\u0131m, kimse beni g\u00f6rmesin.\u201d");
    else if (d.zirh === 4) d.dus.push("\u201cT\u00fcm z\u0131rh\u0131m \u00fczerimde, haz\u0131r\u0131m.\u201d");

    if (d.el !== "\u2014") d.dus.push("\u201cElimdeki " + trunc(d.el, 16) + " g\u00fcven veriyor.\u201d");

    if (d.dus.length < 3) d.dus.push("\u201cBirisi beni izliyor gibi...\u201d");

    return d;
}

// ---------------------------------------------------------------------
//  G\u00dc\u00c7LER\u0130N KULLANIMI
// ---------------------------------------------------------------------
function kullan(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) return;

        gucKullan(c, p, ayarOku(p.getStates()).sel);
    }
    catch (err) { hataGoster(c, "kullan", err); }
}

function sonrakiGuc(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) return;

        var st = p.getStates();
        var yeni = (ayarOku(st).sel + 1) % GUCLER.length;

        st.setNumber("zt_sel", yeni);

        var w = p.getWorld();
        var pos = p.getPosition();

        ses(w, "minecraft:block.note.pling", pos.x, pos.y, pos.z, 0.5, 1.3 + yeni * 0.08);
        mesaj(p, "Se\u00e7ili g\u00fc\u00e7: " + SS + "e" + GUCLER[yeni].ikon + " " + GUCLER[yeni].ad + SS + "7  (" + GUCLER[yeni].maliyet + " enerji)");
    }
    catch (err) { hataGoster(c, "sonraki", err); }
}

// kullan\u0131m sonucu: true = ba\u015far\u0131l\u0131
function gucKullan(c, p, idx)
{
    var st = p.getStates();
    var g = GUCLER[idx];
    var ayar = ayarOku(st);
    var now = simdi();

    if (!kullanabilirMi(p)) { mesaj(p, "Zihin Ta\u015f\u0131'n\u0131 kullanma yetkin yok."); return false; }

    // ikinci kullan\u0131m: telekinezi i\u00e7inde tutulan varsa FIRLAT
    if (g.id === "kaldir")
    {
        var holds = tutOku(p);

        for (var i = 0; i < holds.length; i++)
        {
            if (holds[i].m === "tasi") { firlat(c, p, holds[i]); return true; }
        }
    }

    if (g.id === "kalkan") return kalkanToggle(c, p, st, g);

    var bek = num(st, "zt_cd_" + g.id, 0) - now;

    if (bek > 0) { mesaj(p, g.ad + " \u015farj oluyor: " + Math.ceil(bek / 1000) + " sn"); return false; }

    var enerji = enerjiOku(st);

    if (enerji < g.maliyet) { mesaj(p, "Zihin enerjisi yetersiz! (" + Math.floor(enerji) + "/" + g.maliyet + ")"); return false; }

    var ok = false;

    if (g.id === "kontrol") ok = gKontrol(c, p, st, ayar);
    else if (g.id === "okuma") ok = gOkuma(c, p, st, ayar);
    else if (g.id === "isin") ok = gIsin(c, p, st, ayar);
    else if (g.id === "kaldir") ok = gTut(c, p, st, ayar, "tasi", 15);
    else if (g.id === "yanil") ok = gTut(c, p, st, ayar, "yanil", ayar.sure);
    else if (g.id === "ses") ok = gSes(c, p, st, ayar);

    if (ok)
    {
        enerjiYaz(st, enerji - g.maliyet);
        st.setNumber("zt_cd_" + g.id, now + g.bekle);
        istat(st, "zt_st_kullan", 1);
    }

    return ok;
}

function hedefYoksa(p, hd) { mesaj(p, hd.err); return false; }

function tutEkle(c, p, h, mod, sureSn)
{
    var l = tutOku(p);
    var u = String(h.getUniqueId());
    var i;

    for (i = 0; i < l.length; i++) if (l[i].u === u) { mesaj(p, h.getName() + " zaten zihnin etkisinde."); return null; }

    if (l.length >= AYAR.maxTutma) { mesaj(p, "En fazla " + AYAR.maxTutma + " zihin ayn\u0131 anda etkilenebilir."); return null; }

    var op = p.getPosition();
    var rec = { u: u, n: String(h.getName()), m: mod, t0: simdi(), bit: simdi() + sureSn * 1000, px: op.x, pz: op.z, lt: 0 };

    l.push(rec);
    tutYaz(p, l);

    return rec;
}

// ---- 1) KONTROL
function gKontrol(c, p, st, ayar)
{
    var hd = hedefAl(p, ayar.rng, ayar);

    if (hd.err !== "") return hedefYoksa(p, hd);

    var h = hd.h;
    var rec = tutEkle(c, p, h, ayar.mod === 1 ? "takip" : "kukla", ayar.sure);

    if (rec === null) return false;

    var pos = h.getPosition();

    try { h.lockPosition(pos.x, pos.y, pos.z); } catch (err) { }

    var w = p.getWorld();

    ses(w, "minecraft:block.beacon.activate", pos.x, pos.y, pos.z, 1.0, 0.6);
    ses(w, "minecraft:entity.enderdragon.growl", pos.x, pos.y, pos.z, 0.5, 1.6);
    par(w, "endRod", pos.x, pos.y + 1.7, pos.z, 24, 0.4, 0.4, 0.4, 0.15);

    if (ayar.notify && h.isPlayer())
    {
        try { h.sendTitleDurations(5, 50, 20); h.sendTitle(SS + "6" + SS + "lZ\u0130HN\u0130N ELE GE\u00c7\u0130R\u0130LD\u0130"); h.sendSubtitle(SS + "7Bir yabanc\u0131 seni y\u00f6nlendiriyor"); } catch (e2) { }
    }

    mesaj(p, h.getName() + " zihnin kontrol\u00fc alt\u0131nda (" + (ayar.mod === 1 ? "takip" : "kukla") + ").");
    loopBaslat(c, p);

    return true;
}

// ---- 2) OKUMA
function gOkuma(c, p, st, ayar)
{
    var hd = hedefAl(p, ayar.rng, ayar);

    if (hd.err !== "") return hedefYoksa(p, hd);

    var h = hd.h;
    var d = okuma(h);
    var w = p.getWorld();
    var pos = h.getPosition();

    par(w, "enchantmenttable", pos.x, pos.y + 1.8, pos.z, 30, 0.5, 0.4, 0.5, 0.8);
    ses(w, "minecraft:block.portal.ambient", pos.x, pos.y, pos.z, 0.5, 1.8);

    try
    {
        p.send(SS + "e\u2726 " + SS + "6ZH\u0130N OKUNDU: " + SS + "f" + d.n + SS + "7  (" + d.t + ")");
        p.send(SS + "7Can: " + SS + "c" + Math.ceil(d.hp) + "/" + Math.ceil(d.mhp) + SS + "7  Elinde: " + SS + "f" + trunc(d.el, 18) + SS + "7  Z\u0131rh: " + SS + "f" + d.zirh + "/4"
            + (d.food >= 0 ? SS + "7  A\u00e7l\u0131k: " + SS + "6" + d.food + "/20" : ""));
        p.send(SS + "7Konum: " + SS + "b" + d.x + ", " + d.y + ", " + d.z);

        for (var i = 0; i < d.dus.length && i < 3; i++) p.send(SS + "e" + SS + "o" + d.dus[i]);
    }
    catch (err) { }

    if (ayar.notify && h.isPlayer() && Math.random() < 0.5)
    {
        try { h.sendActionBar(SS + "8Zihnine bir \u00fcrperti \u00e7\u00f6kt\u00fc..."); } catch (e2) { }
    }

    return true;
}

// ---- 3) I\u015eIN
function gIsin(c, p, st, ayar)
{
    var hd = hedefAl(p, ayar.rng, ayar);

    if (hd.err !== "") return hedefYoksa(p, hd);

    var h = hd.h;
    var w = p.getWorld();
    var op = p.getPosition();
    var tp = h.getPosition();
    var ox = op.x, oy = op.y + Number(p.getEyeHeight()) - 0.1, oz = op.z;
    var tx = tp.x, ty = tp.y + Number(h.getHeight()) * 0.6, tz = tp.z;
    var dx = tx - ox, dy = ty - oy, dz = tz - oz;
    var L = Math.sqrt(dx * dx + dy * dy + dz * dz);
    var n = Math.max(4, Math.floor(L / [0, 0.9, 0.55, 0.38][ayar.fx]));
    var i;

    for (i = 0; i <= n; i++)
    {
        var f = i / n;
        var x = ox + dx * f, y = oy + dy * f, z = oz + dz * f;

        toz(w, x, y, z, ACIK);
        toz(w, x + rnd(-0.08, 0.08), y + rnd(-0.08, 0.08), z + rnd(-0.08, 0.08), ALTIN);

        if (ayar.fx >= 2 && i % 3 === 0) toz(w, x + rnd(-0.2, 0.2), y + rnd(-0.2, 0.2), z + rnd(-0.2, 0.2), MAVI);
        if (ayar.fx >= 3 && i % 4 === 0) par(w, "endRod", x, y, z, 1, 0, 0, 0, 0.0);
    }

    par(w, "flame", tx, ty, tz, 22, 0.4, 0.4, 0.4, 0.08);
    par(w, "explode", tx, ty, tz, 1, 0, 0, 0, 0.0);
    ses(w, "minecraft:entity.guardian.attack", ox, oy, oz, 1.0, 1.7);
    ses(w, "minecraft:entity.generic.explode", tx, ty, tz, 0.7, 1.5);

    var hasar = AYAR.isinHasar[ayar.isin];

    try { h.damageAs(p, hasar); } catch (e1) { try { h.damage(hasar); } catch (e2) { } }

    efektVer(h, "nausea", 120, 0);
    efektVer(h, "blindness", 40, 0);
    efektVer(h, "slowness", 60, 1);

    try { h.addMotion(dx / L * 0.8, 0.35, dz / L * 0.8); } catch (e3) { }

    istat(st, "zt_st_hasar", hasar);

    return true;
}

// ---- 4) TELEK\u0130NEZ\u0130 / 5) YANILSAMA
function gTut(c, p, st, ayar, mod, sureSn)
{
    var hd = hedefAl(p, ayar.rng, ayar);

    if (hd.err !== "") return hedefYoksa(p, hd);

    var h = hd.h;
    var rec = tutEkle(c, p, h, mod, sureSn);

    if (rec === null) return false;

    var pos = h.getPosition();
    var w = p.getWorld();

    if (mod === "tasi")
    {
        try { h.lockPosition(pos.x, pos.y, pos.z); } catch (err) { }

        ses(w, "minecraft:entity.shulker.teleport", pos.x, pos.y, pos.z, 0.8, 0.6);
        par(w, "endRod", pos.x, pos.y + 1, pos.z, 20, 0.5, 0.6, 0.5, 0.1);

        if (ayar.notify && h.isPlayer())
        {
            try { h.sendTitleDurations(5, 40, 15); h.sendTitle(SS + "d" + SS + "lHAVADASIN"); h.sendSubtitle(SS + "7Zihinsel bir g\u00fc\u00e7 seni kald\u0131rd\u0131"); } catch (e2) { }
        }

        mesaj(p, h.getName() + " havaya kald\u0131r\u0131ld\u0131. Tekrar kullan = F\u0131rlat, Shift = B\u0131rak.");
    }
    else
    {
        mesaj(p, h.getName() + " yan\u0131lsama g\u00f6r\u00fcyor.");
    }

    loopBaslat(c, p);

    return true;
}

// ---- 6) SES
function gSes(c, p, st, ayar)
{
    var hd = hedefAl(p, ayar.rng, ayar);

    if (hd.err !== "") return hedefYoksa(p, hd);

    var m = str(st, "zt_msg");

    if (m === "") m = "Beni duyabiliyor musun?";

    sesGonder(c, p, hd.h, m);

    return true;
}

function sesGonder(c, p, h, m)
{
    var w = p.getWorld();
    var pos = h.getPosition();

    try
    {
        if (h.isPlayer())
        {
            h.sendTitleDurations(10, 70, 20);
            h.sendTitle(SS + "6" + SS + "o\u2026bir ses f\u0131s\u0131ld\u0131yor\u2026");
            h.sendSubtitle(SS + "e" + SS + "o" + m);
            h.send(SS + "6[Zihin] " + SS + "e" + SS + "o" + m);
        }
    }
    catch (err) { }

    par(w, "enchantmenttable", pos.x, pos.y + 1.9, pos.z, 18, 0.3, 0.3, 0.3, 0.6);
    ses(w, "minecraft:block.portal.ambient", pos.x, pos.y, pos.z, 0.4, 1.9);
    mesaj(p, "Zihin sesi " + h.getName() + " i\u00e7in g\u00f6nderildi.");
}

// ---- 7) KALKAN
function kalkanToggle(c, p, st, g)
{
    var w = p.getWorld();
    var pos = p.getPosition();

    if (kalkanVar(st))
    {
        st.setNumber("zt_sk", 0);
        ses(w, "minecraft:block.beacon.deactivate", pos.x, pos.y, pos.z, 0.7, 1.4);
        mesaj(p, "Zihin kalkan\u0131 kapat\u0131ld\u0131.");

        return true;
    }

    var e = enerjiOku(st);

    if (e < g.maliyet) { mesaj(p, "Zihin enerjisi yetersiz! (" + g.maliyet + " gerekir)"); return false; }

    enerjiYaz(st, e - g.maliyet);
    st.setNumber("zt_sk", 1);
    ses(w, "minecraft:block.beacon.activate", pos.x, pos.y, pos.z, 0.8, 1.6);
    par(w, "endRod", pos.x, pos.y + 2.2, pos.z, 20, 0.4, 0.2, 0.4, 0.1);
    mesaj(p, "Zihin kalkan\u0131 a\u00e7\u0131ld\u0131: zihnin korunuyor.");
    loopBaslat(c, p);

    return true;
}

// ---- B\u0130RAK
function birak(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) return;

        var n = hepsiniBirak(c, p, true);

        mesaj(p, n > 0 ? n + " zihin serbest b\u0131rak\u0131ld\u0131." : "B\u0131rak\u0131lacak bir zihin yok.");
    }
    catch (err) { hataGoster(c, "birak", err); }
}

function hedefSerbest(c, p, rec, hafif)
{
    var h = null;

    try { h = c.getServer().getEntity(rec.u); } catch (err) { h = null; }

    if (h === null || h === undefined) return;

    try { h.unlockPosition(); h.unlockRotation(); } catch (e2) { }

    if (rec.m === "yanil")
    {
        efektAl(h, "nausea");
        efektAl(h, "blindness");
    }

    var pos = h.getPosition();

    par(p.getWorld(), "endRod", pos.x, pos.y + 1, pos.z, 14, 0.4, 0.5, 0.4, 0.1);

    if (h.isPlayer() && hafif)
    {
        try { h.sendTitleDurations(5, 30, 15); h.sendTitle(SS + "a" + SS + "lSERBESTS\u0130N"); } catch (e3) { }
    }
}

function hepsiniBirak(c, p, bildir)
{
    var l = tutOku(p);

    for (var i = 0; i < l.length; i++) hedefSerbest(c, p, l[i], bildir);

    tutYaz(p, []);

    return l.length;
}

// telekinezide tutulan\u0131 bakt\u0131\u011f\u0131n y\u00f6ne f\u0131rlat\u0131r
function firlat(c, p, rec)
{
    var h = null;

    try { h = c.getServer().getEntity(rec.u); } catch (err) { h = null; }

    var l = tutOku(p), k = [];

    for (var i = 0; i < l.length; i++) if (l[i].u !== rec.u) k.push(l[i]);

    tutYaz(p, k);

    if (h === null || h === undefined) return;

    try { h.unlockPosition(); h.unlockRotation(); } catch (e2) { }

    var look = p.getLook();
    var w = p.getWorld();
    var pos = h.getPosition();

    try { h.setMotion(look.x * 2.1, look.y * 1.0 + 0.45, look.z * 2.1); } catch (e3) { }

    par(w, "explode", pos.x, pos.y + 1, pos.z, 1, 0, 0, 0, 0.0);
    par(w, "flame", pos.x, pos.y + 1, pos.z, 16, 0.3, 0.3, 0.3, 0.1);
    ses(w, "minecraft:entity.generic.explode", pos.x, pos.y, pos.z, 0.6, 1.4);
    ses(w, "minecraft:entity.firework.launch", pos.x, pos.y, pos.z, 0.9, 1.0);

    mesaj(p, rec.n + " f\u0131rlat\u0131ld\u0131!");
}

// ---------------------------------------------------------------------
//  D\u00d6NG\u00dc
// ---------------------------------------------------------------------
function loopBaslat(c, p)
{
    var st = p.getStates();

    if (dongudeMi(st)) return;

    st.setNumber("zt_hb", simdi());
    st.setNumber("zt_lt", simdi());

    try { c.scheduleScript("zihinTick", 1); } catch (err) { }
}

function zihinTick(c)
{
    var sonraki = AYAR.dongu;

    try { sonraki = dongu(c); }
    catch (err) { hataGoster(c, "tick", err); sonraki = 6; }

    if (sonraki > 0)
    {
        try { c.scheduleScript("zihinTick", sonraki); } catch (e2) { }
    }
}

function dongu(c)
{
    var p0 = c.getSubject();

    if (p0 === null || p0 === undefined) return 0;

    var p = cevrimici(c, p0.getName());

    if (p === null || p === undefined) return 0;

    var st = p.getStates();
    var l = tutOku(p);
    var kalkan = kalkanVar(st);

    if (l.length === 0 && !kalkan)
    {
        st.setNumber("zt_hb", 0);

        return 0;
    }

    var now = simdi();
    var w = p.getWorld();
    var tt = Number(w.getTotalTime());
    var ayar = ayarOku(st);
    var dt = clamp((now - num(st, "zt_lt", now)) / 1000, 0, 1);
    var gider = 0;
    var tut = [];

    st.setNumber("zt_hb", now);
    st.setNumber("zt_lt", now);

    for (var i = 0; i < l.length; i++)
    {
        var rec = l[i];
        var h = null;

        try { h = c.getServer().getEntity(rec.u); } catch (err) { h = null; }

        var hp = 1;

        try { if (h !== null && h !== undefined) hp = Number(h.getHp()); } catch (e2) { }

        if (h === null || h === undefined || hp <= 0 || now >= rec.bit)
        {
            if (now >= rec.bit && h !== null && h !== undefined) mesaj(p, rec.n + " zihin etkisinden \u00e7\u0131kt\u0131.");

            hedefSerbest(c, p, rec, now >= rec.bit);

            continue;
        }

        gider += rec.m === "tasi" ? 2 : (rec.m === "yanil" ? 1 : 3);

        if (rec.m === "kukla" || rec.m === "takip") kontrolAdim(c, p, h, w, rec, ayar, tt);
        else if (rec.m === "tasi") tasiAdim(p, h, w, rec, ayar, tt);
        else yanilAdim(p, h, w, rec, ayar, tt);

        tut.push(rec);
    }

    tutYaz(p, tut);

    if (kalkan)
    {
        gider += 1.5;
        kalkanGorseli(w, p, tt);
    }

    // enerji
    var e = num(st, "zt_e", AYAR.enerjiMax) + (AYAR.yenilenmeSn - gider) * dt;

    e = clamp(e, 0, AYAR.enerjiMax);
    st.setNumber("zt_e", e);
    st.setNumber("zt_et", now);

    if (e <= 0)
    {
        hepsiniBirak(c, p, true);
        st.setNumber("zt_sk", 0);
        mesaj(p, "Zihin enerjin t\u00fckendi! Her \u015fey serbest kald\u0131.");
    }

    return tut.length > 0 || kalkan ? AYAR.dongu : 0;
}

// ---------------------------------------------------------------------
//  TUTMA ADIMLARI
// ---------------------------------------------------------------------
function acikMi(w, x, y, z)
{
    try { return String(w.getBlock(Math.floor(x), Math.floor(y), Math.floor(z)).getBlockId()) === "minecraft:air"; }
    catch (err) { return true; }
}

function gecilebilir(w, x, y, z) { return acikMi(w, x, y, z) && acikMi(w, x, y + 1, z); }

// g\u00f6z parlamas\u0131 + zihin ba\u011f\u0131 \u00e7izgisi
function gozGorseli(p, h, w, tt, ayar)
{
    var tp = h.getPosition();
    var eh = Number(h.getEyeHeight());
    var rot = h.getRotations();
    var yaw = Number(rot.y) * Math.PI / 180;
    var sx = Math.cos(yaw) * 0.14, sz = Math.sin(yaw) * 0.14;
    var fx = -Math.sin(yaw) * 0.28, fz = Math.cos(yaw) * 0.28;

    toz(w, tp.x + fx + sx, tp.y + eh, tp.z + fz + sz, ALTIN);
    toz(w, tp.x + fx - sx, tp.y + eh, tp.z + fz - sz, ALTIN);

    if (ayar.fx >= 2 && tt % 4 === 0) par(w, "endRod", tp.x, tp.y + eh + 0.5, tp.z, 1, 0.1, 0.1, 0.1, 0.0);

    // ba\u011f \u00e7izgisi
    if (tt % 4 === 0)
    {
        var op = p.getPosition();
        var ox = op.x, oy = op.y + Number(p.getEyeHeight()), oz = op.z;
        var dx = tp.x - ox, dy = tp.y + eh - oy, dz = tp.z - oz;
        var L = Math.sqrt(dx * dx + dy * dy + dz * dz);
        var n = Math.min(22, Math.floor(L / 0.8));

        for (var i = 1; i < n; i++)
        {
            var f = i / n;

            toz(w, ox + dx * f, oy + dy * f + Math.sin(f * 9 + tt * 0.3) * 0.12, oz + dz * f, i % 2 === 0 ? ALTIN : ACIK);
        }
    }
}

function kontrolAdim(c, p, h, w, rec, ayar, tt)
{
    var op = p.getPosition();
    var rot = p.getRotations();
    var tp = h.getPosition();
    var nx = tp.x, nz = tp.z;

    if (rec.m === "kukla")
    {
        // sahibin hareket farki hedefe uygulan\u0131r
        var dx = op.x - rec.px, dz = op.z - rec.pz;

        rec.px = op.x;
        rec.pz = op.z;

        if (Math.abs(dx) > 0.001 || Math.abs(dz) > 0.001)
        {
            if (gecilebilir(w, tp.x + dx, tp.y, tp.z + dz)) { nx = tp.x + dx; nz = tp.z + dz; }
        }

        try { h.lockRotation(Number(rot.y), Number(rot.x), Number(rot.y)); } catch (err) { }

        try { if (!h.isPlayer()) h.setRotations(Number(rot.x), Number(rot.y), Number(rot.y)); } catch (e2) { }
    }
    else
    {
        // takip: sahibinin arkas\u0131nda durur
        var yaw = Number(rot.y) * Math.PI / 180;
        var ax = op.x + Math.sin(yaw) * AYAR.takipMesafe;
        var az = op.z - Math.cos(yaw) * AYAR.takipMesafe;
        var ddx = ax - tp.x, ddz = az - tp.z;
        var d = Math.sqrt(ddx * ddx + ddz * ddz);

        if (d > 0.25)
        {
            var adim = Math.min(d, 0.42);
            var tx = tp.x + ddx / d * adim, tz = tp.z + ddz / d * adim;

            if (gecilebilir(w, tx, tp.y, tz)) { nx = tx; nz = tz; }
        }

        var lx = op.x - tp.x, lz = op.z - tp.z;
        var by = Math.atan2(-lx, lz) * 180 / Math.PI;

        try { h.lockRotation(by, 5, by); } catch (e3) { }

        try { if (!h.isPlayer()) h.setRotations(5, by, by); } catch (e4) { }
    }

    try { h.lockPosition(nx, tp.y, nz); if (!h.isPlayer()) h.setPosition(nx, tp.y, nz); } catch (e5) { }

    gozGorseli(p, h, w, tt, ayar);
}

function tasiAdim(p, h, w, rec, ayar, tt)
{
    var op = p.getPosition();
    var look = p.getLook();
    var tp = h.getPosition();
    var hh = Number(h.getHeight());
    var gx = op.x + look.x * AYAR.tasiMesafe;
    var gy = op.y + Number(p.getEyeHeight()) + look.y * AYAR.tasiMesafe - hh * 0.5;
    var gz = op.z + look.z * AYAR.tasiMesafe;
    var nx = tp.x + (gx - tp.x) * 0.35, ny = tp.y + (gy - tp.y) * 0.35, nz = tp.z + (gz - tp.z) * 0.35;

    try { h.lockPosition(nx, ny, nz); if (!h.isPlayer()) h.setPosition(nx, ny, nz); } catch (err) { }

    // d\u00f6nen sar\u0131 halkalar
    var a = tt * 0.3;

    for (var k = 0; k < 6; k++)
    {
        var an = a + k * Math.PI / 3;

        toz(w, nx + Math.cos(an) * 0.8, ny + hh * 0.5 + Math.sin(a * 0.5 + k) * 0.5, nz + Math.sin(an) * 0.8, k % 2 ? ACIK : ALTIN);
    }

    if (tt % 6 === 0) par(w, "endRod", nx, ny, nz, 3, 0.4, hh * 0.4, 0.4, 0.02);

    if (tt % 4 === 0)
    {
        var ox = op.x, oy = op.y + Number(p.getEyeHeight()), oz = op.z;

        for (var i = 1; i < 8; i++)
        {
            var f = i / 8;

            toz(w, ox + (nx - ox) * f, oy + (ny + hh * 0.5 - oy) * f, oz + (nz - oz) * f, ALTIN);
        }
    }
}

var YANIL_SES = ["minecraft:entity.creeper.primed", "minecraft:entity.skeleton.ambient", "minecraft:entity.zombie.ambient", "minecraft:ambient.cave",
    "minecraft:entity.enderman.stare", "minecraft:entity.ghast.scream", "minecraft:block.chest.open", "minecraft:entity.wither.ambient", "minecraft:entity.generic.explode"];

function yanilAdim(p, h, w, rec, ayar, tt)
{
    var tp = h.getPosition();

    if (tt % 20 === 0) { efektVer(h, "nausea", 100, 0); }
    if (tt % 40 === 0) efektVer(h, "blindness", 24, 0);

    // sahte sesler + g\u00f6lgeler (sadece hedef i\u00e7in)
    if (tt % 14 === 0 && Math.random() < 0.7)
    {
        var a = rnd(0, Math.PI * 2), r = rnd(3, 8);
        var x = tp.x + Math.cos(a) * r, z = tp.z + Math.sin(a) * r;
        var s = YANIL_SES[Math.floor(Math.random() * YANIL_SES.length)];

        try { if (h.isPlayer()) h.playSound(s, x, tp.y, z, 0.8, rnd(0.6, 1.3)); } catch (err) { }

        par(w, "smoke", x, tp.y + 0.5, z, 6, 0.3, 0.8, 0.3, 0.02);

        if (Math.random() < 0.3) par(w, "explode", x, tp.y + 1, z, 1, 0, 0, 0, 0.0);
    }

    if (tt % 6 === 0) par(w, "witchMagic", tp.x, tp.y + 1.2, tp.z, 6, 0.6, 0.8, 0.6, 0.1);
    if (ayar.fx >= 2 && tt % 8 === 0) toz(w, tp.x + rnd(-0.6, 0.6), tp.y + 2.1, tp.z + rnd(-0.6, 0.6), ALTIN);
}

function kalkanGorseli(w, p, tt)
{
    var pos = p.getPosition();
    var a = tt * 0.2;

    for (var k = 0; k < 6; k++)
    {
        var an = a + k * Math.PI / 3;

        toz(w, pos.x + Math.cos(an) * 0.45, pos.y + 2.35 + Math.sin(tt * 0.1 + k) * 0.05, pos.z + Math.sin(an) * 0.45, ALTIN);
    }

    if (tt % 10 === 0) par(w, "endRod", pos.x, pos.y + 2.4, pos.z, 1, 0.2, 0.05, 0.2, 0.0);
}

// ---------------------------------------------------------------------
//  ARAY\u00dcZ
// ---------------------------------------------------------------------
var W = 480, H = 332;

var TH = {
    bg: 0x070509, panel: 0x0f0b14, card: 0x181220, card2: 0x241a33, border: 0x4a3a1c,
    gold: 0xffcc33, light: 0xfff3a0, deep: 0xb07a00, cyan: 0x7df9ff, violet: 0xb388ff, green: 0x69f0ae, red: 0xff5a6e, orange: 0xff9f1c,
    text: 0xfdf6e3, dim: 0xb8a98a, faint: 0x6e6248
};

var BTN = {
    primary: { top: 0xffdd55, bot: 0xc88a00, fg: 0x1a1200 },
    danger: { top: 0xff6e82, bot: 0xa8183a, fg: 0xffffff },
    success: { top: 0x69f0ae, bot: 0x2f9a6a, fg: 0x06150e },
    secondary: { top: 0x4a3a66, bot: 0x2f2444, fg: 0xfdf6e3 },
    ghost: { top: 0x241a33, bot: 0x181220, fg: 0xcdbf9e },
    disabled: { top: 0x1c1626, bot: 0x14101b, fg: 0x6e6248 }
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
    this.rect(x, y, w, h, 0x050307);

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

// Zihin Ta\u015f\u0131: s\u0131v\u0131r a\u011fz\u0131 alt\u0131gen (elmas) kesim, \u00e7ok y\u00fczeyli
Pen.prototype.gem = function (cx, cy, r, glow)
{
    var i;

    // hare
    for (i = 4; i >= 1; i--) this.circle(cx, cy, r + i * 7, TH.gold, Math.round(0x10 * glow * (5 - i) / 4));

    for (var dy = -r; dy <= r; dy++)
    {
        var f = Math.abs(dy) / r;
        var hw = Math.round(r * 0.88 * (f <= 0.45 ? 1 : (1 - (f - 0.45) / 0.55 * 0.92)));

        if (hw < 1) hw = 1;

        // sol a\u00e7\u0131k, sa\u011f koyu y\u00fczey
        var t = (dy + r) / (2 * r);
        var light = mixc(0xfff7b8, 0xffcc33, t * 0.8);
        var dark = mixc(0xe2a400, 0x8a5a00, t);

        this.rect(cx - hw, cy + dy, hw, 1, light);
        this.rect(cx, cy + dy, hw, 1, dark);
    }

    // y\u00fczey \u00e7izgileri
    var lines = [[-0.45, 0xffffff, 0x70], [0.0, 0xfff7b8, 0x55], [0.45, 0x7a4d00, 0x70]];

    for (i = 0; i < lines.length; i++)
    {
        var yy = Math.round(r * lines[i][0]);
        var w2 = Math.round(r * 0.88 * (Math.abs(lines[i][0]) <= 0.45 ? 1 : 0.55));

        this.rect(cx - w2, cy + yy, w2 * 2, 1, lines[i][1], lines[i][2]);
    }

    this.rect(cx, cy - r, 1, r * 2, 0x7a4d00, 0x60);

    // i\u00e7 parlama + \u0131\u015f\u0131lt\u0131
    this.circle(cx - Math.round(r * 0.25), cy - Math.round(r * 0.3), Math.max(2, Math.round(r * 0.14)), 0xffffff, 0xc0);
    this.circle(cx, cy, Math.round(r * 0.3), 0xffffff, Math.round(0x40 * glow));

    for (i = 0; i < 6; i++)
    {
        var an = i * Math.PI / 3 + 0.4;

        this.rect(cx + Math.round(Math.cos(an) * (r + 10)), cy + Math.round(Math.sin(an) * (r + 10)), 2, 2, 0xfff3a0, Math.round(0xa0 * glow));
    }
};

// enerji halkas\u0131
Pen.prototype.ring = function (cx, cy, R, frac, col, bos)
{
    var n = 120;

    for (var i = 0; i < n; i++)
    {
        var an = -Math.PI / 2 + i * Math.PI * 2 / n;
        var dolu = i / n < frac;
        var x = cx + Math.round(Math.cos(an) * R), y = cy + Math.round(Math.sin(an) * R);

        this.rect(x - 1, y - 1, 3, 3, dolu ? col : bos, dolu ? 0xff : 0x80);
    }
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
    this.fields = [];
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

Shell.prototype.input = function (id, maxLen, x, y, w, h)
{
    var val = this.nav.d[id];
    var t = this.ui.textbox(val === undefined ? "" : String(val), maxLen).id(id);

    t.rx(0.5, Math.round(x - W / 2)).ry(0.5, Math.round(y - H / 2)).wh(w, h);
    this.fields.push(id);
};

Shell.prototype.chips = function (prefix, opts, x, y, w, gap, cur)
{
    var n = opts.length;
    var cw = Math.floor((w - gap * (n - 1)) / n);

    for (var i = 0; i < n; i++)
    {
        var cx = x + i * (cw + gap);
        var on = (String(cur) === String(opts[i].v));

        this.rect(cx - 1, y - 1, cw + 2, 20, on ? TH.gold : TH.border);
        this.grad(cx, y, cw, 18, on ? 0x8a6418 : TH.card2, on ? 0x5a410c : TH.card);
        this.text(opts[i].label, cx + cw / 2, y + 5, on ? 0xffffff : TH.dim, 0.5);
        this.click(prefix + ":" + opts[i].v, cx, y, cw, 18, opts[i].tip);
    }
};

Shell.prototype.toggle = function (id, label, x, y, w, on, tip)
{
    this.rect(x - 1, y - 1, w + 2, 20, on ? TH.green : TH.border);
    this.grad(x, y, w, 18, on ? 0x2f7a58 : TH.card2, on ? 0x1f5a40 : TH.card);
    this.text((on ? "\u2714 " : "\u25cb ") + label, x + w / 2, y + 5, on ? 0xffffff : TH.dim, 0.5);
    this.click(id, x, y, w, 18, tip);
};

var TABLAR = [{ id: "guc", label: "G\u00fc\u00e7ler" }, { id: "set", label: "Ayarlar" }, { id: "guide", label: "Rehber" }];

function getNav(p)
{
    var raw = mappet.get("zt.nav." + lc(p.getName()));
    var nav = null;

    try { nav = JSON.parse(String(raw)); } catch (err) { nav = null; }

    if (!nav || typeof nav !== "object") nav = { tab: "guc", d: {}, fields: [] };

    if (!nav.d) nav.d = {};
    if (!nav.fields) nav.fields = [];

    return nav;
}

function saveNav(p, nav) { mappet.set("zt.nav." + lc(p.getName()), JSON.stringify(nav)); }

function toast(nav, t, c) { nav.toast = { t: t, c: c === undefined ? TH.green : c, ts: simdi() }; }

function morphOnizleme(S, m, x, y, w, h)
{
    if (m === null || m === undefined) return;

    try
    {
        var mw = S.ui.morph(m);

        mw.rx(0.5, Math.round(x - W / 2)).ry(0.5, Math.round(y - H / 2)).wh(w, h);
        mw.position(0, 1, 0).rotation(12, 24).distance(3.0).fov(45);
        mw.enabled(false);
    }
    catch (err) { }
}

function show(c, p, nav)
{
    var st = p.getStates();
    var ayar = ayarOku(st);
    var now = simdi();
    var S = new Shell(c, p, nav);
    var g = S.bg;
    var holds = tutOku(p);
    var i;

    // --- \u00e7er\u00e7eve
    g.rect(0, 0, W, H, TH.bg, 0xfa);
    g.rect(0, 58, W, H - 58, TH.panel);
    g.grad(0, 0, W, 36, 0x4a3600, 0x0e0a04);
    g.grad(0, 36, W / 2, 2, TH.deep, TH.gold);
    g.grad(W / 2, 36, W / 2, 2, TH.gold, TH.light);

    g.gem(26, 18, 11, 0.8);
    g.text("Z\u0130H\u0130N TA\u015eI", 46, 9, TH.gold, 0);
    g.text("Sonsuzluk Ta\u015f\u0131 \u2022 Mind Stone", 46, 22, TH.dim, 0);

    var durum = kalkanVar(st) ? "KALKAN A\u00c7IK" : (holds.length > 0 ? holds.length + " Z\u0130H\u0130N ETK\u0130DE" : "HAZIR");
    var dr = kalkanVar(st) ? TH.cyan : (holds.length > 0 ? TH.orange : TH.green);

    g.pill(W - 14, 13, durum, dr, 1);

    var x = 10;

    for (i = 0; i < TABLAR.length; i++)
    {
        var t = TABLAR[i], on = (nav.tab === t.id), w = tw(t.label) + 24;

        g.rect(x, 40, w, 18, on ? TH.card2 : 0x0b0710);
        g.rect(x, 40, w, 1, on ? TH.gold : TH.border);

        if (on) g.rect(x, 57, w, 1, TH.gold);

        g.text(t.label, x + w / 2, 45, on ? TH.gold : TH.dim, 0.5);
        S.click("tab:" + t.id, x, 40, w, 18);
        x += w + 3;
    }

    g.rect(0, H - 20, W, 20, 0x09060c);
    g.rect(0, H - 20, W, 1, TH.border);
    g.text("\u2726 Athena Roleplay  \u2022  v1.0", W - 12, H - 14, TH.faint, 1);

    var tt = nav.toast;

    if (tt && now - tt.ts < 8000) g.text(tt.t, 12, H - 14, tt.c === undefined ? TH.green : tt.c, 0);
    else g.text("ESC ile kapat", 12, H - 14, TH.faint, 0);

    if (nav.tab === "set") ekranAyar(S, ayar);
    else if (nav.tab === "guide") ekranRehber(S);
    else ekranGuc(S, c, p, st, ayar, holds, now);

    p.openUI(S.ui);
}

function ekranGuc(S, c, p, st, ayar, holds, now)
{
    var i;
    var enerji = enerjiOku(st);
    var frac = enerji / AYAR.enerjiMax;

    // ---- sol: ta\u015f + enerji halkas\u0131
    S.card(10, 64, 172, 258, TH.gold);
    S.ring(96, 124, 62, frac, frac > 0.3 ? TH.gold : TH.orange, 0x3a2e10);
    S.gem(96, 124, 40, 0.4 + 0.6 * frac);

    S.text("ZİHİN ENERJİSİ".replace("\u0130", "\u0130"), 96, 196, TH.dim, 0.5);
    S.text(Math.floor(enerji) + " / " + AYAR.enerjiMax, 96, 208, frac > 0.3 ? TH.gold : TH.orange, 0.5);
    S.bar(22, 221, 148, 8, frac, 0xfff3a0, 0xc88a00);

    // tutulanlar
    S.text(SS + "lZ\u0130H\u0130NLER", 22, 236, TH.text);

    if (holds.length === 0) S.text("Kimse etkilenmiyor.", 22, 250, TH.faint, 0);

    var ad = { kukla: "Kukla", takip: "Takip", tasi: "Havada", yanil: "Yan\u0131lsama" };

    for (i = 0; i < Math.min(2, holds.length); i++)
    {
        var y = 248 + i * 16;
        var rem = Math.max(0, Math.ceil((holds[i].bit - now) / 1000));

        S.rect(20, y, 154, 14, TH.card);
        S.text(trunc(holds[i].n, 8), 24, y + 3, TH.text, 0);
        S.text(ad[holds[i].m] + " " + rem + "s", 148, y + 3, TH.gold, 1);
        S.button("go:rel:" + holds[i].u, "\u2716", 152, y, 20, 14, "ghost", holds[i].n + " serbest b\u0131rak");
    }

    S.button("go:relall", "Hepsini B\u0131rak", 20, 286, 154, 16, "ghost", "T\u00fcm etkilenenleri serbest b\u0131rak", holds.length === 0);
    S.text("Kullan\u0131m: " + num(st, "zt_st_kullan", 0), 96, 306, TH.faint, 0.5);

    // ---- g\u00fc\u00e7 \u0131zgaras\u0131 (4x2)
    S.card(192, 64, 278, 124, TH.gold);
    S.text(SS + "lG\u00dc\u00c7LER", 204, 69, TH.gold);

    for (i = 0; i < GUCLER.length; i++)
    {
        var g = GUCLER[i];
        var gx = 200 + (i % 4) * 67, gy = 82 + Math.floor(i / 4) * 52;
        var secili = ayar.sel === i;
        var bek = num(st, "zt_cd_" + g.id, 0) - now;
        var hazir = bek <= 0;

        S.rect(gx - 1, gy - 1, 65, 50, secili ? g.renk : TH.border);
        S.grad(gx, gy, 63, 48, secili ? mixc(g.renk, 0x000000, 0.6) : TH.card2, secili ? mixc(g.renk, 0x000000, 0.82) : TH.card);
        S.text(g.ikon, gx + 31, gy + 5, hazir ? g.renk : TH.faint, 0.5);
        S.text(g.kisa, gx + 31, gy + 20, secili ? 0xffffff : TH.text, 0.5);
        S.text(g.maliyet + "\u26a1", gx + 31, gy + 33, hazir ? TH.dim : TH.orange, 0.5);

        if (g.id === "kalkan" && kalkanVar(st)) S.rect(gx, gy + 46, 63, 2, TH.cyan);
        else if (!hazir) S.bar(gx + 2, gy + 44, 59, 3, 1 - bek / g.bekle, TH.orange);

        S.click("sel:" + i, gx, gy, 63, 48, g.ad + ": " + g.tip);
    }

    // 8. kutu: ayarlar k\u0131sayolu
    S.rect(200 + 3 * 67 - 1, 82 + 52 - 1, 65, 50, TH.border);
    S.grad(200 + 3 * 67, 82 + 52, 63, 48, TH.card2, TH.card);
    S.text("\u2699", 200 + 3 * 67 + 31, 82 + 52 + 12, TH.dim, 0.5);
    S.text("Ayarlar", 200 + 3 * 67 + 31, 82 + 52 + 28, TH.dim, 0.5);
    S.click("tab:set", 200 + 3 * 67, 82 + 52, 63, 48, "Ayarlar");

    // ---- bilgi penceresi: hedef okuma ya da zihin sesi formu
    var sel = GUCLER[ayar.sel];

    S.card(192, 194, 278, 78, sel.renk);

    if (sel.id === "ses")
    {
        S.text(SS + "lZ\u0130H\u0130N SES\u0130", 204, 200, TH.green);
        S.text("Hedefin zihnine f\u0131s\u0131ldanacak mesaj:", 204, 212, TH.dim, 0);
        S.input("in.msg", 80, 204, 224, 254, 18);
        S.button("ses:send", "\u2709 G\u00f6nder", 204, 246, 110, 20, "success", "Bakt\u0131\u011f\u0131n ki\u015fiye telepatik mesaj g\u00f6nder");
        S.text(trunc(str(st, "zt_msg") || "(son mesaj yok)", 20), 320, 251, TH.faint, 0);
    }
    else
    {
        var hd = hedefAl(p, ayar.rng, ayar);
        var h = hd.h;

        S.text(SS + "lHEDEF PENCERES\u0130", 204, 199, sel.renk);

        if (h)
        {
            var d = okuma(h);

            morphOnizleme(S, hedefMorph(h), 200, 210, 44, 58);

            S.text(SS + "l" + trunc(d.n, 16), 252, 212, TH.text, 0);
            S.pill(462, 211, d.t, TH.cyan, 1);
            S.bar(252, 224, 150, 7, d.hp / d.mhp, 0xff8a8a, 0xc23b3b);
            S.text(Math.ceil(d.hp) + "/" + Math.ceil(d.mhp), 408, 223, TH.dim, 0);
            S.text("Elinde: " + trunc(d.el, 14) + "  Z\u0131rh: " + d.zirh + "/4" + (d.food >= 0 ? "  A\u00e7l\u0131k: " + d.food : ""), 252, 234, TH.dim, 0);
            S.text(SS + "o" + trunc(d.dus[0], 42), 252, 246, TH.gold, 0);

            if (hd.err !== "") S.text(trunc(hd.err, 44), 252, 258, TH.orange, 0);
            else S.text(d.x + ", " + d.y + ", " + d.z, 252, 258, TH.faint, 0);
        }
        else
        {
            S.text("\u2726", 331, 220, TH.faint, 0.5);
            S.text(hd.err, 331, 236, TH.faint, 0.5);
            S.text("Men\u00fcy\u00fc bir canl\u0131ya bakarak a\u00e7.", 331, 248, TH.faint, 0.5);
        }
    }

    // ---- eylem sat\u0131r\u0131
    var izin = kullanabilirMi(p);

    S.button("go:use", sel.ikon + " " + sel.ad.toUpperCase() + " (" + sel.maliyet + ")", 192, 278, 176, 24, "primary", sel.tip, !izin);
    S.button("go:rel", "B\u0131rak", 374, 278, 46, 24, "secondary", "T\u00fcm etkileri b\u0131rak");
    S.button("go:next", "\u25b6", 426, 278, 44, 24, "ghost", "Sonraki g\u00fc\u00e7");
    S.text("Se\u00e7ili: " + SS + "e" + sel.ad, 192, 308, TH.dim, 0);
}

function ekranAyar(S, ayar)
{
    S.card(10, 64, 460, 258, TH.gold);

    S.text(SS + "lKontrol modu", 24, 74, TH.text);
    S.chips("set:mod", [{ v: 0, label: "Kukla (sen y\u00fcr\u00fcr, o da y\u00fcr\u00fcr)" }, { v: 1, label: "Takip (arkandan gelir)" }], 24, 88, 432, 4, ayar.mod);

    S.text(SS + "lKontrol / yan\u0131lsama s\u00fcresi", 24, 116, TH.text);
    S.chips("set:sure", [10, 20, 40, 60].map(function (v) { return { v: v, label: v + " sn" }; }), 24, 130, 432, 4, ayar.sure);

    S.text(SS + "lPsi\u015fik \u0131\u015f\u0131n g\u00fcc\u00fc  " + SS + "7(hasar)", 24, 158, TH.text);
    S.chips("set:isin", [1, 2, 3].map(function (v) { return { v: v, label: ["", "Hafif", "Orta", "G\u00fc\u00e7l\u00fc"][v] + " (" + AYAR.isinHasar[v] + ")" }; }), 24, 172, 432, 4, ayar.isin);

    S.text(SS + "lMenzil", 24, 200, TH.text);
    S.chips("set:rng", [20, 30, 40].map(function (v) { return { v: v, label: v + " blok" }; }), 24, 214, 210, 4, ayar.rng);

    S.text(SS + "lEfekt yo\u011funlu\u011fu", 246, 200, TH.text);
    S.chips("set:fx", [{ v: 1, label: "D\u00fc\u015f\u00fck" }, { v: 2, label: "Orta" }, { v: 3, label: "Y\u00fcksek" }], 246, 214, 210, 4, ayar.fx);

    S.toggle("tg:notify", "Hedefe ekran mesaj\u0131 g\u00f6ster", 24, 248, 432, ayar.notify, "Zihin etkisindeki oyuncu bilgilendirilsin");
    S.text("\u0130pucu: kukla modunda y\u00fcr\u00fcd\u00fck\u00e7e hedef de y\u00fcr\u00fcr ve senin bakt\u0131\u011f\u0131n yere bakar.", 24, 280, TH.faint, 0);
}

function ekranRehber(S)
{
    S.card(10, 64, 460, 258, TH.gold);

    var satir = [
        [TH.gold, "\u25ce ZİHİN KONTROLÜ", "Bak ve kullan: kukla modunda sen yürüdükçe o da yürür, bakışın onun bakışı olur."],
        [TH.cyan, "\u2726 TELEPATİ", "Zihnini okur: can, açlık, eli, zırhı, konumu ve düşünceleri sohbete düşer."],
        [TH.orange, "\u26a1 PSİŞİK IŞIN", "Alnından sarı ışın: hasar + bulantı, körlük ve savrulma."],
        [TH.violet, "\u25b2 TELEKİNEZİ", "Havaya kaldırır ve taşırsın. Tekrar kullanırsan FIRLATIR."],
        [TH.red, "\u2601 YANILSAMA", "Hedef sahte sesler, patlamalar ve gölgeler görür. Kimse zarar görmez."],
        [TH.green, "\u2709 ZİHİN SESİ", "Hedefe telepatik mesaj fısıldar. Mesajı panelden yazarsın."],
        [0x4fc3f7, "\u25c6 ZİHİN KALKANI", "Zihnini korur; başkalarının zihin güçleri sana işlemez."]
    ];

    for (var i = 0; i < satir.length; i++)
    {
        S.text(SS + "l" + satir[i][1], 24, 72 + i * 24, satir[i][0], 0);
        S.text(satir[i][2], 24, 84 + i * 24, TH.dim, 0);
    }

    S.rect(24, 244, 432, 1, TH.border);
    S.text(SS + "lEşya / tuş bağlantıları", 24, 252, TH.text);
    S.text("kullan → sağ tık     sonrakiGuc → sol tık     birak → shift + sağ tık     main → panel", 24, 266, TH.gold, 0);
    S.text("Enerji: kontrol 3/sn, telekinezi 2/sn, kalkan 1.5/sn harcar; saniyede " + AYAR.yenilenmeSn + " dolar.", 24, 282, TH.faint, 0);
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

        if (dongudeMi(p.getStates()) === false && (tutOku(p).length > 0 || kalkanVar(p.getStates()))) loopBaslat(c, p);

        var nav = getNav(p);

        nav.tab = "guc";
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
        var data = ctx.getData();

        for (var i = 0; i < nav.fields.length; i++)
        {
            try { nav.d[nav.fields[i]] = String(data.getString(nav.fields[i])); } catch (e1) { }
        }

        var parts = id.split(":");
        var kapat = false;

        if (parts[0] === "in.msg") { saveNav(p, nav); return; }

        if (parts[0] === "tab") nav.tab = parts[1];
        else if (parts[0] === "sel") st.setNumber("zt_sel", Number(parts[1]));
        else if (parts[0] === "set") st.setNumber("zt_s_" + parts[1], Number(parts[2]));
        else if (parts[0] === "tg")
        {
            var key = "zt_s_" + parts[1];

            st.setNumber(key, num(st, key, 1) === 1 ? 0 : 1);
        }
        else if (parts[0] === "ses")
        {
            var msg = String(nav.d["in.msg"] || "").replace(/[\u00a7\r\n]/g, " ").replace(/^\s+|\s+$/g, "");

            if (msg.length < 2) toast(nav, "\u00d6nce bir mesaj yaz.", TH.red);
            else
            {
                st.setString("zt_msg", msg.substring(0, 80));

                var ay = ayarOku(st);
                var hd = hedefAl(p, ay.rng, ay);

                if (hd.err !== "") toast(nav, hd.err, TH.red);
                else if (enerjiOku(st) < 3) toast(nav, "Enerji yetersiz.", TH.red);
                else if (num(st, "zt_cd_ses", 0) > simdi()) toast(nav, "Zihin sesi \u015farj oluyor.", TH.orange);
                else
                {
                    enerjiYaz(st, enerjiOku(st) - 3);
                    st.setNumber("zt_cd_ses", simdi() + 1000);
                    sesGonder(c, p, hd.h, msg.substring(0, 80));
                    toast(nav, "Mesaj g\u00f6nderildi.");
                }
            }
        }
        else if (parts[0] === "go")
        {
            if (parts[1] === "use")
            {
                var ok = gucKullan(c, p, ayarOku(st).sel);
                var id2 = GUCLER[ayarOku(st).sel].id;

                if (ok && id2 !== "okuma" && id2 !== "kalkan" && id2 !== "ses") kapat = true;
                else if (!ok) toast(nav, "G\u00fc\u00e7 kullan\u0131lamad\u0131 (sohbet/eylem \u00e7ubu\u011funa bak).", TH.orange);
            }
            else if (parts[1] === "next")
            {
                st.setNumber("zt_sel", (ayarOku(st).sel + 1) % GUCLER.length);
            }
            else if (parts[1] === "rel")
            {
                if (parts.length > 2)
                {
                    var l = tutOku(p), k2 = [];

                    for (var j = 0; j < l.length; j++)
                    {
                        if (l[j].u === parts[2]) hedefSerbest(c, p, l[j], true);
                        else k2.push(l[j]);
                    }

                    tutYaz(p, k2);
                }
                else
                {
                    var n = hepsiniBirak(c, p, true);

                    toast(nav, n > 0 ? n + " zihin serbest." : "B\u0131rak\u0131lacak bir \u015fey yok.");
                }
            }
            else if (parts[1] === "relall") hepsiniBirak(c, p, true);
        }

        saveNav(p, nav);

        if (kapat) p.closeUI();
        else show(c, p, nav);
    }
    catch (err) { hataGoster(c, "handler", err); }
}

function zihinCikis(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) return;

        hepsiniBirak(c, p, false);
        p.getStates().setNumber("zt_sk", 0);
        p.getStates().setNumber("zt_hb", 0);
    }
    catch (err) { hataGoster(c, "cikis", err); }
}

function zihinGiris(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) return;

        p.getStates().setNumber("zt_hb", 0);

        if (kalkanVar(p.getStates())) loopBaslat(c, p);
    }
    catch (err) { hataGoster(c, "giris", err); }
}

function zihinAcil(c)
{
    try
    {
        var ps = liste(c.getServer().getAllPlayers());
        var n = 0;

        for (var i = 0; i < ps.length; i++)
        {
            n += hepsiniBirak(c, ps[i], false);
            ps[i].getStates().setNumber("zt_sk", 0);
            ps[i].getStates().setNumber("zt_hb", 0);

            try { ps[i].unlockPosition(); ps[i].unlockRotation(); } catch (err) { }

            efektAl(ps[i], "nausea");
            efektAl(ps[i], "blindness");
        }

        c.getSubject().send(SS + "a[Zihin Ta\u015f\u0131] " + n + " zihin serbest b\u0131rak\u0131ld\u0131, t\u00fcm etkiler temizlendi.");
    }
    catch (err) { hataGoster(c, "acil", err); }
}