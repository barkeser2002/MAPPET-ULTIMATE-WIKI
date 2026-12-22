// =====================================================================
//   SPAWN - SIMBIYOTIK KOSTUM (LEETHA / K7)  (Mappet Script)  v1.0
//
//   Spawn'in omurgasina bagli, yasayan siyah-kirmizi kostumu Leetha: komutunla sekil degistirir.
//   Dort FORM:
//     1) ZINCIRLER : kostumden zincirler firlar. Bir canliya vurursa onu sana CEKER ve sarar;
//                    bir yuzeye vurursa kendini ona dogru FIRLATIR (kanca).
//     2) DIKENLER  : kostum her yandan DIKENLER cikarir; diken patlamasi etrafindakilere hasar +
//                    savrulma verir.
//     3) KANATLAR  : pelerin devasa yarasa kanatlarina donusur; KANAT CIRP ile havaya firlar,
//                    ruzgar yakindakileri iter.
//     4) SILAH     : kol bir top/silaha donusur; 3 mermilik SERI ATES (yesil-kirmizi izli).
//   Kostum acikken bedenini kara-kirmizi simbiyot iplikleri sarar, gozlerin necroplasm YESILI parlar,
//   arkanda pelerin dalgalanir.
//   Hepsi NEKROPLAZMA enerjisi harcar; kendiliginden dolar.
//
//   Script adi Mappet panelinde "spawn_leetha" olmali (sonuna .js yazma).
//
//   BAGLANTILAR (Mappet esya olaylari / tuslar)
//   --------------------------------------
//   main          -> GUI (kostum, formlar, ayarlar)
//   kostum        -> kostumu cagir / dagit
//   kullan        -> secili formun gucunu kullanir               (oneri: sag tik)
//   sonrakiForm   -> bir sonraki forma gecer (zincir>diken>kanat>silah)  (oneri: sol tik)
//   leGiris / leCikis -> oyuncu girisi / cikisi tetikleyicileri
//   leAcil        -> yonetici: herkesin Leetha etkilerini temizler
// =====================================================================

var AYAR = {
    kullanicilar: [],        // dolu ise sadece bu oyuncular (kucuk harf). Bos = esyaya sahip herkes
    korumali: [],            // etkilenmeyecek oyuncular (kucuk harf)
    enerjiMax: 100,
    yenilenme: 4,            // saniyede dolan nekroplazma
    kostumBakim: 1.0,        // kostum acikken saniyede gider
    dongu: 2,                // dongu araligi (tick)
    maliyet: [15, 25, 15, 18],      // form sirasi: zincir, diken, kanat, silah
    bekle: [2500, 5000, 1200, 2000],
    hasarZincir: [0, 5, 8, 14],
    hasarDiken: [0, 10, 16, 26],
    hasarSilah: [0, 6, 9, 14],
    dikenYaricap: 4.5,
    yaratici: false
};

var SS = "\u00a7";

var KARA = [0.03, 0.03, 0.04];
var KIRMIZI = [0.85, 0.07, 0.1];
var KOYU = [0.4, 0.02, 0.05];
var YESIL = [0.22, 1.0, 0.42];
var CELIK = [0.62, 0.62, 0.68];
var BEYAZ = [1.0, 1.0, 1.0];

var FORM = [
    { id: "zincir", ad: "Zincirler", kisa: "Zincir", ikon: "\u221e", renk: 0xb0b4c0, tus: "Sa\u011f t\u0131k", tip: "Zincir f\u0131rlat: canl\u0131y\u0131 \u00e7ek ve sar, y\u00fczeye tak\u0131l\u0131p s\u0131\u00e7ra" },
    { id: "diken", ad: "Dikenler", kisa: "Diken", ikon: "\u2735", renk: 0xe0202a, tus: "Sa\u011f t\u0131k", tip: "Her yana diken patlamas\u0131: hasar + savrulma" },
    { id: "kanat", ad: "Pelerin & Kanatlar", kisa: "Kanat", ikon: "\u2766", renk: 0xc4121a, tus: "Sa\u011f t\u0131k", tip: "Kanat \u00e7\u0131rp: havaya f\u0131rla, r\u00fczgar\u0131 yak\u0131ndakileri iter" },
    { id: "silah", ad: "Silah", kisa: "Silah", ikon: "\u25ce", renk: 0x39ff6e, tus: "Sa\u011f t\u0131k", tip: "Koldan 3 mermilik seri at\u0131\u015f" }
];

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
        var satir = (err && err.lineNumber !== undefined) ? " (satir " + err.lineNumber + ")" : "";

        c.getSubject().send(SS + "c[Leetha hatasi @" + yer + "] " + SS + "f" + String(err && err.message ? err.message : err) + satir);
    }
    catch (e2) { }
}

