// =====================================================================
//   SPAWN - NECROPLASM & HELLFIRE  (Mappet Script)  v1.0
//   Cehennem enerjisiyle patlamalar, cehennem atesi ve olumcul isinlar
//
//   1) NECROPLASM PATLAMASI : yesil-beyaz bir enerji kuresi firlatir; carptigi yerde patlar,
//                              alan hasari + savrulma + yangin. Boyutu 3 kademe (Kucuk/Orta/Buyuk).
//   2) CEHENNEM ATESI       : bakilan noktada HELLFIRE SUTUNLARI firlar; icindekiler yanar,
//                              yavaslar ve saniyede iki kez hasar alir.
//   3) OLUMCUL ISIN         : gozlerinden/elinden kalin necroplasm isini; yonunu sen belirlersin,
//                              yoldaki herkesi deler (kanalize, 1.5 - 3 sn).
//   + HELLSPAWN AURASI      : yesil cehennem alevleri bedenini sarar, gozlerin yanar, hasarlarin %25 artar.
//
//   NEKROPLAZMA (enerji) her gucte harcanir, kendiliginden dolar.
//   LORE MODU (istege bagli): Spawn'in necroplasm'i SINIRLIDIR - rezerv her kullanimda azalir ve geri dolmaz.
//
//   Script adi Mappet panelinde "spawn_necroplasm" olmali (sonuna .js yazma).
//
//   BAGLANTILAR (Mappet esya olaylari / tuslar)
//   --------------------------------------
//   main        -> GUI (gucler, ayarlar, rehber)
//   patlama     -> Necroplasm patlamasi   (oneri: sol tik)
//   ates        -> Cehennem atesi         (oneri: sag tik)
//   isin        -> Olumcul isin           (oneri: shift + sag tik)
//   aura        -> Hellspawn aurasini ac/kapat
//   hsGiris / hsCikis -> oyuncu girisi / cikisi tetikleyicileri
//   hsAcil      -> yonetici: herkesin etkilerini temizler
// =====================================================================

var AYAR = {
    kullanicilar: [],        // dolu ise sadece bu oyuncular (kucuk harf). Bos = esyaya sahip herkes
    korumali: [],            // etkilenmeyecek oyuncular (kucuk harf)
    enerjiMax: 100,
    yenilenme: 3,            // saniyede dolan nekroplazma
    auraBakim: 1.0,          // aura acikken saniyede gider
    dongu: 2,
    maliyet: { patlama: [0, 12, 20, 32], ates: 25, isin: 35 },   // patlama boyutuna gore
    bekle: { patlama: 1500, ates: 6000, isin: 8000 },
    hasarPatlama: [0, 10, 18, 30],
    boyCarpan: [0, 1.0, 1.3, 1.7],
    patlamaYaricap: [0, 3.0, 4.5, 6.0],
    hasarAtes: [0, 3, 5, 8],           // her yarim saniyede
    atesYaricap: 4.5,
    hasarIsin: [0, 3, 5, 8],           // her 4 tickte
    rezervBaslangic: 9999,   // lore modu: baslangic necroplasm rezervi
    yaratici: false
};

var SS = "\u00a7";

var YESIL = [0.22, 1.0, 0.42];
var KOYUYESIL = [0.04, 0.35, 0.14];
var BEYAZ = [1.0, 1.0, 1.0];
var KARA = [0.03, 0.03, 0.04];
var TURUNCU = [1.0, 0.45, 0.05];
var KIRMIZI = [0.9, 0.1, 0.05];
var SARI = [1.0, 0.85, 0.2];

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