function mesaj(p, m)
{
    try { p.sendActionBar(SS + "4\u2726 " + SS + "f" + m); } catch (err) { }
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

function carp(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }

function birim(a)
{
    var l = Math.sqrt(a[0] * a[0] + a[1] * a[1] + a[2] * a[2]) || 1;

    return [a[0] / l, a[1] / l, a[2] / l];
}

// ---------------------------------------------------------------------
//  AYARLAR, ENERJI
// ---------------------------------------------------------------------
function ayarOku(st)
{
    return {
        dmg: clamp(num(st, "lt_s_dmg", 2), 1, 3),
        rng: num(st, "lt_s_rng", 20),
        fx: clamp(num(st, "lt_s_fx", 2), 1, 3),
        lethal: num(st, "lt_s_lethal", 0) === 1,
        notify: num(st, "lt_s_notify", 1) === 1,
        gozler: num(st, "lt_s_gozler", 1) === 1,
        pelerin: num(st, "lt_s_pelerin", 1) === 1,
        dus: num(st, "lt_s_dus", 1) === 1,
        form: clamp(num(st, "lt_form", 0), 0, FORM.length - 1)
    };
}

function kostumAcik(st) { return num(st, "lt_on", 0) === 1; }

function dongudeMi(st) { return simdi() - num(st, "lt_hb", 0) < 3000; }

function enerjiOku(st)
{
    var e = num(st, "lt_e", AYAR.enerjiMax);

    if (!dongudeMi(st)) e = Math.min(AYAR.enerjiMax, e + (simdi() - num(st, "lt_et", simdi())) / 1000 * AYAR.yenilenme);

    return e;
}

function enerjiYaz(st, e)
{
    st.setNumber("lt_e", clamp(e, 0, AYAR.enerjiMax));
    st.setNumber("lt_et", simdi());
}

function istat(st, k, d) { st.setNumber(k, num(st, k, 0) + d); }

function kuyrukOku(p)
{
    var raw = mappet.get("lt.q." + lc(p.getName()));

    if (raw === null || raw === undefined) return [];

    try { var a = JSON.parse(String(raw)); return (a && a.length !== undefined) ? a : []; }
    catch (err) { return []; }
}

function kuyrukYaz(p, a) { mappet.set("lt.q." + lc(p.getName()), JSON.stringify(a)); }

function gecerli(p, e)
{
    if (e === null || e === undefined || e.isSame(p)) return false;

    try { if (!e.isLivingBase()) return false; } catch (err) { return false; }

    if (e.isPlayer())
    {
        if (AYAR.korumali.indexOf(lc(e.getName())) >= 0) return false;

        if (!AYAR.yaratici)
        {
            try { var gm = e.getGameMode(); if (gm === 1 || gm === 3) return false; } catch (e2) { }
        }
    }

    return true;
}

function hasarVer(p, e, miktar, ayar)
{
    var d = miktar;

    if (!ayar.lethal)
    {
        var hp = 20;

        try { hp = Number(e.getHp()); } catch (err) { }

        d = Math.min(d, Math.max(0, hp - 1));
    }

    if (d <= 0) return 0;

    try { e.damageAs(p, d); return d; } catch (e1) { }

    try { e.damage(d); return d; } catch (e2) { }

    return 0;
}

function acikMi(w, x, y, z)
{
    try { return String(w.getBlock(Math.floor(x), Math.floor(y), Math.floor(z)).getBlockId()) === "minecraft:air"; }
    catch (err) { return true; }
}

function oyuncuAl(c)
{
    var p = c.getSubject();

    if (p === null || p === undefined || !p.isPlayer()) return null;

    return p;
}

// ---------------------------------------------------------------------
//  KOSTUM ACMA / FORM
// ---------------------------------------------------------------------
function kostum(c)
{
    try
    {
        var p = oyuncuAl(c);

        if (p === null) return;

        if (!kullanabilirMi(p)) { mesaj(p, "Bu g\u00fcc\u00fc kullanma yetkin yok."); return; }

        if (kostumAcik(p.getStates())) kostumDagit(c, p);
        else kostumCagir(c, p);
    }
    catch (err) { hataGoster(c, "kostum", err); }
}

function kostumCagir(c, p)
{
    var st = p.getStates();

    if (kostumAcik(st)) return true;

    if (enerjiOku(st) < 5) { mesaj(p, "Nekroplazma yetersiz."); return false; }

    st.setNumber("lt_on", 1);
    enerjiYaz(st, enerjiOku(st));

    var w = p.getWorld();
    var pos = p.getPosition();

    ses(w, "minecraft:entity.wither.spawn", pos.x, pos.y, pos.z, 0.6, 1.6);
    ses(w, "minecraft:entity.enderdragon.growl", pos.x, pos.y, pos.z, 0.5, 1.4);
    par(w, "largesmoke", pos.x, pos.y + 1, pos.z, 24, 0.5, 0.8, 0.5, 0.04);

    for (var i = 0; i < 50; i++) toz(w, pos.x + rnd(-0.5, 0.5), pos.y + rnd(0, 2), pos.z + rnd(-0.5, 0.5), i % 3 === 0 ? KIRMIZI : KARA);

    mesaj(p, "Leetha seni sard\u0131. Form: " + FORM[ayarOku(st).form].ad);
    loopBaslat(c, p);

    return true;
}

function kostumDagit(c, p)
{
    var st = p.getStates();

    st.setNumber("lt_on", 0);
    efektAl(p, "jump_boost");
    efektAl(p, "resistance");

    var w = p.getWorld();
    var pos = p.getPosition();

    par(w, "smoke", pos.x, pos.y + 1, pos.z, 20, 0.4, 0.7, 0.4, 0.04);
    ses(w, "minecraft:block.fire.extinguish", pos.x, pos.y, pos.z, 0.7, 0.6);
    mesaj(p, "Leetha omurgana ekildi.");
}

function formSec(c, p, idx)
{
    var st = p.getStates();

    if (!kostumAcik(st) && !kostumCagir(c, p)) return false;

    st.setNumber("lt_form", idx);
    st.setNumber("lt_ftt", Number(p.getWorld().getTotalTime()));
    efektAl(p, "jump_boost");
    efektAl(p, "resistance");

    var w = p.getWorld();
    var pos = p.getPosition();

    // \u015fekil de\u011fi\u015ftirme: simbiyot k\u0131vr\u0131l\u0131p yeniden bi\u00e7imlenir
    for (var i = 0; i < 70; i++)
    {
        var a = rnd(0, Math.PI * 2), r = rnd(0.3, 1.1);

        toz(w, pos.x + Math.cos(a) * r, pos.y + rnd(0, 2.2), pos.z + Math.sin(a) * r, i % 4 === 0 ? YESIL : (i % 2 ? KIRMIZI : KARA));
    }

    par(w, "smoke", pos.x, pos.y + 1, pos.z, 16, 0.5, 0.8, 0.5, 0.05);
    ses(w, "minecraft:entity.wither.ambient", pos.x, pos.y, pos.z, 0.6, 1.5);
    ses(w, "minecraft:block.slime.place", pos.x, pos.y, pos.z, 0.9, 0.6);
    mesaj(p, "Form: " + SS + "c" + FORM[idx].ad + SS + "7  (" + AYAR.maliyet[idx] + " nekroplazma)");
    loopBaslat(c, p);

    return true;
}

function sonrakiForm(c)
{
    try
    {
        var p = oyuncuAl(c);

        if (p === null) return;

        if (!kullanabilirMi(p)) { mesaj(p, "Bu g\u00fcc\u00fc kullanma yetkin yok."); return; }

        formSec(c, p, (ayarOku(p.getStates()).form + 1) % FORM.length);
    }
    catch (err) { hataGoster(c, "sonrakiForm", err); }
}

// ---------------------------------------------------------------------
//  GUC KULLANIMI
// ---------------------------------------------------------------------
function kullan(c)
{
    try
    {
        var p = oyuncuAl(c);

        if (p === null) return;

        gucKullan(c, p);
    }
    catch (err) { hataGoster(c, "kullan", err); }
}

function gucKullan(c, p)
{
    var st = p.getStates();

    if (!kullanabilirMi(p)) { mesaj(p, "Bu g\u00fcc\u00fc kullanma yetkin yok."); return false; }
    if (!kostumAcik(st) && !kostumCagir(c, p)) return false;

    var ayar = ayarOku(st);
    var f = ayar.form;
    var bek = num(st, "lt_cd_" + f, 0) - simdi();

    if (bek > 0) { mesaj(p, FORM[f].ad + " \u015farj oluyor: " + Math.ceil(bek / 1000) + " sn"); return false; }

    var e = enerjiOku(st);

    if (e < AYAR.maliyet[f]) { mesaj(p, "Nekroplazma yetersiz! (" + Math.floor(e) + "/" + AYAR.maliyet[f] + ")"); return false; }

    var ok = false;

    if (f === 0) ok = zincirAt(c, p, ayar);
    else if (f === 1) ok = dikenAt(c, p, ayar);
    else if (f === 2) ok = kanatCirp(c, p, ayar, st);
    else ok = silahAt(c, p, ayar);

    if (ok)
    {
        enerjiYaz(st, e - AYAR.maliyet[f]);
        st.setNumber("lt_cd_" + f, simdi() + AYAR.bekle[f]);
        istat(st, "lt_st_" + f, 1);
        loopBaslat(c, p);
    }

    return ok;
}

function kuyrugaEkle(p, rec)
{
    var l = kuyrukOku(p);

    l.push(rec);
    kuyrukYaz(p, l);
}

// ---- 1) ZINCIR
function zincirAt(c, p, ayar)
{
    var w = p.getWorld();
    var pos = p.getPosition();
    var r;

    try { r = p.rayTrace(ayar.rng); } catch (err) { mesaj(p, "Hedef al\u0131namad\u0131."); return false; }

    var now = simdi();

    ses(w, "minecraft:entity.iron_golem.attack", pos.x, pos.y, pos.z, 0.8, 0.6);
    ses(w, "minecraft:block.chain.break", pos.x, pos.y, pos.z, 0.5, 0.8);

    if (r.isEntity() && gecerli(p, r.getEntity()))
    {
        var h = r.getEntity();

        kuyrugaEkle(p, { t: "zc", u: String(h.getUniqueId()), n: String(h.getName()), t0: now, c: 0, bit: 0 });

        try { h.lockPosition(h.getPosition().x, h.getPosition().y, h.getPosition().z); } catch (e2) { }

        if (ayar.notify && h.isPlayer())
        {
            try { h.sendTitleDurations(5, 40, 15); h.sendTitle(SS + "4" + SS + "lZ\u0130NC\u0130RLEND\u0130N"); h.sendSubtitle(SS + "7Leetha seni kendine \u00e7ekiyor"); } catch (e3) { }
        }

        mesaj(p, h.getName() + " zincirlendi!");

        return true;
    }

    if (r.isBlock())
    {
        var hp = r.getHitPosition();

        kuyrugaEkle(p, { t: "zk", ax: hp.x, ay: hp.y, az: hp.z, t0: now });
        mesaj(p, "Zincir tak\u0131ld\u0131: kendini f\u0131rlat\u0131yorsun!");

        return true;
    }

    // \u0131skalad\u0131: zincir sallan\u0131p geri \u00e7ekilir (g\u00f6rsel)
    var look = p.getLook();

    kuyrugaEkle(p, { t: "zm", t0: now, ax: pos.x + Number(look.x) * ayar.rng, ay: pos.y + 1.2 + Number(look.y) * ayar.rng, az: pos.z + Number(look.z) * ayar.rng });
    mesaj(p, "Zincir bo\u015fa gitti.");

    return true;
}

// ---- 2) DIKEN
function dikenAt(c, p, ayar)
{
    var w = p.getWorld();
    var pos = p.getPosition();

    kuyrugaEkle(p, { t: "dp", tt0: Number(w.getTotalTime()), x: pos.x, y: pos.y, z: pos.z, R: AYAR.dikenYaricap, dmg: AYAR.hasarDiken[ayar.dmg], hit: {}, d: 0, seed: Math.floor(Math.random() * 9999) });

    ses(w, "minecraft:entity.evocation_fangs.attack", pos.x, pos.y, pos.z, 1.0, 0.6);
    ses(w, "minecraft:entity.wither.break_block", pos.x, pos.y, pos.z, 0.6, 0.8);

    return true;
}

// ---- 3) KANAT
function kanatCirp(c, p, ayar, st)
{
    var w = p.getWorld();
    var pos = p.getPosition();
    var look = p.getLook();

    st.setNumber("lt_flapt", Number(w.getTotalTime()));

    try { p.addMotion(Number(look.x) * 0.9, 0.95, Number(look.z) * 0.9); } catch (err) { }

    if (ayar.dus) efektVer(p, "resistance", 80, 4);

    // r\u00fczgar: yak\u0131ndakileri iter
    var ents = liste(w.getEntities(pos.x, pos.y + 1, pos.z, 4.5));

    for (var i = 0; i < ents.length; i++)
    {
        var e = ents[i];

        if (!gecerli(p, e)) continue;

        var ep = e.getPosition();
        var dx = ep.x - pos.x, dz = ep.z - pos.z;
        var L = Math.sqrt(dx * dx + dz * dz) || 1;

        try { e.addMotion(dx / L * 0.8, 0.35, dz / L * 0.8); } catch (e2) { }
    }

    ses(w, "minecraft:entity.bat.takeoff", pos.x, pos.y, pos.z, 1.0, 0.5);
    ses(w, "minecraft:entity.enderdragon.flap", pos.x, pos.y, pos.z, 0.9, 1.2);
    par(w, "cloud", pos.x, pos.y + 0.2, pos.z, 18, 1.2, 0.1, 1.2, 0.1);
    par(w, "smoke", pos.x, pos.y + 0.5, pos.z, 12, 0.8, 0.2, 0.8, 0.08);

    return true;
}

// ---- 4) SILAH
function silahAt(c, p, ayar)
{
    kuyrugaEkle(p, { t: "ts", kal: 3, nxt: 0 });

    return true;
}

// ---------------------------------------------------------------------
//  DONGU
// ---------------------------------------------------------------------
function loopBaslat(c, p)
{
    var st = p.getStates();

    if (dongudeMi(st)) return;

    st.setNumber("lt_hb", simdi());
    st.setNumber("lt_lt", simdi());

    try { c.scheduleScript("leTick", 1); } catch (err) { }
}

function leTick(c)
{
    var sonraki = AYAR.dongu;

    try { sonraki = dongu(c); }
    catch (err) { hataGoster(c, "tick", err); sonraki = 6; }

    if (sonraki > 0)
    {
        try { c.scheduleScript("leTick", sonraki); } catch (e2) { }
    }
}

function dongu(c)
{
    var p0 = c.getSubject();

    if (p0 === null || p0 === undefined) return 0;

    var p = cevrimici(c, p0.getName());

    if (p === null || p === undefined) return 0;

    var st = p.getStates();
    var acik = kostumAcik(st);
    var q = kuyrukOku(p);

    if (!acik && q.length === 0)
    {
        st.setNumber("lt_hb", 0);

        return 0;
    }

    var now = simdi();
    var w = p.getWorld();
    var tt = Number(w.getTotalTime());
    var ayar = ayarOku(st);
    var dt = clamp((now - num(st, "lt_lt", now)) / 1000, 0, 1);
    var i;

    st.setNumber("lt_hb", now);
    st.setNumber("lt_lt", now);

    if (acik) kostumGorseli(p, w, tt, ayar, st);

    // g\u00fc\u00e7 kuyru\u011fu
    var kalan = [];

    for (i = 0; i < q.length; i++)
    {
        var keep = false;
        var r = q[i];

        if (r.t === "zc") keep = zcAdim(c, p, w, r, now, tt, ayar, st);
        else if (r.t === "zk") keep = zkAdim(p, w, r, now, tt);
        else if (r.t === "zm") keep = zmAdim(p, w, r, now, tt);
        else if (r.t === "dp") keep = dpAdim(p, w, r, tt, ayar, st);
        else if (r.t === "ts") keep = tsAdim(p, w, r, tt, ayar, st);

        if (keep) kalan.push(r);
    }

    kuyrukYaz(p, kalan);

    // enerji
    var gider = acik ? AYAR.kostumBakim : 0;
    var e = num(st, "lt_e", AYAR.enerjiMax) + (AYAR.yenilenme - gider) * dt;

    e = clamp(e, 0, AYAR.enerjiMax);
    st.setNumber("lt_e", e);
    st.setNumber("lt_et", now);

    if (acik && e <= 0.5)
    {
        kostumDagit(c, p);
        mesaj(p, "Nekroplazma t\u00fckendi, kost\u00fcm da\u011f\u0131ld\u0131.");
    }

    // kanat formunda s\u00fcrekli koruma
    if (acik && ayar.form === 2 && tt % 20 === 0 && ayar.dus) efektVer(p, "jump_boost", 50, 1);

    return AYAR.dongu;
}

// ---------------------------------------------------------------------
//  KOSTUM GORSELI
// ---------------------------------------------------------------------
function govdeKonum(p)
{
    var pos = p.getPosition();
    var yaw = Number(p.getRotations().y) * Math.PI / 180;

    return {
        x: pos.x, y: pos.y, z: pos.z,
        f: [-Math.sin(yaw), 0, Math.cos(yaw)],
        r: [-Math.cos(yaw), 0, -Math.sin(yaw)]
    };
}

function kostumGorseli(p, w, tt, ayar, st)
{
    var g = govdeKonum(p);
    var look = p.getLook();
    var n = [0, 4, 6, 9][ayar.fx];
    var i;

    // beden etraf\u0131nda d\u00f6nen simbiyot iplikleri
    for (i = 0; i < n; i++)
    {
        var f = (i / n + tt * 0.02) % 1;
        var a = tt * 0.14 + f * 11 + i;
        var rr = 0.42 + Math.sin(tt * 0.1 + i) * 0.06;

        toz(w, g.x + Math.cos(a) * rr, g.y + f * 1.9, g.z + Math.sin(a) * rr, i % 3 === 0 ? KIRMIZI : KARA);
    }

    // g\u00f6\u011f\u00fcs: k\u0131rm\u0131z\u0131 nekroplazma kalbi
    if (tt % 4 === 0) toz(w, g.x + g.f[0] * 0.3, g.y + 1.25, g.z + g.f[2] * 0.3, i % 2 ? KIRMIZI : YESIL);

    // ye\u015fil g\u00f6zler
    if (ayar.gozler)
    {
        var eh = Number(p.getEyeHeight());

        toz(w, g.x + Number(look.x) * 0.28 + g.r[0] * 0.13, g.y + eh, g.z + Number(look.z) * 0.28 + g.r[2] * 0.13, YESIL);
        toz(w, g.x + Number(look.x) * 0.28 - g.r[0] * 0.13, g.y + eh, g.z + Number(look.z) * 0.28 - g.r[2] * 0.13, YESIL);
    }

    // forma \u00f6zg\u00fc g\u00f6rsel
    if (ayar.form === 0) zincirGorseli(w, g, tt, ayar);
    else if (ayar.form === 1) dikenGorseli(w, g, tt, ayar);
    else if (ayar.form === 2) kanatGorseli(w, g, tt, ayar, st);
    else silahGorseli(w, g, look, tt, ayar);

    // pelerin (kanat de\u011filse)
    if (ayar.pelerin && ayar.form !== 2) pelerinGorseli(w, g, tt, ayar);

    // \u015fekil de\u011fi\u015ftirme an\u0131 par\u0131lt\u0131s\u0131
    var ft = tt - num(st, "lt_ftt", -100);

    if (ft >= 0 && ft < 14)
    {
        for (i = 0; i < 6; i++) toz(w, g.x + rnd(-0.7, 0.7), g.y + rnd(0, 2.1), g.z + rnd(-0.7, 0.7), YESIL);
    }
}

function pelerinGorseli(w, g, tt, ayar)
{
    var col = [0, 4, 6, 8][ayar.fx];
    var row = [0, 5, 7, 9][ayar.fx];

    for (var u = 0; u < col; u++)
    {
        var uu = col === 1 ? 0.5 : u / (col - 1);

        for (var v = 0; v < row; v++)
        {
            var vv = v / (row - 1);
            var sway = Math.sin(tt * 0.12 + vv * 2.4 + uu * 2) * 0.14 * vv + Math.sin(tt * 0.05) * 0.06 * vv;
            var geri = 0.2 + vv * 0.55 + sway;
            var y = g.y + 1.55 - vv * 1.4;
            var x = g.x + g.r[0] * (uu - 0.5) * (0.7 + vv * 0.5) - g.f[0] * geri;
            var z = g.z + g.r[2] * (uu - 0.5) * (0.7 + vv * 0.5) - g.f[2] * geri;

            toz(w, x, y, z, (u === 0 || u === col - 1 || v === row - 1) ? KARA : (v % 2 ? KIRMIZI : KOYU));
        }
    }
}

// zincir formu: kolda sark\u0131yor zincirler
function zincirGorseli(w, g, tt, ayar)
{
    for (var side = -1; side <= 1; side += 2)
    {
        var hx = g.x + g.r[0] * 0.38 * side, hz = g.z + g.r[2] * 0.38 * side, hy = g.y + 1.1;

        for (var i = 1; i <= 7; i++)
        {
            var f = i / 7;
            var sal = Math.sin(tt * 0.13 + f * 3 + side) * 0.1 * f;

            toz(w, hx + sal + g.f[0] * f * 0.3, hy - f * 0.95 + Math.sin(f * Math.PI) * 0.05, hz + sal + g.f[2] * f * 0.3, i % 2 ? CELIK : KIRMIZI);
        }
    }
}

// diken formu: omuz, sırt ve ön kollardan dikenler
function dikenGorseli(w, g, tt, ayar)
{
    var nok = [[-0.3, 1.5, -0.1], [0.3, 1.5, -0.1], [-0.42, 1.0, 0], [0.42, 1.0, 0], [0, 1.7, -0.2], [-0.15, 0.7, -0.15], [0.15, 0.7, -0.15]];

    for (var i = 0; i < nok.length; i++)
    {
        var n0 = nok[i];
        var bx = g.x + g.r[0] * n0[0] + g.f[0] * n0[2], bz = g.z + g.r[2] * n0[0] + g.f[2] * n0[2], by = g.y + n0[1];
        var dx = g.r[0] * n0[0] * 1.6 - g.f[0] * 0.5, dz = g.r[2] * n0[0] * 1.6 - g.f[2] * 0.5, dy = 0.55 + (i % 3) * 0.1;
        var boy = 0.55 + Math.sin(tt * 0.1 + i) * 0.06;

        for (var k = 0; k <= 4; k++)
        {
            var f = k / 4 * boy / 0.55;

            toz(w, bx + dx * f, by + dy * f, bz + dz * f, k === 4 ? BEYAZ : (k % 2 ? KIRMIZI : KARA));
        }
    }
}

// kanat formu: devasa yarasa kanatlar\u0131
function kanatGorseli(w, g, tt, ayar, st)
{
    var flap = tt - num(st, "lt_flapt", -100);
    var genlik = 0.22 + (flap >= 0 && flap < 16 ? (1 - flap / 16) * 0.65 : 0);
    var faz = flap >= 0 && flap < 16 ? tt * 0.7 : tt * 0.12;
    var a = Math.sin(faz) * genlik - 0.1;
    var tips = [[3.5, 2.1, 0.7], [3.9, 0.9, 1.1], [3.4, -0.4, 1.3], [2.5, -1.5, 1.0]];
    var wr = [1.5, 1.3, 0.2];
    var taban = [0.25, -0.5, 0.15];
    var yog = [0, 14, 22, 30][ayar.fx];
    var side, i, j;

    for (side = -1; side <= 1; side += 2)
    {
        var sx = g.x + g.f[0] * -0.2 + g.r[0] * 0.25 * side, sy = g.y + 1.45, sz = g.z + g.f[2] * -0.2 + g.r[2] * 0.25 * side;

        var dun = function (l)
        {
            var x = l[0] * Math.cos(a) - l[1] * Math.sin(a);
            var y = l[0] * Math.sin(a) + l[1] * Math.cos(a);

            return [sx + g.r[0] * side * x - g.f[0] * l[2], sy + y, sz + g.r[2] * side * x - g.f[2] * l[2]];
        };

        var W0 = dun([0, 0, 0]), WR = dun(wr);
        var kem = [W0, WR], tp = [];

        for (i = 0; i < tips.length; i++) tp.push(dun(tips[i]));

        // kemikler
        var bonlar = [[W0, WR]];

        for (i = 0; i < tp.length; i++) bonlar.push([WR, tp[i]]);

        for (i = 0; i < bonlar.length; i++)
        {
            var b0 = bonlar[i][0], b1 = bonlar[i][1];
            var L = Math.sqrt(Math.pow(b1[0] - b0[0], 2) + Math.pow(b1[1] - b0[1], 2) + Math.pow(b1[2] - b0[2], 2));
            var n = Math.max(2, Math.round(L / 0.32));

            for (j = 0; j <= n; j++) toz(w, lerp(b0[0], b1[0], j / n), lerp(b0[1], b1[1], j / n), lerp(b0[2], b1[2], j / n), i === 0 ? KARA : (j % 3 === 0 ? KIRMIZI : KARA));
        }

        // zar: omuz taban\u0131 ile u\u00e7lar aras\u0131ndaki \u00fc\u00e7genler
        var B = dun(taban);

        for (i = 0; i < tp.length - 1; i++)
        {
            for (j = 0; j < yog / 3; j++)
            {
                var r1 = Math.random(), r2 = Math.random();

                if (r1 + r2 > 1) { r1 = 1 - r1; r2 = 1 - r2; }

                var px = B[0] + (tp[i][0] - B[0]) * r1 + (tp[i + 1][0] - B[0]) * r2;
                var py = B[1] + (tp[i][1] - B[1]) * r1 + (tp[i + 1][1] - B[1]) * r2;
                var pz = B[2] + (tp[i][2] - B[2]) * r1 + (tp[i + 1][2] - B[2]) * r2;

                toz(w, px, py, pz, j % 3 === 0 ? KOYU : KIRMIZI);
            }

            // kenar \u00e7izgisi (u\u00e7tan u\u00e7a)
            for (j = 0; j <= 4; j++) toz(w, lerp(tp[i][0], tp[i + 1][0], j / 4), lerp(tp[i][1], tp[i + 1][1], j / 4), lerp(tp[i][2], tp[i + 1][2], j / 4), KARA);
        }
    }
}

// silah formu: sa\u011f kol top
function silahGorseli(w, g, look, tt, ayar)
{
    var hx = g.x + g.r[0] * -0.38 + Number(look.x) * 0.35, hy = g.y + 1.2 + Number(look.y) * 0.25, hz = g.z + g.r[2] * -0.38 + Number(look.z) * 0.35;
    var d = birim([Number(look.x), Number(look.y), Number(look.z)]);

    for (var i = 0; i <= 7; i++)
    {
        var f = i / 7 * 0.9;

        toz(w, hx + d[0] * f, hy + d[1] * f, hz + d[2] * f, i % 3 === 0 ? KIRMIZI : CELIK);
    }

    toz(w, hx + d[0] * 0.95, hy + d[1] * 0.95, hz + d[2] * 0.95, YESIL);

    if (tt % 6 === 0) par(w, "smoke", hx + d[0] * 0.9, hy + d[1] * 0.9, hz + d[2] * 0.9, 1, 0.03, 0.03, 0.03, 0.0);
}

// ---------------------------------------------------------------------
//  KUYRUK ADIMLARI
// ---------------------------------------------------------------------
function elKonum(p)
{
    var g = govdeKonum(p);

    return [g.x + g.r[0] * -0.38 + g.f[0] * 0.3, g.y + 1.15, g.z + g.r[2] * -0.38 + g.f[2] * 0.3];
}

function zincirCiz(w, a, b, tt, sag)
{
    var dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2];
    var L = Math.sqrt(dx * dx + dy * dy + dz * dz);
    var n = Math.max(2, Math.round(L / 0.3));

    for (var i = 0; i <= n; i++)
    {
        var f = i / n;
        var d = Math.sin(f * Math.PI) * sag;

        toz(w, a[0] + dx * f, a[1] + dy * f - d, a[2] + dz * f, i % 2 ? CELIK : KIRMIZI);

        if (i % 5 === 0) toz(w, a[0] + dx * f + rnd(-0.06, 0.06), a[1] + dy * f - d + 0.08, a[2] + dz * f, YESIL);
    }
}

// zincirle \u00e7ekilen hedef
function zcAdim(c, p, w, rec, now, tt, ayar, st)
{
    var h = null;

    try { h = c.getServer().getEntity(rec.u); } catch (err) { h = null; }

    if (h === null || h === undefined) return false;

    var hp = 1;

    try { hp = Number(h.getHp()); } catch (e1) { }

    var el = (now - rec.t0) / 1000;

    if (hp <= 0 || el > 0.7 + 2.0)
    {
        try { h.unlockPosition(); } catch (e2) { }

        return false;
    }

    var g = govdeKonum(p);
    var tx = g.x + g.f[0] * 2.0, ty = g.y, tz = g.z + g.f[2] * 2.0;
    var hpos = h.getPosition();

    if (!rec.c && el < 0.7)
    {
        var nx = hpos.x + (tx - hpos.x) * 0.4, ny = hpos.y + (ty - hpos.y) * 0.4, nz = hpos.z + (tz - hpos.z) * 0.4;

        try { h.lockPosition(nx, ny, nz); if (!h.isPlayer()) h.setPosition(nx, ny, nz); } catch (e3) { }

        var dist = Math.sqrt(Math.pow(tx - nx, 2) + Math.pow(tz - nz, 2));

        if (dist < 0.9) rec.c = 1;
    }

    if (!rec.c && el >= 0.7) rec.c = 1;

    if (rec.c === 1)
    {
        rec.c = 2;

        var v = hasarVer(p, h, AYAR.hasarZincir[ayar.dmg], ayar);

        istat(st, "lt_st_hasar", v);
        efektVer(h, "slowness", 50, 3);
        ses(w, "minecraft:entity.iron_golem.hurt", hpos.x, hpos.y, hpos.z, 0.9, 0.6);
        par(w, "crit", hpos.x, hpos.y + 1, hpos.z, 16, 0.4, 0.5, 0.4, 0.5);
        par(w, "explode", hpos.x, hpos.y + 1, hpos.z, 1, 0, 0, 0, 0.0);
    }

    // zincir \u00e7izgisi + g\u00f6vdeyi saran halkalar
    var hh = h.getPosition();

    zincirCiz(w, elKonum(p), [hh.x, hh.y + 1.1, hh.z], tt, rec.c ? 0.1 : 0.35);

    if (rec.c === 2)
    {
        for (var i = 0; i < 6; i++)
        {
            var a = i * Math.PI / 3 + tt * 0.1;

            toz(w, hh.x + Math.cos(a) * 0.5, hh.y + 0.4 + (i % 3) * 0.5, hh.z + Math.sin(a) * 0.5, i % 2 ? CELIK : KIRMIZI);
        }
    }

    return true;
}