// seed'e bagli tekrarlanabilir rastgele
function hr(seed, i, j)
{
    var x = Math.sin(seed * 12.9898 + i * 78.233 + j * 37.719) * 43758.5453;

    return x - Math.floor(x);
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

function binlik(n)
{
    var s = String(Math.max(0, Math.floor(n)));

    return s.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

function hataGoster(c, yer, err)
{
    try
    {
        var satir = (err && err.lineNumber !== undefined) ? " (satir " + err.lineNumber + ")" : "";

        c.getSubject().send(SS + "c[Necroplasm hatasi @" + yer + "] " + SS + "f" + String(err && err.message ? err.message : err) + satir);
    }
    catch (e2) { }
}

function mesaj(p, m)
{
    try { p.sendActionBar(SS + "2\u2726 " + SS + "f" + m); } catch (err) { }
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

function birim(a)
{
    var l = Math.sqrt(a[0] * a[0] + a[1] * a[1] + a[2] * a[2]) || 1;

    return [a[0] / l, a[1] / l, a[2] / l];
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
//  AYARLAR, ENERJI
// ---------------------------------------------------------------------
function ayarOku(st)
{
    return {
        dmg: clamp(num(st, "hs_s_dmg", 2), 1, 3),
        boy: clamp(num(st, "hs_s_boy", 2), 1, 3),
        rng: num(st, "hs_s_rng", 20),
        asure: num(st, "hs_s_asure", 4),
        isure: num(st, "hs_s_isure", 2),
        fx: clamp(num(st, "hs_s_fx", 2), 1, 3),
        lethal: num(st, "hs_s_lethal", 0) === 1,
        notify: num(st, "hs_s_notify", 1) === 1,
        lore: num(st, "hs_s_lore", 0) === 1,
        yak: num(st, "hs_s_yak", 1) === 1,
        gozler: num(st, "hs_s_gozler", 1) === 1
    };
}

function auraAcik(st) { return num(st, "hs_on", 0) === 1; }

function dongudeMi(st) { return simdi() - num(st, "hs_hb", 0) < 3000; }

function enerjiOku(st)
{
    var e = num(st, "hs_e", AYAR.enerjiMax);

    if (!dongudeMi(st)) e = Math.min(AYAR.enerjiMax, e + (simdi() - num(st, "hs_et", simdi())) / 1000 * AYAR.yenilenme);

    return e;
}

function enerjiYaz(st, e)
{
    st.setNumber("hs_e", clamp(e, 0, AYAR.enerjiMax));
    st.setNumber("hs_et", simdi());
}

function rezervOku(st) { return num(st, "hs_res", AYAR.rezervBaslangic); }

function istat(st, k, d) { st.setNumber(k, num(st, k, 0) + d); }

function kuyrukOku(p)
{
    var raw = mappet.get("hs.q." + lc(p.getName()));

    if (raw === null || raw === undefined) return [];

    try { var a = JSON.parse(String(raw)); return (a && a.length !== undefined) ? a : []; }
    catch (err) { return []; }
}

function kuyrukYaz(p, a) { mappet.set("hs.q." + lc(p.getName()), JSON.stringify(a)); }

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

function hasarVer(p, e, miktar, ayar, st)
{
    var d = miktar * (auraAcik(st) ? 1.25 : 1);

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

function yak(e, sn, ayar)
{
    if (!ayar.yak) return;

    try { e.setFire(sn); } catch (err) { }
}

// maliyet \u00f6de: enerji + (lore modunda) rezerv
function ode(p, st, ad, maliyet, ayar)
{
    var e = enerjiOku(st);

    if (e < maliyet) { mesaj(p, "Nekroplazma yetersiz! (" + Math.floor(e) + "/" + maliyet + ")"); return false; }

    if (ayar.lore)
    {
        var r = rezervOku(st);

        if (r < maliyet * 10) { mesaj(p, "NEKROPLAZMA REZERV\u0130 T\u00dcKEND\u0130! (" + binlik(r) + ")"); return false; }

        st.setNumber("hs_res", r - maliyet * 10);
    }

    var bek = num(st, "hs_cd_" + ad, 0) - simdi();

    if (bek > 0) { mesaj(p, "\u015earj oluyor: " + Math.ceil(bek / 1000) + " sn"); return false; }

    enerjiYaz(st, e - maliyet);
    st.setNumber("hs_cd_" + ad, simdi() + AYAR.bekle[ad]);
    istat(st, "hs_st_" + ad, 1);

    return true;
}

function bekKontrol(p, st, ad)
{
    var bek = num(st, "hs_cd_" + ad, 0) - simdi();

    if (bek > 0) { mesaj(p, "\u015earj oluyor: " + Math.ceil(bek / 1000) + " sn"); return false; }

    return true;
}

function kuyrugaEkle(p, rec)
{
    var l = kuyrukOku(p);

    l.push(rec);
    kuyrukYaz(p, l);
}

// ---------------------------------------------------------------------
//  GUC GIRISLERI
// ---------------------------------------------------------------------
function patlama(c)
{
    try
    {
        var p = oyuncuAl(c);

        if (p !== null) patlamaAt(c, p);
    }
    catch (err) { hataGoster(c, "patlama", err); }
}

function ates(c)
{
    try
    {
        var p = oyuncuAl(c);

        if (p !== null) atesAt(c, p);
    }
    catch (err) { hataGoster(c, "ates", err); }
}

function isin(c)
{
    try
    {
        var p = oyuncuAl(c);

        if (p !== null) isinAt(c, p);
    }
    catch (err) { hataGoster(c, "isin", err); }
}

function aura(c)
{
    try
    {
        var p = oyuncuAl(c);

        if (p === null) return;

        if (!kullanabilirMi(p)) { mesaj(p, "Bu g\u00fcc\u00fc kullanma yetkin yok."); return; }

        if (auraAcik(p.getStates())) auraKapat(c, p);
        else auraAc(c, p);
    }
    catch (err) { hataGoster(c, "aura", err); }
}

// ---- 1) NECROPLASM PATLAMASI
function patlamaAt(c, p)
{
    var st = p.getStates();

    if (!kullanabilirMi(p)) { mesaj(p, "Bu g\u00fcc\u00fc kullanma yetkin yok."); return false; }

    var ayar = ayarOku(st);

    if (!bekKontrol(p, st, "patlama")) return false;
    if (!ode(p, st, "patlama", AYAR.maliyet.patlama[ayar.boy], ayar)) return false;

    var look = birim([Number(p.getLook().x), Number(p.getLook().y), Number(p.getLook().z)]);
    var pos = p.getPosition();
    var w = p.getWorld();

    kuyrugaEkle(p, {
        t: "bl", x: pos.x + look[0] * 1.4, y: pos.y + Number(p.getEyeHeight()) - 0.1 + look[1] * 1.4, z: pos.z + look[2] * 1.4,
        dx: look[0], dy: look[1], dz: look[2], kal: ayar.rng, R: AYAR.patlamaYaricap[ayar.boy],
        dmg: AYAR.hasarPatlama[ayar.dmg] * AYAR.boyCarpan[ayar.boy], boy: ayar.boy
    });

    ses(w, "minecraft:entity.wither.shoot", pos.x, pos.y, pos.z, 1.0, 0.6);
    ses(w, "minecraft:entity.blaze.shoot", pos.x, pos.y, pos.z, 0.8, 0.5);
    par(w, "flame", pos.x + look[0], pos.y + 1.4, pos.z + look[2], 10, 0.15, 0.15, 0.15, 0.05);

    loopBaslat(c, p);

    return true;
}

// ---- 2) CEHENNEM ATESI
function atesAt(c, p)
{
    var st = p.getStates();

    if (!kullanabilirMi(p)) { mesaj(p, "Bu g\u00fcc\u00fc kullanma yetkin yok."); return false; }

    var ayar = ayarOku(st);

    if (!bekKontrol(p, st, "ates")) return false;

    var r;

    try { r = p.rayTrace(ayar.rng); } catch (err) { mesaj(p, "Hedef al\u0131namad\u0131."); return false; }

    var x, y, z;

    if (r.isEntity() && r.getEntity() !== null && r.getEntity() !== undefined)
    {
        var ep = r.getEntity().getPosition();

        x = ep.x; y = ep.y; z = ep.z;
    }
    else if (r.isBlock())
    {
        var hp = r.getHitPosition();

        x = hp.x; y = hp.y; z = hp.z;
    }
    else { mesaj(p, "Bir noktaya ya da hedefe bak (menzil " + ayar.rng + ")."); return false; }

    if (!ode(p, st, "ates", AYAR.maliyet.ates, ayar)) return false;

    var w = p.getWorld();

    kuyrugaEkle(p, {
        t: "hf", x: x, y: y, z: z, tt0: Number(w.getTotalTime()), dur: Math.round(ayar.asure * 20), R: AYAR.atesYaricap,
        dmg: AYAR.hasarAtes[ayar.dmg], seed: Math.floor(Math.random() * 9999), son: 0
    });

    ses(w, "minecraft:item.firecharge.use", x, y, z, 1.0, 0.5);
    ses(w, "minecraft:entity.generic.explode", x, y, z, 0.6, 0.6);
    ses(w, "minecraft:entity.blaze.ambient", x, y, z, 1.0, 0.5);
    mesaj(p, "Cehennem ate\u015fi yeryüzünü y\u0131rtt\u0131!");
    loopBaslat(c, p);

    return true;
}

// ---- 3) OLUMCUL ISIN
function isinAt(c, p)
{
    var st = p.getStates();

    if (!kullanabilirMi(p)) { mesaj(p, "Bu g\u00fcc\u00fc kullanma yetkin yok."); return false; }

    var ayar = ayarOku(st);

    if (!bekKontrol(p, st, "isin")) return false;
    if (!ode(p, st, "isin", AYAR.maliyet.isin, ayar)) return false;

    var w = p.getWorld();
    var pos = p.getPosition();

    kuyrugaEkle(p, { t: "ir", tt0: Number(w.getTotalTime()), dur: Math.round(ayar.isure * 20), nxt: 0 });

    ses(w, "minecraft:entity.guardian.attack", pos.x, pos.y, pos.z, 1.0, 0.5);
    ses(w, "minecraft:entity.wither.spawn", pos.x, pos.y, pos.z, 0.5, 1.8);
    mesaj(p, "\u00d6L\u00dcMC\u00dcL I\u015eIN!");
    loopBaslat(c, p);

    return true;
}

// ---- AURA
function auraAc(c, p)
{
    var st = p.getStates();

    if (auraAcik(st)) return true;

    if (enerjiOku(st) < 5) { mesaj(p, "Nekroplazma yetersiz."); return false; }

    st.setNumber("hs_on", 1);
    enerjiYaz(st, enerjiOku(st));

    var w = p.getWorld();
    var pos = p.getPosition();

    ses(w, "minecraft:entity.wither.spawn", pos.x, pos.y, pos.z, 0.6, 1.6);
    ses(w, "minecraft:entity.enderdragon.growl", pos.x, pos.y, pos.z, 0.5, 1.5);

    for (var i = 0; i < 60; i++) toz(w, pos.x + rnd(-0.6, 0.6), pos.y + rnd(0, 2.1), pos.z + rnd(-0.6, 0.6), i % 3 === 0 ? SARI : YESIL);

    par(w, "flame", pos.x, pos.y + 0.2, pos.z, 20, 0.4, 0.2, 0.4, 0.06);
    mesaj(p, "Hellspawn uyand\u0131! Hasarlar\u0131n %25 artt\u0131.");
    loopBaslat(c, p);

    return true;
}

function auraKapat(c, p)
{
    p.getStates().setNumber("hs_on", 0);

    var w = p.getWorld();
    var pos = p.getPosition();

    par(w, "smoke", pos.x, pos.y + 1, pos.z, 18, 0.4, 0.6, 0.4, 0.04);
    ses(w, "minecraft:block.fire.extinguish", pos.x, pos.y, pos.z, 0.7, 0.6);
    mesaj(p, "Hellspawn sakinle\u015fti.");
}

// ---------------------------------------------------------------------
//  DONGU
// ---------------------------------------------------------------------
function loopBaslat(c, p)
{
    var st = p.getStates();

    if (dongudeMi(st)) return;

    st.setNumber("hs_hb", simdi());
    st.setNumber("hs_lt", simdi());

    try { c.scheduleScript("hsTick", 1); } catch (err) { }
}

function hsTick(c)
{
    var sonraki = AYAR.dongu;

    try { sonraki = dongu(c); }
    catch (err) { hataGoster(c, "tick", err); sonraki = 6; }

    if (sonraki > 0)
    {
        try { c.scheduleScript("hsTick", sonraki); } catch (e2) { }
    }
}

function dongu(c)
{
    var p0 = c.getSubject();

    if (p0 === null || p0 === undefined) return 0;

    var p = cevrimici(c, p0.getName());

    if (p === null || p === undefined) return 0;

    var st = p.getStates();
    var acik = auraAcik(st);
    var q = kuyrukOku(p);

    if (!acik && q.length === 0)
    {
        st.setNumber("hs_hb", 0);

        return 0;
    }

    var now = simdi();
    var w = p.getWorld();
    var tt = Number(w.getTotalTime());
    var ayar = ayarOku(st);
    var dt = clamp((now - num(st, "hs_lt", now)) / 1000, 0, 1);
    var yeni = [];
    var kalan = [];
    var i;

    st.setNumber("hs_hb", now);
    st.setNumber("hs_lt", now);

    if (acik) auraGorseli(p, w, tt, ayar);

    for (i = 0; i < q.length; i++)
    {
        var r = q[i], keep = false;

        if (r.t === "bl") keep = blAdim(p, w, r, tt, ayar, st, yeni);
        else if (r.t === "bx") keep = bxAdim(w, r, tt);
        else if (r.t === "hf") keep = hfAdim(p, w, r, tt, ayar, st);
        else if (r.t === "ir") keep = irAdim(p, w, r, tt, ayar, st);

        if (keep) kalan.push(r);
    }

    kuyrukYaz(p, kalan.concat(yeni));

    // enerji
    var gider = acik ? AYAR.auraBakim : 0;
    var e = num(st, "hs_e", AYAR.enerjiMax) + (AYAR.yenilenme - gider) * dt;

    e = clamp(e, 0, AYAR.enerjiMax);
    st.setNumber("hs_e", e);
    st.setNumber("hs_et", now);

    if (acik && e <= 0.5)
    {
        auraKapat(c, p);
        mesaj(p, "Nekroplazma t\u00fckendi, aura s\u00f6nd\u00fc.");
    }

    return AYAR.dongu;
}

// ---------------------------------------------------------------------
//  GORSEL: AURA
// ---------------------------------------------------------------------
function auraGorseli(p, w, tt, ayar)
{
    var pos = p.getPosition();
    var look = p.getLook();
    var yaw = Number(p.getRotations().y) * Math.PI / 180;
    var n = [0, 5, 8, 12][ayar.fx];
    var i;

    // ye\u015fil cehennem alevleri: y\u00fckselen \u00e7izgiler
    for (i = 0; i < n; i++)
    {
        var a = rnd(0, Math.PI * 2), r = rnd(0.2, 0.55);
        var y = pos.y + rnd(0, 1.8);

        toz(w, pos.x + Math.cos(a) * r, y, pos.z + Math.sin(a) * r, i % 3 === 0 ? SARI : (i % 2 ? YESIL : KOYUYESIL));
    }

    if (tt % 3 === 0) par(w, "flame", pos.x + rnd(-0.4, 0.4), pos.y + 0.1, pos.z + rnd(-0.4, 0.4), 1, 0.0, 0.0, 0.0, 0.04);
    if (tt % 6 === 0) par(w, "largesmoke", pos.x, pos.y + 1.9, pos.z, 1, 0.3, 0.1, 0.3, 0.01);

    // yanan ye\u015fil g\u00f6zler
    if (ayar.gozler)
    {
        var eh = Number(p.getEyeHeight());
        var sx = -Math.cos(yaw) * 0.13, sz = -Math.sin(yaw) * 0.13;

        toz(w, pos.x + Number(look.x) * 0.28 + sx, pos.y + eh, pos.z + Number(look.z) * 0.28 + sz, YESIL);
        toz(w, pos.x + Number(look.x) * 0.28 - sx, pos.y + eh, pos.z + Number(look.z) * 0.28 - sz, YESIL);
        toz(w, pos.x + Number(look.x) * 0.3 + sx, pos.y + eh + 0.05, pos.z + Number(look.z) * 0.3 + sz, BEYAZ);
        toz(w, pos.x + Number(look.x) * 0.3 - sx, pos.y + eh + 0.05, pos.z + Number(look.z) * 0.3 - sz, BEYAZ);
    }
}

// ---------------------------------------------------------------------
//  KUYRUK ADIMLARI: PATLAMA KURESI
// ---------------------------------------------------------------------
function blAdim(p, w, rec, tt, ayar, st, yeni)
{
    var adim = 2.0;
    var s;

    for (s = 0; s < 2; s++)
    {
        rec.x += rec.dx * adim / 2;
        rec.y += rec.dy * adim / 2;
        rec.z += rec.dz * adim / 2;
        rec.kal -= adim / 2;

        // k\u00fcre: ye\u015fil \u00e7ekirdek + beyaz kalp + s\u0131zan alevler
        var yog = [0, 8, 12, 18][ayar.fx];
        var br = 0.2 + rec.boy * 0.12;

        for (var i = 0; i < yog; i++)
        {
            var a = rnd(0, Math.PI * 2), ph = Math.acos(rnd(-1, 1));

            toz(w, rec.x + Math.sin(ph) * Math.cos(a) * br, rec.y + Math.cos(ph) * br, rec.z + Math.sin(ph) * Math.sin(a) * br, i % 3 === 0 ? BEYAZ : YESIL);
        }

        toz(w, rec.x, rec.y, rec.z, BEYAZ);

        // iz
        for (var k = 1; k <= 4; k++) toz(w, rec.x - rec.dx * k * 0.5 + rnd(-0.1, 0.1), rec.y - rec.dy * k * 0.5 + rnd(-0.1, 0.1), rec.z - rec.dz * k * 0.5 + rnd(-0.1, 0.1), k % 2 ? KOYUYESIL : KARA);

        par(w, "smoke", rec.x, rec.y, rec.z, 1, 0.08, 0.08, 0.08, 0.0);

        var carp = !acikMi(w, rec.x, rec.y, rec.z);

        if (!carp)
        {
            var ents = liste(w.getEntities(rec.x, rec.y, rec.z, 1.3));

            for (var e = 0; e < ents.length; e++) if (gecerli(p, ents[e])) { carp = true; break; }
        }

        if (carp || rec.kal <= 0)
        {
            patlat(p, w, rec, ayar, st, yeni);

            return false;
        }
    }

    return true;
}

// patlama: alan hasari + savrulma + yang\u0131n; g\u00f6rsel kaydi
function patlat(p, w, rec, ayar, st, yeni)
{
    var R = rec.R;
    var ents = liste(w.getEntities(rec.x, rec.y, rec.z, R));

    for (var i = 0; i < ents.length; i++)
    {
        var h = ents[i];

        if (!gecerli(p, h)) continue;

        var hp = h.getPosition();
        var dx = hp.x - rec.x, dy = (hp.y + 1) - rec.y, dz = hp.z - rec.z;
        var d = Math.sqrt(dx * dx + dy * dy + dz * dz);
        var f = 1 - clamp(d / (R + 0.5), 0, 1) * 0.6;
        var v = hasarVer(p, h, rec.dmg * f, ayar, st);

        istat(st, "hs_st_hasar", v);
        yak(h, 4, ayar);
        efektVer(h, "slowness", 50, 1);

        var L = Math.sqrt(dx * dx + dz * dz) || 1;

        try { h.addMotion(dx / L * 1.1 * f, 0.5, dz / L * 1.1 * f); } catch (e2) { }

        par(w, "crit", hp.x, hp.y + 1, hp.z, 12, 0.4, 0.5, 0.4, 0.5);
    }

    ses(w, "minecraft:entity.generic.explode", rec.x, rec.y, rec.z, 1.0, 0.6);
    ses(w, "minecraft:entity.wither.break_block", rec.x, rec.y, rec.z, 0.8, 0.7);
    par(w, "explode", rec.x, rec.y, rec.z, 3, R * 0.3, R * 0.3, R * 0.3, 0.0);

    yeni.push({ t: "bx", x: rec.x, y: rec.y, z: rec.z, tt0: Number(w.getTotalTime()), R: R });
}

// patlama kabu\u011fu (animasyon)
function bxAdim(w, rec, tt)
{
    var age = tt - rec.tt0;

    if (age > 14) return false;

    var k = ease(age / 6);
    var r = rec.R * k;
    var n = 60 + Math.round(rec.R * 14);
    var solma = age > 8 ? 1 - (age - 8) / 6 : 1;
    var i;

    for (i = 0; i < n; i++)
    {
        if (Math.random() > solma) continue;

        var a = rnd(0, Math.PI * 2), ph = Math.acos(rnd(-1, 1));
        var c = i % 5 === 0 ? BEYAZ : (i % 3 === 0 ? KARA : YESIL);

        toz(w, rec.x + Math.sin(ph) * Math.cos(a) * r, rec.y + Math.cos(ph) * r, rec.z + Math.sin(ph) * Math.sin(a) * r, c);
    }

    // yere halka
    if (age < 10)
    {
        for (i = 0; i < 36; i++)
        {
            var ra = i * Math.PI / 18;

            toz(w, rec.x + Math.cos(ra) * r, rec.y - 0.9, rec.z + Math.sin(ra) * r, i % 2 ? YESIL : KOYUYESIL);
        }
    }

    if (age < 4) par(w, "flame", rec.x, rec.y, rec.z, 14, r * 0.35, r * 0.35, r * 0.35, 0.1);

    return true;
}

// ---------------------------------------------------------------------
//  CEHENNEM ATESI ALANI
// ---------------------------------------------------------------------
function hfAdim(p, w, rec, tt, ayar, st)
{
    var age = tt - rec.tt0;

    if (age > rec.dur) return false;

    var N = [0, 8, 12, 16][ayar.fx];
    var yukselme = ease(age / 12);
    var solma = age > rec.dur - 12 ? clamp((rec.dur - age) / 12, 0, 1) : 1;
    var i, j;

    for (i = 0; i < N; i++)
    {
        var a = hr(rec.seed, i, 1) * Math.PI * 2;
        var rr = Math.sqrt(hr(rec.seed, i, 2)) * rec.R;
        var px = rec.x + Math.cos(a) * rr, pz = rec.z + Math.sin(a) * rr;
        var h = (2.2 + 3.0 * hr(rec.seed, i, 3) + Math.sin(tt * 0.2 + i) * 0.5) * yukselme * solma;

        for (j = 0; j <= h; j += 0.45)
        {
            var f = j / Math.max(h, 0.1);

            toz(w, px + rnd(-0.18, 0.18) * (1 - f * 0.4), rec.y + j, pz + rnd(-0.18, 0.18) * (1 - f * 0.4), f < 0.3 ? SARI : (f < 0.7 ? TURUNCU : KIRMIZI));
        }

        if (tt % 2 === 0) par(w, "flame", px, rec.y + 0.2, pz, 1, 0.1, 0.0, 0.1, 0.08);
        if (tt % 4 === 0) par(w, "smoke", px, rec.y + h, pz, 1, 0.1, 0.1, 0.1, 0.0);
    }

    // zemin halkas\u0131 ve lav sı\u00e7ramalar\u0131
    if (age < 12)
    {
        for (i = 0; i < 36; i++)
        {
            var ra = i * Math.PI / 18;

            toz(w, rec.x + Math.cos(ra) * rec.R * yukselme, rec.y + 0.1, rec.z + Math.sin(ra) * rec.R * yukselme, i % 2 ? TURUNCU : KIRMIZI);
        }
    }

    if (tt % 6 === 0) par(w, "lava", rec.x + rnd(-rec.R, rec.R), rec.y + 0.3, rec.z + rnd(-rec.R, rec.R), 2, 0.2, 0.2, 0.2, 0.0);
    if (tt % 20 === 0) ses(w, "minecraft:block.fire.ambient", rec.x, rec.y, rec.z, 1.0, 0.6);

    // hasar: her yar\u0131m saniye
    if (age >= 6 && age % 10 === 0)
    {
        var ents = liste(w.getEntities(rec.x, rec.y + 1, rec.z, rec.R + 0.5));

        for (var e = 0; e < ents.length; e++)
        {
            var hh = ents[e];

            if (!gecerli(p, hh)) continue;

            var v = hasarVer(p, hh, rec.dmg, ayar, st);

            istat(st, "hs_st_hasar", v);
            yak(hh, 5, ayar);
            efektVer(hh, "slowness", 30, 1);

            var hp = hh.getPosition();

            par(w, "flame", hp.x, hp.y + 1, hp.z, 6, 0.3, 0.5, 0.3, 0.04);
        }
    }

    return true;
}

// ---------------------------------------------------------------------
//  OLUMCUL ISIN (kanalize)
// ---------------------------------------------------------------------
function irAdim(p, w, rec, tt, ayar, st)
{
    var age = tt - rec.tt0;

    if (age > rec.dur)
    {
        efektAl(p, "slowness");

        return false;
    }

    var pos = p.getPosition();
    var look = birim([Number(p.getLook().x), Number(p.getLook().y), Number(p.getLook().z)]);
    var eh = Number(p.getEyeHeight());
    var ox = pos.x + look[0] * 0.5, oy = pos.y + eh - 0.15, oz = pos.z + look[2] * 0.5;
    var L = ayar.rng;
    var r;
    var vur = null;
    var i;

    try { r = p.rayTrace(L); } catch (err) { r = null; }

    var bx = ox + look[0] * L, by = oy + look[1] * L, bz = oz + look[2] * L;

    if (r !== null)
    {
        if (r.isEntity() && r.getEntity() !== null && r.getEntity() !== undefined)
        {
            var ep = r.getEntity().getPosition();

            bx = ep.x; by = ep.y + 1; bz = ep.z;
        }
        else if (r.isBlock())
        {
            var hp = r.getHitPosition();

            bx = hp.x; by = hp.y; bz = hp.z;
        }
    }

    var dx = bx - ox, dy = by - oy, dz = bz - oz;
    var D = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1;
    var u = birim([dx, dy, dz]);

    // \u0131\u015f\u0131n eksenine dik iki taban
    var t1 = birim([-u[2], 0, u[0]]);
    var t2 = birim([u[1] * t1[2] - u[2] * t1[1], u[2] * t1[0] - u[0] * t1[2], u[0] * t1[1] - u[1] * t1[0]]);
    var adim = [0, 0.6, 0.42, 0.3][ayar.fx];
    var n = Math.max(3, Math.round(D / adim));
    var genislik = 0.18 + Math.min(1, age / 6) * 0.1 + Math.sin(tt * 0.5) * 0.03;

    for (i = 0; i <= n; i++)
    {
        var f = i / n;
        var cx = ox + dx * f, cy = oy + dy * f, cz = oz + dz * f;
        var a = f * 40 + tt * 0.9;

        toz(w, cx, cy, cz, BEYAZ);
        toz(w, cx + (t1[0] * Math.cos(a) + t2[0] * Math.sin(a)) * genislik, cy + (t1[1] * Math.cos(a) + t2[1] * Math.sin(a)) * genislik, cz + (t1[2] * Math.cos(a) + t2[2] * Math.sin(a)) * genislik, YESIL);
        toz(w, cx + (t1[0] * Math.cos(a + 3.14) + t2[0] * Math.sin(a + 3.14)) * genislik * 1.6, cy + (t1[1] * Math.cos(a + 3.14) + t2[1] * Math.sin(a + 3.14)) * genislik * 1.6, cz + (t1[2] * Math.cos(a + 3.14) + t2[2] * Math.sin(a + 3.14)) * genislik * 1.6, i % 2 ? KOYUYESIL : KARA);

        if (ayar.fx >= 2 && i % 6 === 0) toz(w, cx + rnd(-0.4, 0.4), cy + rnd(-0.4, 0.4), cz + rnd(-0.4, 0.4), SARI);
    }

    // namlu ve isabet patlamas\u0131
    par(w, "flame", ox, oy, oz, 3, 0.1, 0.1, 0.1, 0.03);
    par(w, "explode", bx, by, bz, 1, 0, 0, 0, 0.0);
    par(w, "flame", bx, by, bz, 8, 0.4, 0.4, 0.4, 0.08);

    if (tt % 6 === 0) ses(w, "minecraft:block.beacon.ambient", ox, oy, oz, 0.8, 1.5);

    // kanalize: kendini yava\u015flat\u0131r
    if (tt % 10 === 0) efektVer(p, "slowness", 30, 3);

    // hasar: her 4 tick (\u0131\u015f\u0131n boyunca delerek)
    if (age % 4 === 0)
    {
        var vurulan = {};
        var pt = Math.max(1, Math.floor(D / 1.0));

        for (var q = 1; q <= pt; q++)
        {
            var fq = q / pt;
            var ents = liste(w.getEntities(ox + dx * fq, oy + dy * fq, oz + dz * fq, 1.2));

            for (var e = 0; e < ents.length; e++)
            {
                var h = ents[e];

                if (!gecerli(p, h)) continue;

                var uid = String(h.getUniqueId());

                if (vurulan[uid]) continue;

                vurulan[uid] = 1;

                var v = hasarVer(p, h, AYAR.hasarIsin[ayar.dmg], ayar, st);

                istat(st, "hs_st_hasar", v);
                yak(h, 3, ayar);

                var hpos = h.getPosition();

                par(w, "crit", hpos.x, hpos.y + 1, hpos.z, 6, 0.3, 0.5, 0.3, 0.4);
                par(w, "flame", hpos.x, hpos.y + 1, hpos.z, 5, 0.3, 0.5, 0.3, 0.05);
            }
        }
    }

    return true;
}

// ---------------------------------------------------------------------
//  OTURUM
// ---------------------------------------------------------------------
function temizOyuncu(c, p)
{
    kuyrukYaz(p, []);
    efektAl(p, "slowness");
    p.getStates().setNumber("hs_on", 0);
    p.getStates().setNumber("hs_hb", 0);
}

function hsCikis(c)
{
    try
    {
        var p = oyuncuAl(c);

        if (p !== null) temizOyuncu(c, p);
    }
    catch (err) { hataGoster(c, "cikis", err); }
}

function hsGiris(c)
{
    try
    {
        var p = oyuncuAl(c);

        if (p === null) return;

        p.getStates().setNumber("hs_hb", 0);
        p.getStates().setNumber("hs_on", 0);
    }
    catch (err) { hataGoster(c, "giris", err); }
}

function hsAcil(c)
{
    try
    {
        var ps = liste(c.getServer().getAllPlayers());

        for (var i = 0; i < ps.length; i++) temizOyuncu(c, ps[i]);

        c.getSubject().send(SS + "a[Necroplasm] T\u00fcm etkiler temizlendi.");
    }
    catch (err) { hataGoster(c, "acil", err); }
}

// ---------------------------------------------------------------------
//  ARAYUZ
// ---------------------------------------------------------------------
var W = 480, H = 332;

var TH = {
    bg: 0x030604, panel: 0x070e09, card: 0x0c1a10, card2: 0x14301c, border: 0x1f5a30,
    green: 0x39ff6e, lime: 0xa8ffc0, dgreen: 0x0f8a3a, orange: 0xff7a1a, red: 0xe0301a, yellow: 0xffd84a, white: 0xffffff, bone: 0xdad6c8,
    text: 0xe6f8ea, dim: 0x8fb89a, faint: 0x4e7058
};

var BTN = {
    primary: { top: 0x39ff6e, bot: 0x0f8a3a, fg: 0x021208 },
    hell: { top: 0xff8a2a, bot: 0xa8260a, fg: 0xffffff },
    secondary: { top: 0x1f4a2c, bot: 0x12301c, fg: 0xe6f8ea },
    ghost: { top: 0x14301c, bot: 0x0c1a10, fg: 0xa8d0b4 },
    disabled: { top: 0x0e1c12, bot: 0x08120b, fg: 0x4e7058 }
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
    this.rect(x, y, w, h, 0x020402);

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

// ye\u015fil alev \u015feridi: taban y'den yukar\u0131 do\u011fru
Pen.prototype.alev = function (x0, x1, base, yukseklik, seed, ust, alt, tersle)
{
    for (var x = x0; x < x1; x += 3)
    {
        var h = yukseklik * (0.45 + 0.55 * Math.abs(Math.sin(x * 0.11 + seed))) * (0.7 + 0.3 * Math.abs(Math.sin(x * 0.29 + seed * 2)));
        var kenar = Math.min(x - x0, x1 - x) / 14;

        h *= clamp(kenar, 0.15, 1);

        this.grad(x, base - Math.round(h), 3, Math.round(h), ust, alt);
        this.rect(x + 1, base - Math.round(h * 0.55), 1, Math.round(h * 0.55), mixc(ust, 0xffffff, 0.45), 0x90);
    }
};

// Necroplasm kafatas\u0131 amblemi: ye\u015fil alevler, kemik kafatas\u0131, yanan g\u00f6zler
Pen.prototype.kafatasi = function (cx, cy, r, frac, aura)
{
    var i;

    // hare
    if (aura)
    {
        this.circle(cx, cy, r + 38, TH.green, 0x0e);
        this.circle(cx, cy, r + 24, TH.green, 0x16);
    }

    // arka alevler (enerjiye g\u00f6re y\u00fckselir)
    var fh = (26 + 52 * frac) * (aura ? 1.25 : 1);

    this.alev(cx - r - 26, cx + r + 26, cy + r * 0.7, fh, 1.3, 0x39ff6e, 0x063a16);
    this.alev(cx - r - 10, cx + r + 10, cy + r * 0.7, fh * 0.72, 3.1, 0xa8ffc0, 0x0f8a3a);

    // kafatas\u0131: kafa
    this.circle(cx, cy - 2, r, 0x9a968a);
    this.circle(cx - 2, cy - 4, r - 2, TH.bone);
    this.circle(cx + 4, cy + 2, r - 8, 0xc8c4b4, 0x60);

    // y\u00fcz yanlar\u0131
    this.rect(cx - r + 4, cy + 8, 8, 16, TH.bone);
    this.rect(cx + r - 12, cy + 8, 8, 16, TH.bone);

    // \u00e7ene
    this.rect(cx - r + 10, cy + r * 0.55, r * 2 - 20, 14, TH.bone);
    this.rect(cx - r + 10, cy + r * 0.55 + 13, r * 2 - 20, 1, 0x6a665a);

    for (i = 0; i < 7; i++) this.rect(cx - r + 14 + i * Math.round((r * 2 - 28) / 7), cy + r * 0.55 + 3, 2, 10, 0x5a5648);

    // g\u00f6z yuvalar\u0131 + ye\u015fil ate\u015f
    this.circle(cx - r * 0.42, cy - 2, Math.round(r * 0.3) + 4, TH.green, 0x30);
    this.circle(cx + r * 0.42, cy - 2, Math.round(r * 0.3) + 4, TH.green, 0x30);
    this.circle(cx - r * 0.42, cy - 2, Math.round(r * 0.3), 0x020402);
    this.circle(cx + r * 0.42, cy - 2, Math.round(r * 0.3), 0x020402);
    this.circle(cx - r * 0.42, cy - 2, Math.round(r * 0.14), TH.green);
    this.circle(cx + r * 0.42, cy - 2, Math.round(r * 0.14), TH.green);
    this.circle(cx - r * 0.42, cy - 2, Math.max(1, Math.round(r * 0.06)), TH.white);
    this.circle(cx + r * 0.42, cy - 2, Math.max(1, Math.round(r * 0.06)), TH.white);

    // burun
    this.rect(cx - 3, cy + 8, 2, 7, 0x2a2820);
    this.rect(cx + 1, cy + 8, 2, 7, 0x2a2820);
    this.rect(cx - 1, cy + 6, 2, 4, 0x2a2820);

    // \u00e7atlak
    this.rect(cx + 6, cy - r + 3, 1, 9, 0x6a665a);
    this.rect(cx + 7, cy - r + 11, 3, 1, 0x6a665a);
    this.rect(cx + 9, cy - r + 12, 1, 6, 0x6a665a);

    // cehennem ate\u015fi taban\u0131 (turuncu)
    this.alev(cx - r - 30, cx + r + 30, cy + r + 34, 24 + 16 * frac, 5.2, 0xff8a2a, 0x7a1608);
};

// ikonlar
Pen.prototype.ikonOrb = function (cx, cy, r, rgb)
{
    this.circle(cx, cy, r + 4, rgb, 0x24);
    this.circle(cx, cy, r, mixc(rgb, 0x000000, 0.3));
    this.circle(cx, cy, r - 2, rgb);
    this.circle(cx - 2, cy - 2, Math.max(1, Math.round(r * 0.3)), TH.white, 0xe0);
};

Pen.prototype.ikonAlev = function (cx, cy, boy)
{
    this.alev(cx - 10, cx + 10, cy + boy / 2, boy, 2.0, 0xffcc40, 0xb8260a);
    this.alev(cx - 5, cx + 5, cy + boy / 2, boy * 0.6, 4.4, 0xfff0a0, 0xff7a1a);
};

Pen.prototype.ikonIsin = function (cx, cy, rgb)
{
    this.rect(cx - 14, cy - 3, 28, 7, rgb, 0x30);
    this.rect(cx - 14, cy - 2, 28, 5, rgb, 0x80);
    this.rect(cx - 14, cy - 1, 28, 3, TH.white);
    this.circle(cx - 14, cy, 5, TH.white, 0xe0);
    this.circle(cx + 15, cy, 4, rgb, 0xc0);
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

        this.rect(cx - 1, y - 1, cw + 2, 20, on ? TH.green : TH.border);
        this.grad(cx, y, cw, 18, on ? 0x1a8a40 : TH.card2, on ? 0x0e5a28 : TH.card);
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

var TABLAR = [{ id: "guc", label: "G\u00fc\u00e7ler" }, { id: "set", label: "Ayarlar" }, { id: "guide", label: "Rehber" }];

var GUCLER = [
    { id: "patlama", ad: "Necroplasm Patlamas\u0131", tus: "Sol t\u0131k", renk: 0x39ff6e, tip: "Ye\u015fil enerji k\u00fcresi: alan hasar\u0131, savrulma, yang\u0131n" },
    { id: "ates", ad: "Cehennem Ate\u015fi", tus: "Sa\u011f t\u0131k", renk: 0xff7a1a, tip: "Hellfire s\u00fctunlar\u0131: yak\u0131r, yava\u015flat\u0131r, s\u00fcrekli hasar" },
    { id: "isin", ad: "\u00d6l\u00fcmc\u00fcl I\u015f\u0131n", tus: "Shift + Sa\u011f t\u0131k", renk: 0xa8ffc0, tip: "Kalan necroplasm \u0131\u015f\u0131n\u0131: yoldaki herkesi deler" }
];

function getNav(p)
{
    var raw = mappet.get("hs.nav." + lc(p.getName()));
    var nav = null;

    try { nav = JSON.parse(String(raw)); } catch (err) { nav = null; }

    if (!nav || typeof nav !== "object") nav = { tab: "guc" };

    return nav;
}

function saveNav(p, nav) { mappet.set("hs.nav." + lc(p.getName()), JSON.stringify(nav)); }

function toast(nav, t, c) { nav.toast = { t: t, c: c === undefined ? TH.green : c, ts: simdi() }; }

function maliyetOf(id, ayar) { return id === "patlama" ? AYAR.maliyet.patlama[ayar.boy] : AYAR.maliyet[id]; }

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
    g.grad(0, 0, W, 36, 0x0e3a1c, 0x040a06);
    g.grad(0, 36, W / 2, 2, TH.dgreen, TH.green);
    g.grad(W / 2, 36, W / 2, 2, TH.green, TH.orange);

    // mini kafatas logosu
    g.circle(22, 18, 12, TH.bone, 0xff);
    g.circle(17, 16, 3, 0x020402, 0xff);
    g.circle(27, 16, 3, 0x020402, 0xff);
    g.circle(17, 16, 1, TH.green, 0xff);
    g.circle(27, 16, 1, TH.green, 0xff);

    g.text("SPAWN \u2022 NECROPLASM", 44, 9, TH.green, 0);
    g.text("Cehennem Enerjisi \u2022 Hellfire", 44, 22, TH.dim, 0);

    var acik = auraAcik(st);
    var kuy = kuyrukOku(p).length;

    g.pill(W - 14, 13, acik ? "HELLSPAWN AKT\u0130F" : (kuy > 0 ? "G\u00dc\u00c7 AKT\u0130F" : "HAZIR"), acik ? TH.green : (kuy > 0 ? TH.orange : TH.dim), 1);

    var x = 10;

    for (i = 0; i < TABLAR.length; i++)
    {
        var t = TABLAR[i], on = (nav.tab === t.id), w = tw(t.label) + 24;

        g.rect(x, 40, w, 18, on ? TH.card2 : 0x040806);
        g.rect(x, 40, w, 1, on ? TH.green : TH.border);

        if (on) g.rect(x, 57, w, 1, TH.green);

        g.text(t.label, x + w / 2, 45, on ? TH.green : TH.dim, 0.5);
        S.click("tab:" + t.id, x, 40, w, 18);
        x += w + 3;
    }

    g.rect(0, H - 20, W, 20, 0x020403);
    g.rect(0, H - 20, W, 1, TH.border);
    g.text("\u2726 Athena Roleplay  \u2022  v1.0", W - 12, H - 14, TH.faint, 1);

    var tt = nav.toast;

    if (tt && now - tt.ts < 8000) g.text(tt.t, 12, H - 14, tt.c === undefined ? TH.green : tt.c, 0);
    else g.text("ESC ile kapat", 12, H - 14, TH.faint, 0);

    if (nav.tab === "set") ekranAyar(S, st, ayar);
    else if (nav.tab === "guide") ekranRehber(S);
    else ekranGuc(S, c, p, st, ayar, acik, now);

    p.openUI(S.ui);
}

function ekranGuc(S, c, p, st, ayar, acik, now)
{
    var i;
    var enerji = enerjiOku(st);
    var frac = enerji / AYAR.enerjiMax;

    // ---- sol: kafatas\u0131 amblemi
    S.card(10, 64, 190, 252, TH.green);

    for (i = 0; i < 24; i++) S.rect(16 + ((i * 53 + 9) % 178), 68 + ((i * 29 + 5) % 230), 1, 1, 0xffffff, 0x20 + (i % 4) * 0x10);

    S.text(SS + "lHELLSPAWN", 105, 70, TH.green, 0.5);
    S.kafatasi(105, 134, 34, frac, acik);

    S.button("do:aura", acik ? "Aura'y\u0131 S\u00f6nd\u00fcr" : "Hellspawn Aurasi", 20, 218, 170, 20, acik ? "ghost" : "primary", "Ye\u015fil cehennem aurası: hasar +%25, saniyede " + AYAR.auraBakim + " enerji");

    if (ayar.lore)
    {
        S.text("KALAN NEKROPLAZMA", 105, 246, TH.dim, 0.5);
        S.text(SS + "l" + binlik(rezervOku(st)), 105, 258, TH.green, 0.5);
        S.bar(24, 270, 162, 5, rezervOku(st) / AYAR.rezervBaslangic, 0x7dff9e, 0x0f8a3a);
    }
    else
    {
        S.text("Kullan\u0131m: " + SS + "a" + (num(st, "hs_st_patlama", 0) + num(st, "hs_st_ates", 0) + num(st, "hs_st_isin", 0)), 105, 250, TH.dim, 0.5);
        S.text("Toplam hasar: " + SS + "c" + Math.floor(num(st, "hs_st_hasar", 0)), 105, 263, TH.dim, 0.5);
    }

    S.text(acik ? "Aura: -" + AYAR.auraBakim + "/sn" : "Dolum: +" + AYAR.yenilenme + "/sn", 105, 284, TH.faint, 0.5);
    S.text(ayar.lore ? "Lore modu: rezerv geri dolmaz" : "Ayarlardan lore modu a\u00e7\u0131labilir", 105, 298, TH.faint, 0.5);

    // ---- sa\u011f \u00fcst: enerji
    S.card(210, 64, 260, 40, TH.green);
    S.text("NEKROPLAZMA", 222, 70, TH.dim, 0);
    S.text(Math.floor(enerji) + " / " + AYAR.enerjiMax, 458, 70, frac > 0.25 ? TH.green : TH.orange, 1);
    S.bar(222, 84, 236, 11, frac, frac > 0.25 ? 0x7dff9e : 0xff9a5c, frac > 0.25 ? 0x0f8a3a : 0xb3321a);

    for (i = 1; i < 10; i++) S.rect(222 + Math.round(i * 23.6), 85, 1, 9, 0x000000, 0x90);

    // ---- g\u00fc\u00e7 kartlar\u0131
    for (i = 0; i < GUCLER.length; i++)
    {
        var g = GUCLER[i];
        var y = 110 + i * 68;
        var bek = num(st, "hs_cd_" + g.id, 0) - now;
        var mal = maliyetOf(g.id, ayar);
        var hazir = bek <= 0;
        var yeter = enerji >= mal;

        S.card(210, y, 260, 64, g.renk);
        S.circle(238, y + 28, 18, 0x000000, 0xff);

        if (g.id === "patlama") S.ikonOrb(238, y + 28, 9 + ayar.boy * 2, g.renk);
        else if (g.id === "ates") S.ikonAlev(238, y + 28, 30);
        else S.ikonIsin(238, y + 28, g.renk);

        S.text(SS + "l" + g.ad, 266, y + 7, TH.text, 0);
        S.pill(462, y + 6, g.tus, g.renk, 1);
        S.text(g.tip, 266, y + 21, TH.dim, 0);
        S.text(mal + " nekro  \u2022  " + (AYAR.bekle[g.id] / 1000) + " sn", 266, y + 34, yeter ? TH.faint : TH.orange, 0);

        if (!hazir) S.bar(266, y + 55, 140, 4, 1 - bek / AYAR.bekle[g.id], TH.orange);
        else S.rect(266, y + 56, 140, 2, g.renk, 0x40);

        S.button("do:" + g.id, "Kullan", 412, y + 36, 52, 22, g.id === "ates" ? "hell" : "primary", "Bakt\u0131\u011f\u0131n hedefe uygula", !hazir || !yeter);
    }

    // patlama boyutu h\u0131zl\u0131 se\u00e7ici
    S.chips("set:boy", [1, 2, 3].map(function (v) { return { v: v, label: ["", "K\u00fc\u00e7\u00fck", "Orta", "B\u00fcy\u00fck"][v] }; }), 340, 126, 120, 3, ayar.boy);

    S.text("Men\u00fc a\u00e7\u0131kken bakt\u0131\u011f\u0131n hedefe uygular", 340, 316 - 12, TH.faint, 0.5);
}

function ekranAyar(S, st, ayar)
{
    S.card(10, 64, 460, 252, TH.green);

    S.text(SS + "lG\u00fc\u00e7 seviyesi  " + SS + "7(hasar)", 24, 72, TH.text);
    S.chips("set:dmg", [1, 2, 3].map(function (v) { return { v: v, label: ["", "Hafif", "Orta", "A\u011f\u0131r"][v] + " (" + AYAR.hasarPatlama[v] + ")" }; }), 24, 86, 432, 4, ayar.dmg);

    S.text(SS + "lPatlama boyutu", 24, 112, TH.text);
    S.chips("set:boy", [1, 2, 3].map(function (v) { return { v: v, label: ["", "K\u00fc\u00e7\u00fck", "Orta", "B\u00fcy\u00fck"][v] + " (" + AYAR.patlamaYaricap[v] + " blok)" }; }), 24, 126, 432, 4, ayar.boy);

    S.text(SS + "lMenzil", 24, 152, TH.text);
    S.chips("set:rng", [14, 20, 28].map(function (v) { return { v: v, label: v + " blok" }; }), 24, 166, 210, 4, ayar.rng);

    S.text(SS + "lEfekt yo\u011funlu\u011fu", 246, 152, TH.text);
    S.chips("set:fx", [{ v: 1, label: "D\u00fc\u015f\u00fck" }, { v: 2, label: "Orta" }, { v: 3, label: "Y\u00fcksek" }], 246, 166, 210, 4, ayar.fx);

    S.text(SS + "lHellfire s\u00fcresi", 24, 192, TH.text);
    S.chips("set:asure", [3, 4, 6].map(function (v) { return { v: v, label: v + " sn" }; }), 24, 206, 210, 4, ayar.asure);

    S.text(SS + "l\u00d6l\u00fcmc\u00fcl \u0131\u015f\u0131n s\u00fcresi", 246, 192, TH.text);
    S.chips("set:isure", [1.5, 2, 3].map(function (v) { return { v: v, label: v + " sn" }; }), 246, 206, 210, 4, ayar.isure);

    S.toggle("tg:lethal", "\u00d6ld\u00fcr\u00fcc\u00fc hasar", 24, 236, 140, ayar.lethal, "Kapal\u0131yken hedefler 1 HP'de kal\u0131r");
    S.toggle("tg:yak", "Hedefi yak", 170, 236, 140, ayar.yak, "Vurulanlar tutu\u015fur");
    S.toggle("tg:notify", "Ekran mesaj\u0131", 316, 236, 140, ayar.notify, "Hedefe ba\u015fl\u0131k g\u00f6ster");
    S.toggle("tg:gozler", "Ye\u015fil g\u00f6zler", 24, 262, 140, ayar.gozler, "Aura a\u00e7\u0131kken g\u00f6zlerin parlar");
    S.toggle("tg:lore", "Lore: s\u0131n\u0131rl\u0131 necroplasm", 170, 262, 286, ayar.lore, "Rezerv her kullan\u0131mda azal\u0131r ve geri dolmaz");
    S.button("do:rezerv", "Rezervi yenile (" + binlik(AYAR.rezervBaslangic) + ")", 24, 288, 432, 18, "secondary", "Lore rezervini ba\u015flang\u0131ca d\u00f6nd\u00fcr");
}

function ekranRehber(S)
{
    S.card(10, 64, 460, 252, TH.green);

    var satir = [
        [TH.green, "NECROPLASM PATLAMASI", "Ye\u015fil-beyaz enerji k\u00fcresi f\u0131rlat\u0131r; \u00e7arpt\u0131\u011f\u0131 yerde patlar, alana hasar + savrulma + yang\u0131n."],
        [TH.orange, "CEHENNEM ATE\u015e\u0130", "Bakt\u0131\u011f\u0131n noktada hellfire s\u00fctunlar\u0131 f\u0131\u015fk\u0131r\u0131r; i\u00e7indekiler yan\u0131p yava\u015flar, saniyede iki kez hasar al\u0131r."],
        [TH.lime, "\u00d6L\u00dcMC\u00dcL I\u015eIN", "Kanalize necroplasm \u0131\u015f\u0131n\u0131 (1.5-3 sn): yönünü sen belirlersin, yoldaki herkesi deler. Sen yava\u015flars\u0131n."],
        [TH.yellow, "HELLSPAWN AURASI", "Ye\u015fil alevler + parlayan g\u00f6zler; t\u00fcm hasarlar\u0131n %25 artar."]
    ];

    for (var i = 0; i < satir.length; i++)
    {
        S.text(SS + "l" + satir[i][1], 24, 74 + i * 30, satir[i][0], 0);
        S.text(satir[i][2], 24, 87 + i * 30, TH.dim, 0);
    }

    S.rect(24, 200, 432, 1, TH.border);
    S.text(SS + "lE\u015fya / tu\u015f ba\u011flant\u0131lar\u0131", 24, 208, TH.text);
    S.text("patlama \u2192 sol t\u0131k    ates \u2192 sa\u011f t\u0131k    isin \u2192 shift + sa\u011f t\u0131k    aura \u2192 a\u00e7/kapat    main \u2192 panel", 24, 222, TH.green, 0);
    S.text("hsGiris / hsCikis \u2192 oyuncu tetikleyicileri     hsAcil \u2192 y\u00f6netici temizli\u011fi", 24, 236, TH.green, 0);
    S.text("Lore modu: Spawn'in necroplasm'i s\u0131n\u0131rl\u0131d\u0131r; rezerv kullan\u0131ld\u0131k\u00e7a azal\u0131r (maliyet x10).", 24, 254, TH.faint, 0);
    S.text("\u00d6ld\u00fcr\u00fcc\u00fc hasar kapal\u0131yken hedefler 1 HP'de kal\u0131r (g\u00fcvenli mod).", 24, 268, TH.faint, 0);
}

function main(c)
{
    try
    {
        var p = oyuncuAl(c);

        if (p === null) return;

        var st = p.getStates();

        if (auraAcik(st) || kuyrukOku(p).length > 0) loopBaslat(c, p);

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
        var parts = id.split(":");
        var kapat = false;

        if (parts[0] === "tab") nav.tab = parts[1];
        else if (parts[0] === "set") st.setNumber("hs_s_" + parts[1], Number(parts[2]));
        else if (parts[0] === "tg")
        {
            var key = "hs_s_" + parts[1];
            var def = (parts[1] === "lethal" || parts[1] === "lore") ? 0 : 1;

            st.setNumber(key, num(st, key, def) === 1 ? 0 : 1);
        }
        else if (parts[0] === "do")
        {
            if (parts[1] === "aura")
            {
                if (!kullanabilirMi(p)) toast(nav, "Yetkin yok.", TH.red);
                else if (auraAcik(st)) auraKapat(c, p);
                else if (!auraAc(c, p)) toast(nav, "Aura a\u00e7\u0131lamad\u0131.", TH.orange);
            }
            else if (parts[1] === "rezerv")
            {
                st.setNumber("hs_res", AYAR.rezervBaslangic);
                toast(nav, "Rezerv yenilendi.");
            }
            else
            {
                var ok = false;

                if (parts[1] === "patlama") ok = patlamaAt(c, p);
                else if (parts[1] === "ates") ok = atesAt(c, p);
                else if (parts[1] === "isin") ok = isinAt(c, p);

                if (ok) kapat = true;
                else toast(nav, "G\u00fc\u00e7 kullan\u0131lamad\u0131 (eylem \u00e7ubu\u011funa bak).", TH.orange);
            }
        }

        saveNav(p, nav);

        if (kapat) p.closeUI();
        else show(c, p, nav);
    }
    catch (err) { hataGoster(c, "handler", err); }
}