// kanca: kendini y\u00fczeye f\u0131rlat
function zkAdim(p, w, rec, now, tt)
{
    var el = (now - rec.t0) / 1000;
    var pos = p.getPosition();
    var dx = rec.ax - pos.x, dy = rec.ay - (pos.y + 1), dz = rec.az - pos.z;
    var dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

    zincirCiz(w, elKonum(p), [rec.ax, rec.ay, rec.az], tt, 0.05);
    par(w, "crit", rec.ax, rec.ay, rec.az, 3, 0.1, 0.1, 0.1, 0.2);

    if (dist < 2.4 || el > 1.4)
    {
        try { p.setMotion(dx / dist * 0.2, 0.25, dz / dist * 0.2); } catch (err) { }

        return false;
    }

    try { p.setMotion(dx / dist * 0.95, dy / dist * 0.95 + 0.12, dz / dist * 0.95); } catch (e2) { }

    return true;
}

// \u0131skalayan zincir: uzan\u0131p geri \u00e7ekilir
function zmAdim(p, w, rec, now, tt)
{
    var el = (now - rec.t0) / 1000;

    if (el > 0.6) return false;

    var k = el < 0.3 ? el / 0.3 : 1 - (el - 0.3) / 0.3;
    var a = elKonum(p);
    var b = [lerp(a[0], rec.ax, k), lerp(a[1], rec.ay, k), lerp(a[2], rec.az, k)];

    zincirCiz(w, a, b, tt, 0.3 * (1 - k));

    return true;
}

// diken patlamas\u0131
function dpAdim(p, w, rec, tt, ayar, st)
{
    var age = tt - rec.tt0;
    var N = 18;

    if (age > 18) return false;

    var k = ease(age / 8);
    var solma = age > 12 ? 1 - (age - 12) / 6 : 1;

    for (var i = 0; i < N; i++)
    {
        var a = i * Math.PI * 2 / N + (i % 2) * 0.12;
        var el = 0.2 + (i % 3) * 0.28;               // y\u00fckseli\u015f a\u00e7\u0131s\u0131
        var L = rec.R * k * (0.75 + (i % 4) * 0.08);
        var dx = Math.cos(a) * Math.cos(el), dy = Math.sin(el), dz = Math.sin(a) * Math.cos(el);
        var n = Math.max(3, Math.round(L / 0.32));

        for (var j = 0; j <= n; j++)
        {
            var f = j / n;

            if (Math.random() > solma) continue;

            toz(w, rec.x + dx * L * f, rec.y + 1.0 + dy * L * f, rec.z + dz * L * f, j === n ? BEYAZ : (j % 2 ? KIRMIZI : KARA));
        }
    }

    // yere halka
    if (age < 10)
    {
        for (var q = 0; q < 28; q++)
        {
            var ra = q * Math.PI / 14;

            toz(w, rec.x + Math.cos(ra) * rec.R * k, rec.y + 0.1, rec.z + Math.sin(ra) * rec.R * k, KIRMIZI);
        }
    }

    if (age >= 3 && !rec.d)
    {
        rec.d = 1;

        var ents = liste(w.getEntities(rec.x, rec.y + 1, rec.z, rec.R));

        for (var e = 0; e < ents.length; e++)
        {
            var h = ents[e];

            if (!gecerli(p, h)) continue;

            var v = hasarVer(p, h, rec.dmg, ayar);
            var hp = h.getPosition();
            var ddx = hp.x - rec.x, ddz = hp.z - rec.z, L2 = Math.sqrt(ddx * ddx + ddz * ddz) || 1;

            try { h.addMotion(ddx / L2 * 1.0, 0.4, ddz / L2 * 1.0); } catch (e2) { }

            efektVer(h, "slowness", 50, 1);
            istat(st, "lt_st_hasar", v);
            par(w, "crit", hp.x, hp.y + 1, hp.z, 16, 0.4, 0.5, 0.4, 0.5);
            ses(w, "minecraft:entity.player.attack.crit", hp.x, hp.y, hp.z, 0.9, 0.7);
        }

        ses(w, "minecraft:block.anvil.land", rec.x, rec.y, rec.z, 0.6, 0.6);
    }

    return true;
}

// seri at\u0131\u015f
function tsAdim(p, w, rec, tt, ayar, st)
{
    if (rec.nxt === 0) rec.nxt = tt;

    if (tt < rec.nxt) return true;

    rec.nxt = tt + 3;
    rec.kal--;

    var look = birim([Number(p.getLook().x), Number(p.getLook().y), Number(p.getLook().z)]);
    var a = elKonum(p);
    var bitis = [a[0] + look[0] * 28, a[1] + look[1] * 28, a[2] + look[2] * 28];
    var vurulan = null;
    var r;

    try { r = p.rayTrace(28); } catch (err) { r = null; }

    if (r !== null)
    {
        if (r.isEntity() && gecerli(p, r.getEntity()))
        {
            vurulan = r.getEntity();

            var ep = vurulan.getPosition();

            bitis = [ep.x, ep.y + Number(vurulan.getHeight()) * 0.6, ep.z];
        }
        else if (r.isBlock())
        {
            var hp = r.getHitPosition();

            bitis = [hp.x, hp.y, hp.z];
        }
    }

    // izli merminin \u00e7izgisi
    var dx = bitis[0] - a[0], dy = bitis[1] - a[1], dz = bitis[2] - a[2];
    var L = Math.sqrt(dx * dx + dy * dy + dz * dz);
    var n = Math.max(3, Math.round(L / 0.5));

    for (var i = 0; i <= n; i++)
    {
        var f = i / n;

        toz(w, a[0] + dx * f, a[1] + dy * f, a[2] + dz * f, i % 3 === 0 ? BEYAZ : (i % 2 ? YESIL : KIRMIZI));
    }

    // namlu alevi + isabet
    par(w, "flame", a[0], a[1], a[2], 6, 0.05, 0.05, 0.05, 0.03);
    par(w, "explode", bitis[0], bitis[1], bitis[2], 1, 0, 0, 0, 0.0);
    par(w, "flame", bitis[0], bitis[1], bitis[2], 8, 0.2, 0.2, 0.2, 0.05);
    ses(w, "minecraft:entity.blaze.shoot", a[0], a[1], a[2], 0.9, 1.4);
    ses(w, "minecraft:entity.generic.explode", bitis[0], bitis[1], bitis[2], 0.5, 1.6);

    var dmg = AYAR.hasarSilah[ayar.dmg];

    if (vurulan !== null) istat(st, "lt_st_hasar", hasarVer(p, vurulan, dmg, ayar));

    // k\u00fc\u00e7\u00fck patlama alan\u0131
    var yakin = liste(w.getEntities(bitis[0], bitis[1], bitis[2], 1.6));

    for (var e = 0; e < yakin.length; e++)
    {
        if (!gecerli(p, yakin[e]) || (vurulan !== null && yakin[e].isSame(vurulan))) continue;

        istat(st, "lt_st_hasar", hasarVer(p, yakin[e], dmg * 0.5, ayar));
    }

    return rec.kal > 0;
}

// ---------------------------------------------------------------------
//  OTURUM
// ---------------------------------------------------------------------
function temizOyuncu(c, p)
{
    var q = kuyrukOku(p);

    for (var i = 0; i < q.length; i++)
    {
        if (q[i].t === "zc")
        {
            var h = null;

            try { h = c.getServer().getEntity(q[i].u); } catch (err) { h = null; }

            if (h !== null && h !== undefined) { try { h.unlockPosition(); } catch (e2) { } }
        }
    }

    kuyrukYaz(p, []);
    efektAl(p, "jump_boost");
    efektAl(p, "resistance");
    p.getStates().setNumber("lt_on", 0);
    p.getStates().setNumber("lt_hb", 0);
}

function leCikis(c)
{
    try
    {
        var p = oyuncuAl(c);

        if (p !== null) temizOyuncu(c, p);
    }
    catch (err) { hataGoster(c, "cikis", err); }
}

function leGiris(c)
{
    try
    {
        var p = oyuncuAl(c);

        if (p === null) return;

        p.getStates().setNumber("lt_hb", 0);
        p.getStates().setNumber("lt_on", 0);
    }
    catch (err) { hataGoster(c, "giris", err); }
}

function leAcil(c)
{
    try
    {
        var ps = liste(c.getServer().getAllPlayers());

        for (var i = 0; i < ps.length; i++)
        {
            temizOyuncu(c, ps[i]);
            efektAl(ps[i], "slowness");

            try { ps[i].unlockPosition(); } catch (err) { }
        }

        c.getSubject().send(SS + "a[Leetha] T\u00fcm etkiler temizlendi.");
    }
    catch (err) { hataGoster(c, "acil", err); }
}

// ---------------------------------------------------------------------
//  ARAYUZ
// ---------------------------------------------------------------------
var W = 480, H = 332;

var TH = {
    bg: 0x050203, panel: 0x0d0507, card: 0x170a0d, card2: 0x26100f, border: 0x5a1a1c,
    red: 0xe0202a, crimson: 0x9c0e16, dark: 0x4a0810, green: 0x39ff6e, steel: 0xb0b4c0, white: 0xffffff, gold: 0xf5c451, orange: 0xffa94d,
    text: 0xf4e8e8, dim: 0xb89a9c, faint: 0x7a5a5c
};

var BTN = {
    primary: { top: 0xf0343e, bot: 0x8a0c14, fg: 0xffffff },
    success: { top: 0x39ff6e, bot: 0x16a040, fg: 0x021208 },
    secondary: { top: 0x4a1a1c, bot: 0x2e0e10, fg: 0xf4e8e8 },
    ghost: { top: 0x26100f, bot: 0x170a0d, fg: 0xd0b0b0 },
    disabled: { top: 0x1c0a0c, bot: 0x140607, fg: 0x7a5a5c }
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
    this.rect(x, y, w, h, 0x030102);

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

// iki nokta aras\u0131 kal\u0131n \u00e7izgi
Pen.prototype.hat = function (x1, y1, x2, y2, rgb, kal, a)
{
    var dx = x2 - x1, dy = y2 - y1;
    var n = Math.max(1, Math.round(Math.sqrt(dx * dx + dy * dy)));

    for (var i = 0; i <= n; i++) this.rect(Math.round(x1 + dx * i / n), Math.round(y1 + dy * i / n), kal, kal, rgb, a);
};

// yarasa kanad\u0131 (yon: -1 sol, +1 sa\u011f); omuz (ox,oy)
Pen.prototype.kanat = function (ox, oy, yon, W0, pay)
{
    var i, dx;

    for (dx = 0; dx < W0; dx += 2)
    {
        var f = dx / W0;
        var top = -50 * Math.sin(f * Math.PI / 2) * pay;
        var bot = (-50 + 84 * Math.pow(1 - f, 1.4)) * pay + Math.abs(Math.sin(f * Math.PI * 3)) * 5;
        var x = yon > 0 ? ox + dx : ox - dx - 2;

        if (bot - top < 2) continue;

        this.grad(x, oy + top, 2, bot - top, mixc(TH.red, 0x000000, 0.25), TH.dark);
    }

    // kemikler
    var tips = [[0.95, -46], [0.88, -14], [0.7, 14], [0.4, 30]];

    this.hat(ox, oy, ox + yon * W0 * 0.38, oy - 20 * pay, 0x050203, 3, 0xff);

    for (i = 0; i < tips.length; i++)
    {
        this.hat(ox + yon * W0 * 0.38, oy - 20 * pay, ox + yon * W0 * tips[i][0], oy + tips[i][1] * pay, 0x050203, 2, 0xff);
    }

    // \u00fcst kenar parlamas\u0131
    for (dx = 0; dx < W0; dx += 3)
    {
        var ff = dx / W0;

        this.rect(yon > 0 ? ox + dx : ox - dx, oy - 50 * Math.sin(ff * Math.PI / 2) * pay, 2, 2, TH.red);
    }
};

// zincir (as\u0131l\u0131) halkalar\u0131
Pen.prototype.zincir = function (x, y, boy)
{
    for (var i = 0; i < boy; i += 5)
    {
        var dikey = (i / 5) % 2 === 0;

        if (dikey)
        {
            this.rect(x - 1, y + i, 4, 6, 0x2a2a30);
            this.rect(x, y + i + 1, 2, 4, TH.steel);
        }
        else
        {
            this.rect(x - 2, y + i + 1, 6, 4, 0x2a2a30);
            this.rect(x - 1, y + i + 2, 4, 2, TH.steel);
        }
    }
};

// sivri diken
Pen.prototype.diken = function (x, y, ang, boy, gen)
{
    for (var i = 0; i < boy; i++)
    {
        var w = Math.max(1, Math.round(gen * (1 - i / boy)));

        this.rect(Math.round(x + Math.cos(ang) * i - w / 2), Math.round(y + Math.sin(ang) * i - w / 2), w, w, i > boy - 3 ? TH.white : (i % 4 < 2 ? 0x080304 : TH.red));
    }
};

// Spawn b\u00fcst\u00fc: form + kost\u00fcm a\u00e7\u0131k m\u0131
Pen.prototype.spawn = function (cx, cy, form, acik, tt)
{
    var i;
    var a = acik ? 0xff : 0x60;

    // arka plan: kanat / pelerin
    if (acik && form === 2)
    {
        this.kanat(cx - 12, cy - 6, -1, 84, 1.0);
        this.kanat(cx + 12, cy - 6, 1, 84, 1.0);
    }
    else if (acik)
    {
        for (i = 0; i < 70; i++)
        {
            var wd = 30 + Math.round(i * 0.55);
            var shade = i % 12 < 6 ? 0xa0121a : 0x72090f;

            this.rect(cx - wd, cy + 6 + i, wd * 2, 1, shade);
            this.rect(cx - wd, cy + 6 + i, 2, 1, 0x050203);
            this.rect(cx + wd - 2, cy + 6 + i, 2, 1, 0x050203);
        }
    }

    // g\u00f6vde: omuzlar ve g\u00f6\u011f\u00fcs
    for (i = 0; i < 52; i++)
    {
        var w2 = i < 10 ? 38 + i * 0.6 : 44 - (i - 10) * 0.28;

        this.rect(Math.round(cx - w2), cy + 18 + i, Math.round(w2 * 2), 1, mixc(0x14080a, 0x050203, i / 52), a);
    }

    // omuz zırhı / simbiyot kenarlar\u0131
    this.rect(cx - 46, cy + 18, 22, 8, 0x0a0405, a);
    this.rect(cx + 24, cy + 18, 22, 8, 0x0a0405, a);
    this.rect(cx - 46, cy + 18, 22, 1, TH.red, a);
    this.rect(cx + 24, cy + 18, 22, 1, TH.red, a);

    // g\u00f6\u011f\u00fcs kafatas\u0131 amblemi
    this.circle(cx, cy + 40, 7, 0xe8e0d8, acik ? 0xe0 : 0x40);
    this.rect(cx - 4, cy + 38, 3, 3, 0x050203, a);
    this.rect(cx + 2, cy + 38, 3, 3, 0x050203, a);
    this.rect(cx - 2, cy + 44, 5, 2, 0x050203, a);

    // kırmızı \u015feritler
    this.rect(cx - 2, cy + 18, 4, 52, TH.crimson, acik ? 0x90 : 0x30);

    // bo\u011faz + ba\u015f: maske
    this.rect(cx - 6, cy + 8, 12, 12, 0x0a0405, a);
    this.circle(cx, cy - 6, 20, TH.red, acik ? 0x70 : 0x20);
    this.circle(cx, cy - 6, 19, 0x060304, 0xff);
    this.rect(cx - 15, cy - 20, 30, 6, 0x0c0506);

    // maske ya\u015fartma izleri
    this.rect(cx - 12, cy + 4, 2, 10, TH.red, acik ? 0xc0 : 0x40);
    this.rect(cx + 10, cy + 4, 2, 10, TH.red, acik ? 0xc0 : 0x40);

    // ye\u015fil g\u00f6zler
    var gz = acik ? TH.green : 0x1a5a30;

    this.circle(cx - 8, cy - 7, 7, TH.green, acik ? 0x30 : 0x10);
    this.circle(cx + 8, cy - 7, 7, TH.green, acik ? 0x30 : 0x10);

    for (i = 0; i < 4; i++)
    {
        this.rect(cx - 13 + i * 2, cy - 9 + (i < 2 ? 0 : 0) + Math.round((3 - i) * 0.6), 2, 4 - (i > 2 ? 1 : 0), gz);
        this.rect(cx + 6 + i * 2, cy - 9 + Math.round(i * 0.6), 2, 4 - (i < 1 ? 1 : 0), gz);
    }

    // forma \u00f6zg\u00fc
    if (!acik) return;

    if (form === 0)
    {
        // iki omuzdan sarkan zincirler + g\u00f6\u011fs\u00fcn \u00fczerinde \u00e7apraz
        this.zincir(cx - 42, cy + 28, 52);
        this.zincir(cx + 42, cy + 28, 52);
        this.hat(cx - 40, cy + 28, cx + 8, cy + 66, TH.steel, 2, 0xc0);
        this.hat(cx + 40, cy + 28, cx - 8, cy + 66, TH.steel, 2, 0xc0);
    }
    else if (form === 1)
    {
        // omuz, ba\u015f ve kol dikenleri
        this.diken(cx - 40, cy + 18, -Math.PI * 0.8, 24, 6);
        this.diken(cx + 40, cy + 18, -Math.PI * 0.2, 24, 6);
        this.diken(cx - 32, cy + 20, -Math.PI * 0.62, 20, 5);
        this.diken(cx + 32, cy + 20, -Math.PI * 0.38, 20, 5);
        this.diken(cx - 12, cy - 22, -Math.PI * 0.6, 14, 4);
        this.diken(cx, cy - 25, -Math.PI * 0.5, 17, 4);
        this.diken(cx + 12, cy - 22, -Math.PI * 0.4, 14, 4);
        this.diken(cx - 46, cy + 40, Math.PI, 18, 5);
        this.diken(cx + 46, cy + 40, 0, 18, 5);
        this.diken(cx - 44, cy + 56, Math.PI * 0.9, 14, 4);
        this.diken(cx + 44, cy + 56, Math.PI * 0.1, 14, 4);
    }
    else if (form === 3)
    {
        // sa\u011f kol top
        this.rect(cx + 40, cy + 36, 46, 12, 0x24242a);
        this.rect(cx + 40, cy + 36, 46, 2, TH.steel);
        this.rect(cx + 44, cy + 40, 36, 2, TH.red);
        this.rect(cx + 86, cy + 38, 6, 8, 0x0a0a0c);
        this.circle(cx + 94, cy + 42, 6, TH.green, 0x50);
        this.circle(cx + 94, cy + 42, 3, TH.white, 0xff);

        for (i = 0; i < 3; i++) this.rect(cx + 102 + i * 8, cy + 41, 5, 2, TH.green, 0xc0 - i * 0x40);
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

        this.rect(cx - 1, y - 1, cw + 2, 20, on ? TH.red : TH.border);
        this.grad(cx, y, cw, 18, on ? 0x8a1218 : TH.card2, on ? 0x560a10 : TH.card);
        this.text(opts[i].label, cx + cw / 2, y + 5, on ? 0xffffff : TH.dim, 0.5);
        this.click(prefix + ":" + opts[i].v, cx, y, cw, 18, opts[i].tip);
    }
};

Shell.prototype.toggle = function (id, label, x, y, w, on, tip)
{
    this.rect(x - 1, y - 1, w + 2, 20, on ? TH.green : TH.border);
    this.grad(x, y, w, 18, on ? 0x1e8a44 : TH.card2, on ? 0x126030 : TH.card);
    this.text((on ? "\u2714 " : "\u25cb ") + label, x + w / 2, y + 5, on ? 0xffffff : TH.dim, 0.5);
    this.click(id, x, y, w, 18, tip);
};

var TABLAR = [{ id: "kostum", label: "Kost\u00fcm" }, { id: "set", label: "Ayarlar" }, { id: "guide", label: "Rehber" }];

function getNav(p)
{
    var raw = mappet.get("lt.nav." + lc(p.getName()));
    var nav = null;

    try { nav = JSON.parse(String(raw)); } catch (err) { nav = null; }

    if (!nav || typeof nav !== "object") nav = { tab: "kostum" };

    return nav;
}

function saveNav(p, nav) { mappet.set("lt.nav." + lc(p.getName()), JSON.stringify(nav)); }

function toast(nav, t, c) { nav.toast = { t: t, c: c === undefined ? TH.green : c, ts: simdi() }; }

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
    g.grad(0, 0, W, 36, 0x5a0a10, 0x120507);
    g.grad(0, 36, W / 2, 2, TH.dark, TH.red);
    g.grad(W / 2, 36, W / 2, 2, TH.red, TH.green);

    // maske logosu
    g.circle(22, 18, 13, TH.red, 0xff);
    g.circle(22, 18, 11, 0x060304, 0xff);
    g.rect(15, 15, 5, 3, TH.green);
    g.rect(25, 15, 5, 3, TH.green);

    g.text("SPAWN \u2022 LEETHA", 44, 9, TH.red, 0);
    g.text("Simbiyotik Kost\u00fcm \u2022 Hellspawn", 44, 22, TH.dim, 0);

    var acik = kostumAcik(st);
    var durum = acik ? FORM[ayar.form].ad.toUpperCase() : "UYUYOR";
    var dr = acik ? TH.red : TH.dim;

    g.pill(W - 14, 13, durum, dr, 1);

    var x = 10;

    for (i = 0; i < TABLAR.length; i++)
    {
        var t = TABLAR[i], on = (nav.tab === t.id), w = tw(t.label) + 24;

        g.rect(x, 40, w, 18, on ? TH.card2 : 0x080304);
        g.rect(x, 40, w, 1, on ? TH.red : TH.border);

        if (on) g.rect(x, 57, w, 1, TH.red);

        g.text(t.label, x + w / 2, 45, on ? TH.red : TH.dim, 0.5);
        S.click("tab:" + t.id, x, 40, w, 18);
        x += w + 3;
    }

    g.rect(0, H - 20, W, 20, 0x060203);
    g.rect(0, H - 20, W, 1, TH.border);
    g.text("\u2726 Athena Roleplay  \u2022  v1.0", W - 12, H - 14, TH.faint, 1);

    var tt = nav.toast;

    if (tt && now - tt.ts < 8000) g.text(tt.t, 12, H - 14, tt.c === undefined ? TH.green : tt.c, 0);
    else g.text("ESC ile kapat", 12, H - 14, TH.faint, 0);

    if (nav.tab === "set") ekranAyar(S, ayar);
    else if (nav.tab === "guide") ekranRehber(S);
    else ekranKostum(S, c, p, st, ayar, acik, now);

    p.openUI(S.ui);
}

function ekranKostum(S, c, p, st, ayar, acik, now)
{
    var i;
    var enerji = enerjiOku(st);
    var frac = enerji / AYAR.enerjiMax;

    // ---- sol: Spawn
    S.card(10, 64, 190, 252, TH.red);

    for (i = 0; i < 24; i++) S.rect(16 + ((i * 53 + 9) % 178), 68 + ((i * 29 + 5) % 230), 1, 1, 0xffffff, 0x20 + (i % 4) * 0x10);

    S.text(SS + "lLEETHA \u2022 " + FORM[ayar.form].kisa.toUpperCase(), 105, 70, TH.red, 0.5);
    S.spawn(105, 108, ayar.form, acik, 0);

    S.button("do:kostum", acik ? "Kost\u00fcm\u00fc Da\u011f\u0131t" : "Leetha'y\u0131 \u00c7a\u011f\u0131r", 20, 262, 170, 20, acik ? "ghost" : "primary", "Kost\u00fcm\u00fc ortaya \u00e7\u0131kar / ekle");
    S.text("Kullan\u0131m: " + SS + "c" + (num(st, "lt_st_0", 0) + num(st, "lt_st_1", 0) + num(st, "lt_st_2", 0) + num(st, "lt_st_3", 0)) + SS + "7   Hasar: " + SS + "c" + Math.floor(num(st, "lt_st_hasar", 0)), 105, 290, TH.dim, 0.5);
    S.text(acik ? "Kost\u00fcm a\u00e7\u0131k: -" + AYAR.kostumBakim + "/sn" : "Dolum: +" + AYAR.yenilenme + "/sn", 105, 302, TH.faint, 0.5);

    // ---- sa\u011f \u00fcst: enerji
    S.card(210, 64, 260, 40, TH.green);
    S.text("NEKROPLAZMA", 222, 70, TH.dim, 0);
    S.text(Math.floor(enerji) + " / " + AYAR.enerjiMax, 458, 70, frac > 0.25 ? TH.green : TH.orange, 1);
    S.bar(222, 84, 236, 11, frac, frac > 0.25 ? 0x7dff9e : 0xff9a5c, frac > 0.25 ? 0x0f8a3a : 0xb3321a);

    for (i = 1; i < 10; i++) S.rect(222 + Math.round(i * 23.6), 85, 1, 9, 0x000000, 0x90);

    // ---- form se\u00e7ici 2x2
    for (i = 0; i < FORM.length; i++)
    {
        var f = FORM[i];
        var fx = 210 + (i % 2) * 132, fy = 110 + Math.floor(i / 2) * 46;
        var sec = ayar.form === i;
        var bek = num(st, "lt_cd_" + i, 0) - now;

        S.rect(fx - 1, fy - 1, 130, 44, sec ? f.renk : TH.border);
        S.grad(fx, fy, 128, 42, sec ? mixc(f.renk, 0x000000, 0.62) : TH.card2, sec ? mixc(f.renk, 0x000000, 0.8) : TH.card);
        S.circle(fx + 18, fy + 21, 12, 0x000000, 0xff);
        S.circle(fx + 18, fy + 21, 12, f.renk, 0x25);
        S.text(f.ikon, fx + 18, fy + 16, f.renk, 0.5);
        S.text(SS + "l" + f.kisa, fx + 38, fy + 8, sec ? 0xffffff : TH.text, 0);
        S.text(AYAR.maliyet[i] + " nekro \u2022 " + (AYAR.bekle[i] / 1000) + " sn", fx + 38, fy + 22, TH.faint, 0);

        if (bek > 0) S.bar(fx + 4, fy + 36, 120, 3, 1 - bek / AYAR.bekle[i], TH.orange);
        else if (sec) S.rect(fx + 4, fy + 37, 120, 2, f.renk, 0x80);

        S.click("form:" + i, fx, fy, 128, 42, f.ad + ": " + f.tip);
    }

    // ---- se\u00e7ili g\u00fc\u00e7
    var sf = FORM[ayar.form];
    var sb = num(st, "lt_cd_" + ayar.form, 0) - now;
    var yeter = enerji >= AYAR.maliyet[ayar.form];

    S.card(210, 206, 260, 70, sf.renk);
    S.text(SS + "l" + sf.ad, 224, 212, TH.text, 0);
    S.pill(462, 211, sf.tus, sf.renk, 1);
    S.text(sf.tip, 224, 226, TH.dim, 0);
    S.text("Maliyet " + AYAR.maliyet[ayar.form] + " nekroplazma", 224, 240, yeter ? TH.faint : TH.orange, 0);
    S.button("do:kullan", sb > 0 ? "\u015earj " + Math.ceil(sb / 1000) + " sn" : "\u26a1 KULLAN", 224, 252, 234, 18, "primary", "Bakt\u0131\u011f\u0131n hedefe uygula (men\u00fc a\u00e7\u0131k, kamera sabit)", sb > 0 || !yeter);

    S.text("E\u015fya: sa\u011f t\u0131k = kullan \u2022 sol t\u0131k = sonraki form", 340, 286, TH.faint, 0.5);
    S.text("Men\u00fc a\u00e7\u0131kken bakt\u0131\u011f\u0131n hedefe uygular", 340, 298, TH.faint, 0.5);
}

function ekranAyar(S, ayar)
{
    S.card(10, 64, 460, 252, TH.red);

    S.text(SS + "lG\u00fc\u00e7 seviyesi  " + SS + "7(zincir, diken, silah hasar\u0131)", 24, 74, TH.text);
    S.chips("set:dmg", [1, 2, 3].map(function (v) { return { v: v, label: ["", "Hafif", "Orta", "A\u011f\u0131r"][v] }; }), 24, 88, 432, 4, ayar.dmg);

    S.text(SS + "lZincir menzili", 24, 116, TH.text);
    S.chips("set:rng", [14, 20, 28].map(function (v) { return { v: v, label: v + " blok" }; }), 24, 130, 432, 4, ayar.rng);

    S.text(SS + "lEfekt yo\u011funlu\u011fu", 24, 158, TH.text);
    S.chips("set:fx", [{ v: 1, label: "D\u00fc\u015f\u00fck" }, { v: 2, label: "Orta" }, { v: 3, label: "Y\u00fcksek" }], 24, 172, 432, 4, ayar.fx);

    S.toggle("tg:lethal", "\u00d6ld\u00fcr\u00fcc\u00fc hasar", 24, 204, 210, ayar.lethal, "Kapal\u0131yken hedefler 1 HP'de kal\u0131r");
    S.toggle("tg:notify", "Hedefe ekran mesaj\u0131", 246, 204, 210, ayar.notify, "Z\u0130NC\u0130RLEND\u0130N vb. ba\u015fl\u0131klar");
    S.toggle("tg:gozler", "Ye\u015fil Spawn g\u00f6zleri", 24, 230, 210, ayar.gozler, "Kost\u00fcm a\u00e7\u0131kken g\u00f6zlerin parlar");
    S.toggle("tg:pelerin", "Pelerin g\u00f6r\u00fcns\u00fcn", 246, 230, 210, ayar.pelerin, "Kanat d\u0131\u015f\u0131ndaki formlarda pelerin");
    S.toggle("tg:dus", "Kanat: d\u00fc\u015fme korumas\u0131", 24, 256, 432, ayar.dus, "Kanat \u00e7\u0131rpt\u0131ktan sonra 4 sn Diren\u00e7 IV (d\u00fc\u015fme hasar\u0131 yok)");
}

function ekranRehber(S)
{
    S.card(10, 64, 460, 252, TH.red);

    var satir = [
        [TH.steel, "\u221e ZINCIRLER", "Canl\u0131ya vurursa seni ona \u00e7eker ve sarar; y\u00fczeye vurursa kendini ona f\u0131rlat\u0131r."],
        [TH.red, "\u2735 DIKENLER", "Her yana diken patlamas\u0131: yak\u0131ndakilere hasar ve savrulma."],
        [TH.crimson, "\u2766 PELERIN & KANATLAR", "Devasa yarasa kanatlar\u0131. Kanat \u00e7\u0131rp ile havaya f\u0131rlars\u0131n, r\u00fczgar iter."],
        [TH.green, "\u25ce SILAH", "Kol topa d\u00f6n\u00fc\u015f\u00fcr: 3 mermilik seri at\u0131\u015f, yak\u0131n \u00e7evreye de hasar."]
    ];

    for (var i = 0; i < satir.length; i++)
    {
        S.text(SS + "l" + satir[i][1], 24, 74 + i * 30, satir[i][0], 0);
        S.text(satir[i][2], 24, 87 + i * 30, TH.dim, 0);
    }

    S.rect(24, 200, 432, 1, TH.border);
    S.text(SS + "lE\u015fya / tu\u015f ba\u011flant\u0131lar\u0131", 24, 208, TH.text);
    S.text("kullan \u2192 sa\u011f t\u0131k     sonrakiForm \u2192 sol t\u0131k     kostum \u2192 \u00e7a\u011f\u0131r/da\u011f\u0131t     main \u2192 panel", 24, 222, TH.red, 0);
    S.text("leGiris / leCikis \u2192 oyuncu tetikleyicileri     leAcil \u2192 y\u00f6netici temizli\u011fi", 24, 236, TH.red, 0);
    S.text("Kost\u00fcm a\u00e7\u0131kken saniyede " + AYAR.kostumBakim + " nekroplazma gider; bitince Leetha ekilir.", 24, 254, TH.faint, 0);
    S.text("\u00d6ld\u00fcr\u00fcc\u00fc hasar kapal\u0131yken hedefler 1 HP'de kal\u0131r (g\u00fcvenli mod).", 24, 268, TH.faint, 0);
}

function main(c)
{
    try
    {
        var p = oyuncuAl(c);

        if (p === null) return;

        var st = p.getStates();

        if (kostumAcik(st) || kuyrukOku(p).length > 0) loopBaslat(c, p);

        var nav = getNav(p);

        nav.tab = "kostum";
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
        else if (parts[0] === "set") st.setNumber("lt_s_" + parts[1], Number(parts[2]));
        else if (parts[0] === "tg")
        {
            var key = "lt_s_" + parts[1];

            st.setNumber(key, num(st, key, parts[1] === "lethal" ? 0 : 1) === 1 ? 0 : 1);
        }
        else if (parts[0] === "form")
        {
            if (!kullanabilirMi(p)) toast(nav, "Yetkin yok.", TH.red);
            else formSec(c, p, Number(parts[1]));
        }
        else if (parts[0] === "do")
        {
            if (parts[1] === "kostum")
            {
                if (!kullanabilirMi(p)) toast(nav, "Yetkin yok.", TH.red);
                else if (kostumAcik(st)) kostumDagit(c, p);
                else if (!kostumCagir(c, p)) toast(nav, "Kost\u00fcm \u00e7a\u011fr\u0131lamad\u0131.", TH.orange);
            }
            else if (parts[1] === "kullan")
            {
                if (gucKullan(c, p)) kapat = true;
                else toast(nav, "G\u00fc\u00e7 kullan\u0131lamad\u0131 (eylem \u00e7ubu\u011funa bak).", TH.orange);
            }
        }

        saveNav(p, nav);

        if (kapat) p.closeUI();
        else show(c, p, nav);
    }
    catch (err) { hataGoster(c, "handler", err); }
}