// =====================================================================
//   SONSUZLUK ELD\u0130VEN\u0130 - THANOS \u015eAKLATMASI  (Mappet Script)  v1.0
//
//   Alt\u0131 Sonsuzluk Ta\u015f\u0131 eldivene tak\u0131l\u0131nca "PARMAK \u015eAKLAT": evrenin YARISI toza kar\u0131\u015f\u0131r.
//   (Sunucudaki oyuncular\u0131n yar\u0131s\u0131 rastgele se\u00e7ilir; istenirse moblar\u0131n da yar\u0131s\u0131.)
//
//   S\u0130NEMAT\u0130K AKI\u015e
//     1) \u015eARJ     : alt\u0131 ta\u015f s\u0131rayla yan\u0131p eldivene dolar, g\u00f6ky\u00fcz\u00fc g\u00fcn bat\u0131m\u0131na d\u00f6ner, f\u0131rt\u0131na kopar
//     2) \u015eAK       : beyaz parlama, \u00fcr\u00fcpertici ses, ekran kararmas\u0131
//     3) TOZLA\u015eMA  : se\u00e7ilenler tek tek k\u00fcl olup uçar: "Kendimi iyi hissetmiyorum..."
//     4) SESS\u0130ZL\u0130K : hayatta kalanlara duyuru, gökyüzü eski haline döner
//
//   ZENGİN SİNEMATİK: her taşın kendine özgü efekti var (Zihin: yazılar, Zaman: kadran, Uzay: portal,
//   Gerçeklik: kızıl kıvılcım, Güç: yıldırım, Ruh: yükselen ruhlar); toz olan herkes rastgele bir son söz
//   söyler; yerlerinde kül bulutları kalır. PROVA MODU: sinematik sadece sende oynar, kimse etkilenmez.
//
//   TOZLA\u015eMA MODLARI (GUI'den se\u00e7ilir)
//     * Tozla\u015f (varsay\u0131lan): oyuncu SPECTATOR'a al\u0131n\u0131r (e\u015fyalar\u0131 yerinde kal\u0131r) ve GER\u0130 GET\u0130R\u0130LEB\u0130L\u0130R.
//     * \u00d6ld\u00fcr: ger\u00e7ek \u00f6l\u00fcm (geri d\u00f6n\u00fc\u015f\u00fc yoktur).
//   GER\u0130 GET\u0130RME ("Hulk'\u0131n \u015faklamas\u0131"): tozlar\u0131 toparlar, herkes ilk konumunda geri d\u00f6ner.
//
//   Script ad\u0131 Mappet panelinde "sonsuzluk_eldiveni" olmal\u0131 (sonuna .js yazma).
//
//   BA\u011eLANTILAR (Mappet tetikleyicileri / e\u015fya olaylar\u0131)
//   -------------------------------------------------
//   main            -> GUI (eldiven, ta\u015flar, ayarlar, toz listesi)
//   parmakSaklat    -> GUI'siz tek tu\u015f: alt\u0131 ta\u015f tak\u0131l\u0131yken 6 sn i\u00e7inde ikinci \u00e7a\u011fr\u0131 \u015faklat\u0131r (onay)
//   geriGetir       -> GUI'siz: t\u00fcm toz olanlar\u0131 geri getirir
//   tozGiris        -> oyuncu giri\u015fi tetikleyicisi (toz olan giri\u015f yaparsa tozlu kal\u0131r / geri gelir)
//   tozAcil         -> y\u00f6netici: s\u00fcren \u015faklatmay\u0131 durdurur, g\u00f6ky\u00fcz\u00fcn\u00fc d\u00fczeltir (kimseyi geri getirmez)
//
//   UYARI: bu g\u00fc\u00e7 SUNUCUDAK\u0130 HERKES\u0130 etkiler. "sahipler" listesini doldurmay\u0131 unutma.
// =====================================================================

var AYAR = {
    sahipler: [],            // g\u00fcc\u00fc kullanabilecek oyuncular (k\u00fc\u00e7\u00fck harf). BO\u015e = e\u015fyaya sahip herkes! DOLDUR!
    korumali: [],            // asla tozla\u015fmayacak oyuncular (k\u00fc\u00e7\u00fck harf). \u015eakl\u0131tan ki\u015fi her zaman korunur
    taslarEsya: {},          // (isteğe bağlı) ta\u015f e\u015fyalar\u0131: { zihin: "mod:mind_stone", zaman: "..." }; bo\u015f = e\u015fya gerekmez
    dongu: 2,                // d\u00f6ng\u00fc aral\u0131\u011f\u0131 (tick)
    maxMob: 150,             // tek \u015faklatmada en fazla toplanacak mob
    mobMenzil: 48            // her oyuncunun \u00e7evresinde mob aran\u0131r (blok)
};

var TASLAR = [
    { id: "zihin", ad: "Zihin Ta\u015f\u0131", renk: 0xffd400, c: [1.0, 0.85, 0.1] },
    { id: "zaman", ad: "Zaman Ta\u015f\u0131", renk: 0x33e06b, c: [0.2, 0.9, 0.4] },
    { id: "uzay", ad: "Uzay Ta\u015f\u0131", renk: 0x2f7bff, c: [0.2, 0.5, 1.0] },
    { id: "gercek", ad: "Ger\u00e7eklik Ta\u015f\u0131", renk: 0xff2b3d, c: [1.0, 0.15, 0.2] },
    { id: "guc", ad: "G\u00fc\u00e7 Ta\u015f\u0131", renk: 0xb44dff, c: [0.7, 0.25, 1.0] },
    { id: "ruh", ad: "Ruh Ta\u015f\u0131", renk: 0xff8c1a, c: [1.0, 0.55, 0.1] }
];

var SS = "\u00a7";
var KUL = [0.32, 0.31, 0.3];
var GRI = [0.55, 0.53, 0.5];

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

function ST(c) { return c.getServer().getStates(); }

function num(st, k, d) { return st.has(k) ? Number(st.getNumber(k)) : d; }

function str(st, k) { return st.has(k) ? String(st.getString(k)) : ""; }

function dget(c, key, def)
{
    var st = ST(c);

    if (!st.has(key)) return def;

    try { return JSON.parse(String(st.getString(key))); }
    catch (e) { return def; }
}

function dset(c, key, obj) { ST(c).setString(key, JSON.stringify(obj)); }

function ddel(c, key)
{
    var st = ST(c);

    if (st.has(key)) st.reset(key);
}

function liste(l)
{
    var a = [];

    if (l === null || l === undefined) return a;

    for (var i = 0; i < l.size(); i++) a.push(l.get(i));

    return a;
}

function oyuncular(c) { return liste(c.getServer().getAllPlayers()); }

function hataGoster(c, yer, err)
{
    try
    {
        var satir = (err && err.lineNumber !== undefined) ? " (sat\u0131r " + err.lineNumber + ")" : "";

        c.getSubject().send(SS + "c[Eldiven hatas\u0131 @" + yer + "] " + SS + "f" + String(err && err.message ? err.message : err) + satir);
    }
    catch (e2) { }
}

function mesaj(p, m)
{
    try { p.sendActionBar(SS + "6\u25c6 " + SS + "f" + m); } catch (err) { }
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

function sesHerkese(ps, olay, v, ton)
{
    for (var i = 0; i < ps.length; i++)
    {
        try
        {
            var pos = ps[i].getPosition();

            ps[i].playSound(olay, pos.x, pos.y, pos.z, v, ton);
        }
        catch (err) { }
    }
}

function baslikHerkese(ps, baslik, alt, giris, kal, cik)
{
    for (var i = 0; i < ps.length; i++)
    {
        try
        {
            ps[i].sendTitleDurations(giris, kal, cik);
            ps[i].sendTitle(baslik);
            ps[i].sendSubtitle(alt);
        }
        catch (err) { }
    }
}

function cubukHerkese(ps, m)
{
    for (var i = 0; i < ps.length; i++) { try { ps[i].sendActionBar(m); } catch (err) { } }
}

function yetkili(p)
{
    return AYAR.sahipler.length === 0 || AYAR.sahipler.indexOf(lc(p.getName())) >= 0;
}

function karistir(a)
{
    for (var i = a.length - 1; i > 0; i--)
    {
        var j = Math.floor(Math.random() * (i + 1));
        var t = a[i];

        a[i] = a[j];
        a[j] = t;
    }

    return a;
}

function mmss(sn)
{
    sn = Math.max(0, Math.floor(sn));

    return ("0" + Math.floor(sn / 60)).slice(-2) + ":" + ("0" + (sn % 60)).slice(-2);
}

function fmtTarih(ts)
{
    var d = new Date(Number(ts));

    return ("0" + d.getDate()).slice(-2) + "." + ("0" + (d.getMonth() + 1)).slice(-2) + " " + ("0" + d.getHours()).slice(-2) + ":" + ("0" + d.getMinutes()).slice(-2);
}

// ---------------------------------------------------------------------
//  AYARLAR (sunucu geneli) ve TA\u015eLAR (oyuncuya \u00f6zel)
// ---------------------------------------------------------------------
function ayarOku(st)
{
    return {
        mod: num(st, "ts.s.mod", 0),          // 0 tozla\u015f (spectator), 1 \u00f6ld\u00fcr
        sec: num(st, "ts.s.sec", 0),          // 0 dengeli yar\u0131, 1 her ki\u015fi %50
        cin: num(st, "ts.s.cin", 1),          // 0 k\u0131sa, 1 normal, 2 uzun
        mob: num(st, "ts.s.mob", 1) === 1,
        npc: num(st, "ts.s.npc", 0) === 1,
        sky: num(st, "ts.s.sky", 1) === 1,
        auto: num(st, "ts.s.auto", 0),        // dakika, 0 = kendili\u011finden geri gelmez
        yar: num(st, "ts.s.yar", 0) === 1,    // creative/spectator da se\u00e7ilebilsin
        pro: num(st, "ts.s.pro", 0) === 1     // PROVA: kimse etkilenmez
    };
}

function takili(p, i) { return num(p.getStates(), "ts_t_" + TASLAR[i].id, 0) === 1; }

function takiliSay(p)
{
    var n = 0;

    for (var i = 0; i < TASLAR.length; i++) if (takili(p, i)) n++;

    return n;
}

function esyaVarMi(p, esyaId)
{
    if (!esyaId) return true;

    try
    {
        var inv = p.getInventory();

        for (var i = 0; i < inv.size(); i++)
        {
            var s = inv.getStack(i);

            if (s !== null && s !== undefined && !s.isEmpty() && String(s.getItem().getId()) === esyaId) return true;
        }
    }
    catch (err) { }

    return false;
}

function tasTak(p, i)
{
    var id = TASLAR[i].id;

    if (!esyaVarMi(p, AYAR.taslarEsya[id])) return false;

    p.getStates().setNumber("ts_t_" + id, 1);

    return true;
}

function tasCikar(p, i) { p.getStates().setNumber("ts_t_" + TASLAR[i].id, 0); }

// ---------------------------------------------------------------------
//  ADAYLAR (etkilenebilecekler)
// ---------------------------------------------------------------------
function tozKayitlari(c) { return dget(c, "ts.dust", {}); }

function adaylar(c, p, ayar)
{
    var ps = oyuncular(c);
    var kayit = tozKayitlari(c);
    var out = [];

    for (var i = 0; i < ps.length; i++)
    {
        var o = ps[i];
        var ad = lc(o.getName());

        if (o === p || ad === lc(p.getName())) continue;
        if (AYAR.korumali.indexOf(ad) >= 0) continue;
        if (kayit[ad]) continue;

        if (!ayar.yar)
        {
            try { var gm = o.getGameMode(); if (gm === 1 || gm === 3) continue; } catch (err) { }
        }

        out.push(o);
    }

    return out;
}

// hedef say\u0131s\u0131 (\u00f6nizleme + ger\u00e7ek)
function yariSay(n, sec)
{
    if (sec === 1)
    {
        var k = 0;

        for (var i = 0; i < n; i++) if (Math.random() < 0.5) k++;

        return k;
    }

    return Math.floor(n / 2) + ((n % 2 === 1 && Math.random() < 0.5) ? 1 : 0);
}

// ---------------------------------------------------------------------
//  \u015eAKLATMA BA\u015eLATMA
// ---------------------------------------------------------------------
var CIN = [0.6, 1.0, 1.5];

function suren(c) { return dget(c, "ts.seq", null) !== null; }

function dunyalar(ps)
{
    var m = {};

    for (var i = 0; i < ps.length; i++)
    {
        try
        {
            var w = ps[i].getWorld();

            m[String(w.getDimensionId())] = w;
        }
        catch (err) { }
    }

    return m;
}

function snapBaslat(c, p)
{
    var st = ST(c);
    var ayar = ayarOku(st);

    if (!yetkili(p)) { mesaj(p, "Eldiveni kullanma yetkin yok."); return false; }
    if (suren(c)) { mesaj(p, "Zaten bir \u015faklatma s\u00fcr\u00fcyor."); return false; }

    if (takiliSay(p) < TASLAR.length) { mesaj(p, "Alt\u0131 ta\u015f\u0131n hepsi tak\u0131l\u0131 de\u011fil (" + takiliSay(p) + "/6)."); return false; }

    for (var i = 0; i < TASLAR.length; i++)
    {
        if (!esyaVarMi(p, AYAR.taslarEsya[TASLAR[i].id])) { mesaj(p, TASLAR[i].ad + " e\u015fyas\u0131 envanterinde yok."); return false; }
    }

    var f = CIN[ayar.cin];
    var adayList = adaylar(c, p, ayar);
    var n = yariSay(adayList.length, ayar.sec);

    karistir(adayList);

    var kur = [];
    var dust = 6 * f;

    for (var k = 0; k < n && k < adayList.length; k++)
    {
        var h = adayList[k];
        var pos = h.getPosition();
        var gm = 0;

        try { gm = Number(h.getGameMode()); } catch (e2) { }

        kur.push({ n: String(h.getName()), u: String(h.getUniqueId()), at: rnd(0, dust), st: 0, gm0: gm, x: pos.x, y: pos.y, z: pos.z });
    }

    var w = p.getWorld();
    var dlc = "true";

    try { dlc = String(w.getGameRule("doDaylightCycle")); } catch (e3) { }

    var seq = {
        o: String(p.getName()), t0: simdi(), f: f, mod: ayar.mod, mob: ayar.mob, npc: ayar.npc, sky: ayar.sky, auto: ayar.auto,
        time0: Number(w.getTime()), rain0: w.isRaining() ? 1 : 0, dlc0: dlc,
        kur: kur, mobs: [], kul: [], lit: 0, snapped: 0, mobDone: 0, tf: -1, pro: ayar.pro ? 1 : 0
    };

    dset(c, "ts.seq", seq);

    var ps = ayar.pro ? [p] : oyuncular(c);

    if (ayar.pro) mesaj(p, SS + "bPROVA MODU: sinematik sadece sende oynar, kimse etkilenmez.");

    baslikHerkese(ps, SS + "6" + SS + "lSONSUZLUK ELD\u0130VEN\u0130", SS + "7" + p.getName() + " alt\u0131 ta\u015f\u0131 birle\u015ftiriyor...", 10, 70, 20);
    sesHerkese(ps, "minecraft:entity.wither.spawn", 0.7, 0.5);

    donguBaslat(c);

    return true;
}

// GUI'siz tek tu\u015f: ilk \u00e7a\u011fr\u0131 onay ister, 6 sn i\u00e7inde ikinci \u00e7a\u011fr\u0131 \u015faklat\u0131r
function parmakSaklat(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) return;

        var st = p.getStates();

        if (!yetkili(p)) { mesaj(p, "Eldiveni kullanma yetkin yok."); return; }

        if (simdi() - num(st, "ts_conf", 0) < 6000)
        {
            st.setNumber("ts_conf", 0);
            snapBaslat(c, p);
        }
        else
        {
            st.setNumber("ts_conf", simdi());
            mesaj(p, SS + "c\u2620 EVREN\u0130N YARISI YOK OLACAK. " + SS + "fOnaylamak i\u00e7in 6 sn i\u00e7inde tekrar kullan.");
        }
    }
    catch (err) { hataGoster(c, "parmakSaklat", err); }
}

// ---------------------------------------------------------------------
//  D\u00d6NG\u00dc (sinematik)
// ---------------------------------------------------------------------
function donguBaslat(c)
{
    var st = ST(c);

    if (simdi() - num(st, "ts.hb", 0) < 3000) return;

    st.setNumber("ts.hb", simdi());

    try { c.scheduleScript("tozTick", 1); } catch (err) { }
}

function tozTick(c)
{
    var sonraki = AYAR.dongu;

    try { sonraki = dongu(c); }
    catch (err) { hataGoster(c, "tick", err); sonraki = 6; }

    if (sonraki > 0)
    {
        try { c.scheduleScript("tozTick", sonraki); } catch (e2) { }
    }
}

function dongu(c)
{
    var seq = dget(c, "ts.seq", null);
    var st = ST(c);

    if (seq === null) { st.setNumber("ts.hb", 0); return 0; }

    var now = simdi();
    var el = (now - seq.t0) / 1000;
    var f = seq.f;
    var CH = 8 * f, FL = 1.5 * f, DS = CH + FL, DE = DS + 8.2 * f, END = DE + 8 * f;
    var ps = oyuncular(c);
    var ws = dunyalar(ps);
    var owner = null;
    var i;

    st.setNumber("ts.hb", now);

    for (i = 0; i < ps.length; i++) if (lc(ps[i].getName()) === lc(seq.o)) owner = ps[i];

    // g\u00f6ky\u00fcz\u00fc
    // prova: her \u015fey sadece sahibine g\u00f6sterilir
    if (seq.pro)
    {
        ps = owner !== null ? [owner] : [];
        ws = owner !== null ? dunyalar([owner]) : {};
    }

    if (seq.sky && !seq.pro && el < END) gokyuzu(ws, seq, el, CH);

    if (el < CH) sarj(ps, ws, owner, seq, el, CH);
    else
    {
        if (!seq.snapped) { seq.snapped = 1; sakmaAni(ps, owner); }
        if (el >= DS && !seq.mobDone) { seq.mobDone = 1; if (seq.mob && !seq.pro) mobSec(ps, seq); }

        if (el >= DS) { if (!seq.pro) tozlasma(c, ps, seq, el, DS); }
        else flas(ps, owner, (el - CH) / FL);

        if (el >= DE && !seq.sess)
        {
            seq.sess = 1;

            if (seq.pro) provaOzet(owner, seq);
            else sessizlik(c, ps, seq);
        }

        if (el >= DE && !seq.pro) kulBulutu(ws, seq);
    }

    if (el >= END)
    {
        bitir(c, ps, ws, seq);

        return 0;
    }

    dset(c, "ts.seq", seq);

    return AYAR.dongu;
}

// ---- g\u00f6ky\u00fcz\u00fc: g\u00fcn bat\u0131m\u0131 + f\u0131rt\u0131na
function gokyuzu(ws, seq, el, CH)
{
    var hedef = 12600;
    var k = clamp(el / CH, 0, 1);
    var dim;

    if (seq.tf < 0)
    {
        for (dim in ws)
        {
            if (ws.hasOwnProperty(dim)) { try { seq.tf = Number(ws[dim].getTime()); } catch (err) { seq.tf = 6000; } break; }
        }

        if (seq.tf < 0) seq.tf = 6000;
    }

    var delta = (((hedef - seq.tf) % 24000) + 24000) % 24000;

    for (dim in ws)
    {
        if (!ws.hasOwnProperty(dim)) continue;

        try
        {
            ws[dim].setGameRule("doDaylightCycle", false);
            ws[dim].setRaining(true);
            ws[dim].setTime(Math.floor(seq.tf + delta * k));
        }
        catch (e2) { }
    }
}

// ---- 1) \u015eARJ: ta\u015flar s\u0131rayla yan\u0131p dolar
function sarj(ps, ws, owner, seq, el, CH)
{
    var adim = CH / 7;
    var yanan = Math.min(6, Math.floor(el / adim));
    var i;

    if (yanan > seq.lit)
    {
        var t = TASLAR[seq.lit];

        cubukHerkese(ps, SS + "l\u25c6 " + t.ad.toUpperCase() + " " + SS + "r" + SS + "7[" + (seq.lit + 1) + "/6]");
        sesHerkese(ps, "minecraft:block.note.pling", 0.9, 0.5 + seq.lit * 0.15);
        sesHerkese(ps, "minecraft:entity.lightning.thunder", 0.35, 0.6 + seq.lit * 0.05);
        seq.lit++;
    }

    if (owner === null) return;

    var w = owner.getWorld();
    var pos = owner.getPosition();
    var tt = Number(w.getTotalTime());
    var gucF = clamp(el / CH, 0, 1);

    // d\u00f6nen ta\u015f k\u00fcreleri
    for (i = 0; i < seq.lit; i++)
    {
        var an = tt * (0.12 + gucF * 0.1) + i * Math.PI / 3;
        var r = 1.3 + gucF * 0.5;
        var y = pos.y + 1.0 + (i % 3) * 0.55 + Math.sin(tt * 0.15 + i) * 0.15;

        toz(w, pos.x + Math.cos(an) * r, y, pos.z + Math.sin(an) * r, TASLAR[i].c);
        toz(w, pos.x + Math.cos(an) * r * 0.9, y + 0.05, pos.z + Math.sin(an) * r * 0.9, TASLAR[i].c);

        // yukar\u0131 yükselen s\u00fctun
        if (tt % 3 === 0) toz(w, pos.x + Math.cos(an) * 0.6, pos.y + 0.2 + (tt % 30) * 0.12, pos.z + Math.sin(an) * 0.6, TASLAR[i].c);

        tasEfekti(i, w, pos, tt, gucF);
    }

    // yere yay\u0131lan halka
    var halkaR = 1 + gucF * 7;

    for (i = 0; i < 24; i++)
    {
        var a2 = i * Math.PI / 12 + tt * 0.05;

        toz(w, pos.x + Math.cos(a2) * halkaR, pos.y + 0.1, pos.z + Math.sin(a2) * halkaR, TASLAR[(i + Math.floor(tt / 4)) % 6].c);
    }

    if (tt % 5 === 0) par(w, "enchantmenttable", pos.x, pos.y + 1.5, pos.z, 14, 1.2, 1.0, 1.2, 0.6);
}

// her ta\u015f\u0131n kendine \u00f6zg\u00fc efekti
function tasEfekti(i, w, pos, tt, g)
{
    var x = pos.x, y = pos.y, z = pos.z, a, k;

    if (i === 0)
    {
        // zihin: bas cevresinde donen altin yazilar
        if (tt % 4 === 0) par(w, "enchantmenttable", x, y + 2.0, z, 10, 0.6, 0.3, 0.6, 0.8);
    }
    else if (i === 1)
    {
        // zaman: dikey yesil saat kadrani + donen yelkovan
        a = tt * 0.25;

        for (k = 0; k < 12; k++) toz(w, x + Math.cos(k * Math.PI / 6) * 1.9, y + 1.2 + Math.sin(k * Math.PI / 6) * 1.9, z, TASLAR[1].c);
        for (k = 1; k <= 6; k++) toz(w, x + Math.cos(a) * k * 0.3, y + 1.2 + Math.sin(a) * k * 0.3, z, [0.8, 1.0, 0.8]);
    }
    else if (i === 2)
    {
        // uzay: mavi portal girdabi
        par(w, "portal", x, y + 1.0, z, 8, 1.6, 1.0, 1.6, 1.0);
    }
    else if (i === 3)
    {
        // gerceklik: kirmizi kivilcimlar ve yer alevleri
        for (k = 0; k < 4; k++) toz(w, x + rnd(-2, 2), y + rnd(0, 2.5), z + rnd(-2, 2), [1.0, rnd(0.05, 0.25), 0.15]);

        if (tt % 8 === 0) par(w, "flame", x + rnd(-2, 2), y + 0.2, z + rnd(-2, 2), 4, 0.2, 0.1, 0.2, 0.05);
    }
    else if (i === 4)
    {
        // guc: mor yildirim cubuklari
        if (tt % 10 === 0)
        {
            var bx = x + rnd(-2.5, 2.5), bz = z + rnd(-2.5, 2.5);

            for (k = 0; k < 14; k++) toz(w, bx + rnd(-0.25, 0.25), y + 7 - k * 0.5, bz + rnd(-0.25, 0.25), k % 2 ? [1.0, 1.0, 1.0] : TASLAR[4].c);

            ses(w, "minecraft:entity.lightning.thunder", bx, y, bz, 0.25, 1.8);
        }
    }
    else
    {
        // ruh: yukselen turuncu ruhlar
        for (k = 0; k < 3; k++) par(w, "flame", x + rnd(-1.2, 1.2), y + 0.2, z + rnd(-1.2, 1.2), 1, 0.0, 0.5, 0.0, 0.08);

        if (tt % 6 === 0) par(w, "smoke", x, y + 1, z, 3, 0.8, 0.5, 0.8, 0.02);
    }
}

// toz olanlarin yerinde kalan kul bulutlari
function kulBulutu(ws, seq)
{
    var w0 = null, d;

    for (d in ws) { if (ws.hasOwnProperty(d)) { w0 = ws[d]; break; } }

    if (w0 === null) return;

    var n = Math.min(seq.kul.length, 24);

    for (var i = 0; i < n; i++)
    {
        var k = seq.kul[i];

        par(w0, "smoke", k.x, k.y + 1.4, k.z, 2, 0.5, 0.9, 0.5, 0.01);
        toz(w0, k.x + rnd(-0.7, 0.7), k.y + rnd(0.3, 2.6), k.z + rnd(-0.7, 0.7), KUL);
    }
}

function provaOzet(owner, seq)
{
    if (owner === null) return;

    var adlar = [];

    for (var i = 0; i < seq.kur.length; i++) adlar.push(seq.kur[i].n);

    try
    {
        owner.send(SS + "b[PROVA] " + SS + "7Ger\u00e7ek \u015faklatmada toz olacaklar\u0131n bir \u00f6rne\u011fi: " + SS + "f" + (adlar.length ? adlar.join(", ") : "(kimse yok)"));
        owner.sendTitleDurations(10, 80, 30);
        owner.sendTitle(SS + "b" + SS + "lPROVA B\u0130TT\u0130");
        owner.sendSubtitle(SS + "7Kimse etkilenmedi");
    }
    catch (err) { }
}

var SOZ = ["Kendimi iyi hissetmiyorum...", "Gitmek istemiyorum...", "Bir \u015fey oluyor... \u00e7ok so\u011fuk...", "Bana ne oluyor?!", "Her \u015fey sessizle\u015fiyor...", "Son bir \u015fey s\u00f6yleyeyim..."];

// ---- 2) \u015eAK
function sakmaAni(ps, owner)
{
    baslikHerkese(ps, SS + "f" + SS + "l\u2014 \u015eAK \u2014", SS + "7", 0, 25, 25);
    sesHerkese(ps, "minecraft:entity.generic.explode", 1.0, 0.5);
    sesHerkese(ps, "minecraft:entity.lightning.thunder", 1.0, 0.5);
    sesHerkese(ps, "minecraft:entity.wither.death", 0.8, 0.6);

    for (var i = 0; i < ps.length; i++) efektVer(ps[i], "blindness", 40, 0);

    if (owner !== null)
    {
        var w = owner.getWorld();
        var pos = owner.getPosition();

        par(w, "explode", pos.x, pos.y + 1.2, pos.z, 6, 1.5, 1.0, 1.5, 0.0);
        par(w, "endRod", pos.x, pos.y + 1.2, pos.z, 120, 3, 2, 3, 0.4);

        for (var k = 0; k < 90; k++)
        {
            var an = rnd(0, Math.PI * 2), ph = Math.acos(rnd(-1, 1));

            toz(w, pos.x + Math.sin(ph) * Math.cos(an) * 2.5, pos.y + 1.2 + Math.cos(ph) * 2.5, pos.z + Math.sin(ph) * Math.sin(an) * 2.5, TASLAR[k % 6].c);
        }
    }
}

function flas(ps, owner, k)
{
    if (owner === null) return;

    var w = owner.getWorld();
    var pos = owner.getPosition();
    var r = 2 + k * 14;

    for (var i = 0; i < 40; i++)
    {
        var a = i * Math.PI / 20;

        toz(w, pos.x + Math.cos(a) * r, pos.y + 1.0, pos.z + Math.sin(a) * r, [1, 1, 1]);
    }
}

// ---- mob se\u00e7imi
function mobSec(ps, seq)
{
    var seen = {}, out = [];

    for (var i = 0; i < ps.length; i++)
    {
        var pos = ps[i].getPosition();
        var ents = [];

        try { ents = liste(ps[i].getWorld().getEntities(pos.x, pos.y, pos.z, AYAR.mobMenzil)); } catch (err) { }

        for (var j = 0; j < ents.length; j++)
        {
            var e = ents[j];

            try
            {
                if (e.isPlayer() || !e.isLivingBase()) continue;
                if (!seq.npc && e.isNpc()) continue;
            }
            catch (e2) { continue; }

            var u = String(e.getUniqueId());

            if (seen[u]) continue;

            seen[u] = 1;
            out.push(u);
        }
    }

    karistir(out);

    var n = Math.floor(Math.min(out.length, AYAR.maxMob * 2) / 2);

    for (var k = 0; k < n && seq.mobs.length < AYAR.maxMob; k++) seq.mobs.push({ u: out[k], at: rnd(0, 6 * seq.f), st: 0 });
}

// ---- 3) TOZLA\u015eMA
var DUR = 2.2;

function tozlasma(c, ps, seq, el, DS)
{
    var i;
    var dur = DUR * seq.f;

    for (i = 0; i < seq.kur.length; i++)
    {
        var k = seq.kur[i];

        if (k.st === 2) continue;

        var h = null;

        try { h = c.getServer().getPlayer(k.n); } catch (err) { h = null; }

        if (h === null || h === undefined) { k.st = 2; continue; }

        var bas = DS + k.at;

        if (k.st === 0 && el >= bas)
        {
            k.st = 1;
            efektVer(h, "slowness", 60, 4);

            var soz = SOZ[Math.floor(Math.random() * SOZ.length)];

            try
            {
                h.sendTitleDurations(5, 40, 15);
                h.sendTitle(SS + "7" + SS + "lTOZ OLUYORSUN");
                h.sendSubtitle(SS + "8" + soz);
                h.send(SS + "7" + soz);
            }
            catch (e2) { }

            try { h.playSound("minecraft:entity.wither.ambient", h.getPosition().x, h.getPosition().y, h.getPosition().z, 0.8, 0.6); } catch (e3) { }
        }

        if (k.st === 1)
        {
            var prog = clamp((el - bas) / dur, 0, 1);

            kulGorseli(h, prog);

            if (prog >= 1) { k.st = 2; kurbanBitir(c, h, k, seq); }
        }
    }

    for (i = 0; i < seq.mobs.length; i++)
    {
        var m = seq.mobs[i];

        if (m.st === 2) continue;

        var e = null;

        try { e = c.getServer().getEntity(m.u); } catch (e4) { e = null; }

        if (e === null || e === undefined) { m.st = 2; continue; }

        var mb = DS + m.at;

        if (el >= mb)
        {
            m.st = 1;

            var prm = clamp((el - mb) / (1.4 * seq.f), 0, 1);

            kulGorseli(e, prm * 0.8);

            if (prm >= 1)
            {
                m.st = 2;

                var mp = e.getPosition();

                par(e.getWorld(), "smoke", mp.x, mp.y + 0.6, mp.z, 14, 0.4, 0.5, 0.4, 0.04);

                try { e.remove(); } catch (e5) { }
            }
        }
    }
}

// k\u00fcl olup y\u00fckselen par\u00e7ac\u0131klar
function kulGorseli(h, prog)
{
    var w = h.getWorld();
    var pos = h.getPosition();
    var hh = 1.8;

    try { hh = Number(h.getHeight()); } catch (err) { }

    var n = Math.round(6 + 14 * prog);

    for (var i = 0; i < n; i++)
    {
        var y = pos.y + rnd(0, hh) * (1 - prog * 0.4) + prog * 0.6;

        toz(w, pos.x + rnd(-0.35, 0.35), y, pos.z + rnd(-0.35, 0.35), i % 3 === 0 ? GRI : KUL);
    }

    par(w, "smoke", pos.x, pos.y + hh * 0.6, pos.z, 2, 0.25, 0.4, 0.25, 0.03);

    // y\u00fckselen k\u00fcller
    for (var k = 0; k < 4; k++) toz(w, pos.x + rnd(-0.5, 0.5), pos.y + hh + prog * 1.5 + rnd(0, 0.6), pos.z + rnd(-0.5, 0.5), KUL);
}

function kurbanBitir(c, h, k, seq)
{
    var w = h.getWorld();
    var pos = h.getPosition();

    par(w, "smoke", pos.x, pos.y + 1, pos.z, 40, 0.5, 0.8, 0.5, 0.05);
    par(w, "largesmoke", pos.x, pos.y + 1, pos.z, 10, 0.4, 0.7, 0.4, 0.03);

    for (var i = 0; i < 50; i++) toz(w, pos.x + rnd(-0.6, 0.6), pos.y + rnd(0, 2), pos.z + rnd(-0.6, 0.6), KUL);

    ses(w, "minecraft:entity.enderman.teleport", pos.x, pos.y, pos.z, 0.7, 0.5);

    efektAl(h, "slowness");

    if (seq.kul.length < 40) seq.kul.push({ x: pos.x, y: pos.y, z: pos.z });

    if (seq.mod === 1)
    {
        try { h.damage(1000000); } catch (err) { try { h.setHp(0); } catch (e2) { } }

        return;
    }

    // tozla\u015f: spectator + geri getirme kayd\u0131
    var kayit = tozKayitlari(c);

    kayit[lc(k.n)] = { n: k.n, u: k.u, gm0: k.gm0, x: pos.x, y: pos.y, z: pos.z, ts: simdi(), by: seq.o };
    dset(c, "ts.dust", kayit);

    try { h.setGameMode(3); } catch (e3) { }

    try { h.sendTitleDurations(5, 60, 20); h.sendTitle(SS + "7" + SS + "lTOZ OLDUN"); h.sendSubtitle(SS + "8Evrenin yar\u0131s\u0131ndas\u0131n..."); } catch (e4) { }
}

// ---- 4) SESS\u0130ZL\u0130K
function sessizlik(c, ps, seq)
{
    var ayarK = 0, i;

    for (i = 0; i < seq.kur.length; i++) ayarK++;

    var mobN = 0;

    for (i = 0; i < seq.mobs.length; i++) mobN++;

    var survivors = [];

    for (i = 0; i < ps.length; i++)
    {
        var tozdaMi = false;

        for (var j = 0; j < seq.kur.length; j++) if (seq.kur[j].n === ps[i].getName()) tozdaMi = true;

        if (!tozdaMi) survivors.push(ps[i]);
    }

    baslikHerkese(survivors, SS + "c" + SS + "lEVREN\u0130N YARISI YOK OLDU", SS + "7" + ayarK + " ki\u015fi ve " + mobN + " canl\u0131 toza kar\u0131\u015ft\u0131.", 10, 100, 40);
    sesHerkese(survivors, "minecraft:ambient.cave", 0.8, 0.5);

    for (i = 0; i < survivors.length; i++) { try { survivors[i].send(SS + "6\u2620 " + SS + "7Evrenin yar\u0131s\u0131 toza kar\u0131\u015ft\u0131. " + SS + "e" + ayarK + SS + "7 ki\u015fi ve " + SS + "e" + mobN + SS + "7 canl\u0131."); } catch (err) { } }
}

function bitir(c, ps, ws, seq)
{
    if (seq.pro)
    {
        ddel(c, "ts.seq");
        ST(c).setNumber("ts.hb", 0);

        return;
    }

    // g\u00f6ky\u00fcz\u00fn\u00fc eski haline getir
    for (var dim in ws)
    {
        if (!ws.hasOwnProperty(dim)) continue;

        try
        {
            if (seq.sky)
            {
                ws[dim].setGameRule("doDaylightCycle", seq.dlc0 !== "false");
                ws[dim].setTime(seq.time0);
                ws[dim].setRaining(seq.rain0 === 1);
            }
        }
        catch (err) { }
    }

    var etk = 0;

    for (var i = 0; i < seq.kur.length; i++) etk++;

    var mobSayi = 0;

    for (var j = 0; j < seq.mobs.length; j++) mobSayi++;

    dset(c, "ts.last", { o: seq.o, ts: simdi(), k: etk, m: mobSayi, mod: seq.mod });
    ddel(c, "ts.seq");
    ST(c).setNumber("ts.hb", 0);

    for (var q = 0; q < ps.length; q++) efektAl(ps[q], "blindness");

    if (seq.auto > 0 && seq.mod === 0)
    {
        try { c.scheduleScript("tozOto", seq.auto * 60 * 20); } catch (e2) { }
    }
}

// ---------------------------------------------------------------------
//  GER\u0130 GET\u0130RME
// ---------------------------------------------------------------------
function geriDon(c, h, kayit)
{
    var w = h.getWorld();

    try { h.setGameMode(kayit.gm0); } catch (err) { }

    try { h.setPosition(kayit.x, kayit.y, kayit.z); } catch (e2) { }

    efektVer(h, "resistance", 100, 4);

    var pos = h.getPosition();

    par(w, "endRod", pos.x, pos.y + 1, pos.z, 60, 0.5, 0.9, 0.5, 0.2);

    for (var i = 0; i < 40; i++) toz(w, pos.x + rnd(-0.5, 0.5), pos.y + rnd(0, 2), pos.z + rnd(-0.5, 0.5), TASLAR[i % 6].c);

    ses(w, "minecraft:entity.player.levelup", pos.x, pos.y, pos.z, 0.9, 1.1);

    try { h.sendTitleDurations(5, 60, 20); h.sendTitle(SS + "a" + SS + "lGER\u0130 D\u00d6ND\u00dcN"); h.sendSubtitle(SS + "7Toz tekrar bir araya geldi"); } catch (e3) { }
}

function geriGetirKisi(c, lad)
{
    var kayit = tozKayitlari(c);
    var k = kayit[lad];

    if (!k) return false;

    var h = null;

    try { h = c.getServer().getPlayer(k.n); } catch (err) { h = null; }

    if (h === null || h === undefined)
    {
        // \u00e7evrimd\u0131\u015f\u0131: girince geri d\u00f6ner
        ST(c).setNumber("ts.gb." + lad, 1);

        return true;
    }

    geriDon(c, h, k);
    delete kayit[lad];
    dset(c, "ts.dust", kayit);

    return true;
}

function geriGetirHepsi(c)
{
    var kayit = tozKayitlari(c);
    var n = 0;

    for (var k in kayit)
    {
        if (kayit.hasOwnProperty(k) && geriGetirKisi(c, k)) n++;
    }

    return n;
}

function geriGetir(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) return;

        if (!yetkili(p)) { mesaj(p, "Yetkin yok."); return; }

        var n = geriGetirHepsi(c);

        baslikHerkese(oyuncular(c), SS + "a" + SS + "l\u2600 GER\u0130 D\u00d6N\u00dc\u015e", SS + "7Evren yeniden bir b\u00fct\u00fcn...", 10, 70, 25);
        mesaj(p, n + " ki\u015fi geri getirildi.");
    }
    catch (err) { hataGoster(c, "geriGetir", err); }
}

function tozOto(c)
{
    try
    {
        var n = geriGetirHepsi(c);

        if (n > 0) baslikHerkese(oyuncular(c), SS + "a" + SS + "l\u2600 GER\u0130 D\u00d6N\u00dc\u015e", SS + "7Toz kendili\u011finden toparland\u0131.", 10, 70, 25);
    }
    catch (err) { }
}

function tozGiris(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) return;

        var ad = lc(p.getName());
        var kayit = tozKayitlari(c);
        var st = ST(c);

        if (!kayit[ad]) return;

        if (num(st, "ts.gb." + ad, 0) === 1)
        {
            st.reset("ts.gb." + ad);
            geriDon(c, p, kayit[ad]);
            delete kayit[ad];
            dset(c, "ts.dust", kayit);

            return;
        }

        try { p.setGameMode(3); } catch (e2) { }

        try { p.send(SS + "7Toza kar\u0131\u015fm\u0131\u015f durumdas\u0131n. Geri getirilene kadar bekle."); } catch (e3) { }
    }
    catch (err) { hataGoster(c, "giris", err); }
}

function tozAcil(c)
{
    try
    {
        var seq = dget(c, "ts.seq", null);
        var ps = oyuncular(c);

        if (seq !== null) bitir(c, ps, dunyalar(ps), seq);

        for (var i = 0; i < ps.length; i++) { efektAl(ps[i], "blindness"); efektAl(ps[i], "slowness"); }

        c.getSubject().send(SS + "a[Eldiven] \u015eaklatma durduruldu, g\u00f6ky\u00fcz\u00fc d\u00fczeltildi. (Tozlar geri getirilmedi: geriGetir kullan.)");
    }
    catch (err) { hataGoster(c, "acil", err); }
}

// ---------------------------------------------------------------------
//  ARAY\u00dcZ
// ---------------------------------------------------------------------
var W = 480, H = 336;

var TH = {
    bg: 0x060409, panel: 0x0e0912, card: 0x181022, card2: 0x241833, border: 0x4a3512,
    gold: 0xf2c94c, light: 0xfff0a8, deep: 0x8a6410, red: 0xff3b57, green: 0x69f0ae, violet: 0xb44dff, cyan: 0x7df9ff, orange: 0xff8c1a,
    text: 0xfbf3e0, dim: 0xb9a98a, faint: 0x6e6045
};

var BTN = {
    primary: { top: 0xf9d86b, bot: 0xb8860b, fg: 0x1a1200 },
    danger: { top: 0xff5a73, bot: 0x9c1230, fg: 0xffffff },
    success: { top: 0x69f0ae, bot: 0x2f9a6a, fg: 0x06150e },
    secondary: { top: 0x4a3a66, bot: 0x2f2444, fg: 0xfbf3e0 },
    ghost: { top: 0x241833, bot: 0x181022, fg: 0xcdbf9e },
    disabled: { top: 0x1c1626, bot: 0x14101b, fg: 0x6e6045 }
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

// ta\u015f: tak\u0131l\u0131ysa parlar, de\u011filse bo\u015f yuva
Pen.prototype.tas = function (cx, cy, r, rgb, acik)
{
    if (acik)
    {
        this.circle(cx, cy, r + 5, rgb, 0x28);
        this.circle(cx, cy, r + 2, rgb, 0x50);
        this.circle(cx, cy, r, mixc(rgb, 0x000000, 0.25), 0xff);
        this.circle(cx, cy, Math.max(1, r - 2), rgb, 0xff);
        this.circle(cx - Math.round(r * 0.3), cy - Math.round(r * 0.3), Math.max(1, Math.round(r * 0.28)), 0xffffff, 0xd0);
    }
    else
    {
        this.circle(cx, cy, r + 1, 0x3a2c10, 0xff);
        this.circle(cx, cy, r, 0x0a0710, 0xff);
        this.circle(cx, cy, Math.max(1, r - 3), mixc(rgb, 0x000000, 0.82), 0xff);
    }
};

// ---- eldiven \u00e7izimi (altın plakalar, 4 parmak, ba\u015fparmak, 6 ta\u015f yuvas\u0131)
function eldivenCiz(S, ox, oy, durum)
{
    var i;
    var hepsi = durum[0] && durum[1] && durum[2] && durum[3] && durum[4] && durum[5];
    var altin1 = 0xf6d467, altin2 = 0xb8860b, koyu = 0x5e3f00;

    // hepsi tak\u0131l\u0131ysa alt\u0131n hare
    if (hepsi)
    {
        S.circle(ox + 75, oy + 100, 92, TH.gold, 0x10);
        S.circle(ox + 75, oy + 100, 74, TH.gold, 0x18);
        S.circle(ox + 75, oy + 100, 56, TH.light, 0x1a);

        for (i = 0; i < 16; i++)
        {
            var an = i * Math.PI / 8;

            S.rect(ox + 75 + Math.round(Math.cos(an) * 100), oy + 100 + Math.round(Math.sin(an) * 100), 3, 3, TH.light, 0xc0);
        }
    }

    // bilek manşeti
    S.rect(ox + 41, oy + 134, 68, 34, koyu);
    S.grad(ox + 43, oy + 136, 64, 30, altin1, altin2);
    S.rect(ox + 43, oy + 150, 64, 2, koyu, 0x80);
    S.circle(ox + 52, oy + 143, 3, koyu, 0xff);
    S.circle(ox + 98, oy + 143, 3, koyu, 0xff);
    S.circle(ox + 52, oy + 159, 3, koyu, 0xff);
    S.circle(ox + 98, oy + 159, 3, koyu, 0xff);

    // avu\u00e7 / el s\u0131rt\u0131
    S.rect(ox + 29, oy + 76, 92, 62, koyu);
    S.grad(ox + 31, oy + 78, 88, 58, altin1, altin2);
    S.rect(ox + 31, oy + 78, 88, 4, 0xffffff, 0x50);

    // parmaklar
    var px = [31, 50, 69, 88], ph = [46, 56, 52, 40];

    for (i = 0; i < 4; i++)
    {
        S.rect(ox + px[i] - 1, oy + 78 - ph[i], 20, ph[i] + 4, koyu);
        S.grad(ox + px[i], oy + 79 - ph[i], 18, ph[i] + 2, altin1, altin2);
        S.rect(ox + px[i] + 2, oy + 80 - ph[i], 3, ph[i], 0xffffff, 0x40);

        // boğum \u00e7izgileri + u\u00e7 plaka
        S.rect(ox + px[i], oy + 79 - Math.round(ph[i] * 0.4), 18, 2, koyu, 0xa0);
        S.rect(ox + px[i], oy + 79 - Math.round(ph[i] * 0.75), 18, 2, koyu, 0xa0);
        S.rect(ox + px[i] + 3, oy + 78 - ph[i], 12, 3, 0xffffff, 0x60);
    }

    // ba\u015fparmak (basamakl\u0131 \u00e7apraz)
    var th = [[111, 112, 14, 24], [121, 102, 14, 18], [129, 90, 14, 16], [137, 78, 13, 16], [143, 66, 11, 14]];

    for (i = 0; i < th.length; i++)
    {
        S.rect(ox + th[i][0] - 1, oy + th[i][1] - 1, th[i][2] + 2, th[i][3] + 2, koyu);
        S.grad(ox + th[i][0], oy + th[i][1], th[i][2], th[i][3], altin1, altin2);
    }

    // ba\u011f plakas\u0131 (avu\u00e7 \u00fcst\u00fc \u00e7izgisi)
    S.rect(ox + 31, oy + 98, 88, 3, koyu, 0xa0);
    S.rect(ox + 31, oy + 122, 88, 2, koyu, 0x80);

    // ta\u015f yuvalar\u0131: 4 boğum + ba\u015fparmak + el s\u0131rt\u0131 (b\u00fcy\u00fck = G\u00fc\u00e7 Ta\u015f\u0131)
    var yer = [[40, 88], [59, 88], [78, 88], [97, 88], [75, 112], [133, 108]];
    var sira = [0, 1, 2, 3, 4, 5];   // zihin, zaman, uzay, ger\u00e7ek, g\u00fc\u00e7, ruh -> yuvalar

    for (i = 0; i < 6; i++)
    {
        var r = (i === 4) ? 9 : 6;

        S.tas(ox + yer[sira[i]][0], oy + yer[sira[i]][1], r, TASLAR[i].renk, durum[i]);
    }
}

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

var TABLAR = [{ id: "eld", label: "Eldiven" }, { id: "set", label: "Ayarlar" }, { id: "toz", label: "Toz Listesi" }];

function getNav(p)
{
    var raw = mappet.get("ts.nav." + lc(p.getName()));
    var nav = null;

    try { nav = JSON.parse(String(raw)); } catch (err) { nav = null; }

    if (!nav || typeof nav !== "object") nav = { tab: "eld", conf: 0 };

    return nav;
}

function saveNav(p, nav) { mappet.set("ts.nav." + lc(p.getName()), JSON.stringify(nav)); }

function toast(nav, t, c) { nav.toast = { t: t, c: c === undefined ? TH.green : c, ts: simdi() }; }

function show(c, p, nav)
{
    var st = ST(c);
    var ayar = ayarOku(st);
    var now = simdi();
    var S = new Shell(c, p, nav);
    var g = S.bg;
    var seq = dget(c, "ts.seq", null);
    var i;

    g.rect(0, 0, W, H, TH.bg, 0xfa);
    g.rect(0, 58, W, H - 58, TH.panel);
    g.grad(0, 0, W, 36, 0x3a2306, 0x0d0708);
    g.grad(0, 36, W / 2, 2, TH.deep, TH.gold);
    g.grad(W / 2, 36, W / 2, 2, TH.gold, TH.light);

    for (i = 0; i < 6; i++) g.tas(20 + i * 13, 18, 4, TASLAR[i].renk, true);

    g.text("SONSUZLUK ELD\u0130VEN\u0130", 102, 9, TH.gold, 0);
    g.text("Thanos \u015eaklatmas\u0131 \u2022 Infinity Gauntlet", 102, 22, TH.dim, 0);

    var tak = takiliSay(p);
    var durum = seq !== null ? "\u015eAKLATMA S\u00dcR\u00dcYOR" : (ayar.pro ? "PROVA MODU" : (tak === 6 ? "ELD\u0130VEN HAZIR" : tak + "/6 TA\u015e"));
    var dr = seq !== null ? TH.red : (ayar.pro ? TH.cyan : (tak === 6 ? TH.gold : TH.dim));

    g.pill(W - 14, 13, durum, dr, 1);

    var x = 10;

    for (i = 0; i < TABLAR.length; i++)
    {
        var t = TABLAR[i], on = (nav.tab === t.id), w = tw(t.label) + 24;

        g.rect(x, 40, w, 18, on ? TH.card2 : 0x0a060d);
        g.rect(x, 40, w, 1, on ? TH.gold : TH.border);

        if (on) g.rect(x, 57, w, 1, TH.gold);

        g.text(t.label, x + w / 2, 45, on ? TH.gold : TH.dim, 0.5);
        S.click("tab:" + t.id, x, 40, w, 18);
        x += w + 3;
    }

    g.rect(0, H - 20, W, 20, 0x08050a);
    g.rect(0, H - 20, W, 1, TH.border);
    g.text("\u2726 Athena Roleplay  \u2022  v1.0", W - 12, H - 14, TH.faint, 1);

    var tt = nav.toast;

    if (tt && now - tt.ts < 8000) g.text(tt.t, 12, H - 14, tt.c === undefined ? TH.green : tt.c, 0);
    else g.text("ESC ile kapat", 12, H - 14, TH.faint, 0);

    if (nav.tab === "set") ekranAyar(S, ayar);
    else if (nav.tab === "toz") ekranToz(S, c);
    else ekranEldiven(S, c, p, nav, ayar, seq, now);

    p.openUI(S.ui);
}

function ekranEldiven(S, c, p, nav, ayar, seq, now)
{
    var i;
    var durum = [];

    for (i = 0; i < 6; i++) durum.push(takili(p, i));

    var tak = takiliSay(p);

    // sol: eldiven
    S.card(10, 64, 208, 250, TH.gold);

    for (i = 0; i < 34; i++) S.rect(14 + ((i * 61 + 7) % 200), 68 + ((i * 37 + 11) % 240), 1, 1, 0xffffff, 0x30 + (i % 4) * 0x18);
    S.text(SS + "lSONSUZLUK ELD\u0130VEN\u0130", 114, 70, TH.gold, 0.5);
    eldivenCiz(S, 34, 80, durum);
    S.text("Ta\u015flar: " + SS + "e" + tak + SS + "7 / 6", 114, 262, TH.dim, 0.5);

    for (i = 0; i < 6; i++) S.rect(40 + i * 28, 278, 24, 5, durum[i] ? TASLAR[i].renk : 0x2a2030);

    S.text(tak === 6 ? "T\u00dcM TA\u015eLAR TAKILI" : "Ta\u015flar\u0131 sa\u011fdan tak", 114, 292, tak === 6 ? TH.gold : TH.faint, 0.5);

    // sa\u011f: ta\u015f listesi
    S.card(228, 64, 242, 152, TH.violet);
    S.text(SS + "lTA\u015eLAR", 240, 69, TH.text);
    S.button("st:all", tak === 6 ? "Hepsini \u00c7\u0131kar" : "Hepsini Tak", 372, 66, 90, 14, "ghost", "Tek t\u0131kla hepsini tak / \u00e7\u0131kar");

    for (i = 0; i < 6; i++)
    {
        var y = 86 + i * 21;
        var on = durum[i];

        S.rect(236, y, 226, 19, TH.card);
        S.tas(250, y + 9, 5, TASLAR[i].renk, on);
        S.text(TASLAR[i].ad, 262, y + 6, on ? TH.text : TH.dim, 0);

        if (AYAR.taslarEsya[TASLAR[i].id]) S.text(esyaVarMi(p, AYAR.taslarEsya[TASLAR[i].id]) ? "\u2714 e\u015fya var" : "\u2716 e\u015fya yok", 380, y + 6, esyaVarMi(p, AYAR.taslarEsya[TASLAR[i].id]) ? TH.green : TH.red, 1);

        S.button("st:" + i, on ? "\u00c7\u0131kar" : "Tak", 388, y + 2, 66, 15, on ? "ghost" : "secondary", TASLAR[i].ad + (on ? " \u00e7\u0131kar" : " tak"));
    }

    // bilgi / canl\u0131 durum
    var adayN = adaylar(c, p, ayar).length;
    var hedef = ayar.sec === 1 ? "\u2248 " + Math.round(adayN / 2) : String(Math.floor(adayN / 2)) + (adayN % 2 === 1 ? " (+tek: yaz\u0131-tura)" : "");
    var last = dget(c, "ts.last", null);

    if (seq !== null)
    {
        var el = (now - seq.t0) / 1000, f = seq.f;
        var CH = 8 * f, DS = CH + 1.5 * f, DE = DS + 8.2 * f, END = DE + 8 * f;
        var faz = el < CH ? "\u015eARJ" : (el < DS ? "\u015eAK" : (el < DE ? "TOZLA\u015eMA" : "SESS\u0130ZL\u0130K"));

        S.card(228, 222, 242, 38, TH.red);
        S.text("CANLI: " + SS + "c" + faz + SS + "7  \u2022  kalan " + SS + "f" + mmss(END - el) + SS + "7" + (seq.pro ? "  \u2022  PROVA" : ""), 240, 227, TH.dim, 0);
        S.rect(240, 243, 218, 8, 0x050307);
        S.grad(241, 244, Math.max(1, Math.round(216 * clamp(el / END, 0, 1))), 6, 0xff8a9a, 0xc41e3a);
    }
    else
    {
        S.card(228, 222, 242, 38, ayar.pro ? TH.cyan : TH.red);
        S.text("Etkilenecek: " + SS + "c" + hedef + SS + "7 / " + adayN + " oyuncu   \u2022   Mod: " + SS + "f" + (ayar.pro ? "PROVA" : (ayar.mod === 0 ? "Tozla\u015f" : "\u00d6ld\u00fcr")), 240, 227, TH.dim, 0);
        S.text(last ? "Son: " + trunc(last.o, 10) + " \u2022 " + last.k + " ki\u015fi \u2022 " + fmtTarih(last.ts) : "Daha \u00f6nce \u015faklatma yap\u0131lmad\u0131.", 240, 242, TH.faint, 0);
    }

    // ana d\u00fc\u011fme
    var izin = yetkili(p);

    if (seq !== null)
    {
        S.button("", "\u015eAKLATMA S\u00dcR\u00dcYOR...", 228, 266, 242, 30, "ghost", "", true);
    }
    else if (nav.conf === 1)
    {
        S.rect(228, 266, 242, 32, TH.red, 0x30);
        S.rect(228, 266, 242, 1, TH.red);
        S.text("EVREN\u0130N YARISI YOK OLACAK. Emin misin?", 349, 270, TH.red, 0.5);
        S.button("sn:yes", "EVET, \u015eAKLAT", 232, 281, 150, 15, "danger", "Geri d\u00f6n\u00fc\u015f\u00fc zor: dikkat!");
        S.button("sn:no", "Vazge\u00e7", 388, 281, 78, 15, "ghost");
    }
    else
    {
        S.button("sn:ask", "\u2620 PARMAK \u015eAKLAT", 228, 266, 242, 30, "danger", izin ? "Alt\u0131 ta\u015f tak\u0131l\u0131ysa evrenin yar\u0131s\u0131n\u0131 yok eder" : "", tak < 6 || !izin);
    }

    S.button("gb:all", "\u21ba Geri Getir (t\u00fcm toz olanlar)", 228, 300, 242, 14, "secondary", "Hulk'\u0131n \u015faklamas\u0131: tozlar\u0131 toparlar", false);
}

function ekranAyar(S, ayar)
{
    S.card(10, 64, 460, 250, TH.gold);

    S.text(SS + "lTozla\u015fma modu", 24, 74, TH.text);
    S.chips("set:mod", [{ v: 0, label: "Tozla\u015f (Spectator \u2022 geri getirilebilir)" }, { v: 1, label: "\u00d6ld\u00fcr (ger\u00e7ek \u00f6l\u00fcm)" }], 24, 88, 432, 4, ayar.mod);

    S.text(SS + "lSe\u00e7im y\u00f6ntemi", 24, 116, TH.text);
    S.chips("set:sec", [{ v: 0, label: "Dengeli (tam yar\u0131, tekte yaz\u0131-tura)" }, { v: 1, label: "Her ki\u015fi i\u00e7in %50 \u015fans" }], 24, 130, 432, 4, ayar.sec);

    S.text(SS + "lSinematik uzunlu\u011fu", 24, 158, TH.text);
    S.chips("set:cin", [{ v: 0, label: "K\u0131sa (~15 sn)" }, { v: 1, label: "Normal (~25 sn)" }, { v: 2, label: "Uzun (~38 sn)" }], 24, 172, 432, 4, ayar.cin);

    S.text(SS + "lKendili\u011finden geri gelme", 24, 200, TH.text);
    S.chips("set:auto", [{ v: 0, label: "Kapal\u0131" }, { v: 5, label: "5 dk" }, { v: 15, label: "15 dk" }, { v: 60, label: "60 dk" }], 24, 214, 432, 4, ayar.auto);

    S.toggle("tg:mob", "Moblar\u0131n yar\u0131s\u0131 da yok olsun", 24, 244, 210, ayar.mob, "Oyuncular\u0131n \u00e7evresindeki canl\u0131lar");
    S.toggle("tg:npc", "NPC'ler dahil", 246, 244, 210, ayar.npc, "Mappet NPC'leri de etkilensin");
    S.toggle("tg:sky", "G\u00f6ky\u00fcz\u00fc efekti", 24, 270, 210, ayar.sky, "G\u00fcn bat\u0131m\u0131 + f\u0131rt\u0131na (sonra eski hale d\u00f6ner)");
    S.toggle("tg:yar", "Creative/Spectator da se\u00e7ilsin", 246, 270, 210, ayar.yar, "Normalde y\u00f6neticiler korunur");
    S.toggle("tg:pro", "PROVA: kimse etkilenmez (sadece sinematik)", 24, 294, 432, ayar.pro, "Sinematik sadece sende oynar; sonunda toz olacaklara \u00f6rnek g\u00f6sterir");
}

function ekranToz(S, c)
{
    var kayit = tozKayitlari(c);
    var list = [], k;

    for (k in kayit) if (kayit.hasOwnProperty(k)) list.push(kayit[k]);

    list.sort(function (a, b) { return b.ts - a.ts; });

    S.card(10, 64, 460, 250, TH.violet);
    S.text(SS + "lTOZ OLANLAR (" + list.length + ")", 24, 72, TH.text);
    S.button("gb:all", "\u21ba Hepsini Geri Getir", 330, 68, 130, 16, "success", "T\u00fcm toz olanlar\u0131 geri getir", list.length === 0);

    if (list.length === 0)
    {
        S.text("\u2726", 240, 160, TH.faint, 0.5);
        S.text("Kimse toza kar\u0131\u015fmad\u0131.", 240, 176, TH.faint, 0.5);

        return;
    }

    for (var i = 0; i < Math.min(9, list.length); i++)
    {
        var y = 92 + i * 24;
        var it = list[i];

        S.rect(20, y, 440, 21, TH.card);
        S.rect(20, y, 3, 21, 0x777777);
        S.text(trunc(it.n, 16), 32, y + 7, TH.text, 0);
        S.text(fmtTarih(it.ts) + " \u2022 " + trunc(it.by, 10), 200, y + 7, TH.dim, 0);
        S.button("gb:" + lc(it.n), "Geri Getir", 382, y + 3, 70, 15, "secondary", it.n + " geri getir");
    }

    if (list.length > 9) S.text("+" + (list.length - 9) + " ki\u015fi daha", 240, 308, TH.faint, 0.5);
}

function main(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) return;

        var nav = { tab: "eld", conf: 0 };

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

        var st = ST(c);
        var nav = getNav(p);
        var parts = id.split(":");
        var kapat = false;
        var i;

        if (parts[0] === "tab") { nav.tab = parts[1]; nav.conf = 0; }
        else if (parts[0] === "st")
        {
            if (parts[1] === "all")
            {
                if (takiliSay(p) === 6) for (i = 0; i < 6; i++) tasCikar(p, i);
                else
                {
                    var eksik = "";

                    for (i = 0; i < 6; i++) if (!takili(p, i) && !tasTak(p, i)) eksik = TASLAR[i].ad;

                    if (eksik !== "") toast(nav, eksik + " e\u015fyas\u0131 yok.", TH.red);
                }
            }
            else
            {
                var idx = Number(parts[1]);

                if (takili(p, idx)) tasCikar(p, idx);
                else if (!tasTak(p, idx)) toast(nav, TASLAR[idx].ad + " e\u015fyas\u0131 envanterinde yok.", TH.red);
            }
        }
        else if (parts[0] === "sn")
        {
            if (parts[1] === "ask") nav.conf = 1;
            else if (parts[1] === "no") nav.conf = 0;
            else if (parts[1] === "yes")
            {
                nav.conf = 0;
                saveNav(p, nav);
                p.closeUI();
                snapBaslat(c, p);

                return;
            }
        }
        else if (parts[0] === "gb")
        {
            if (!yetkili(p)) toast(nav, "Yetkin yok.", TH.red);
            else if (parts[1] === "all")
            {
                var n = geriGetirHepsi(c);

                toast(nav, n + " ki\u015fi geri getirildi.");

                if (n > 0) baslikHerkese(oyuncular(c), SS + "a" + SS + "l\u2600 GER\u0130 D\u00d6N\u00dc\u015e", SS + "7Evren yeniden bir b\u00fct\u00fcn...", 10, 70, 25);
            }
            else { geriGetirKisi(c, parts[1]); toast(nav, "Geri getirildi."); }
        }
        else if (parts[0] === "set") { if (yetkili(p)) st.setNumber("ts.s." + parts[1], Number(parts[2])); }
        else if (parts[0] === "tg")
        {
            if (yetkili(p))
            {
                var key = "ts.s." + parts[1];

                st.setNumber(key, num(st, key, parts[1] === "mob" || parts[1] === "sky" ? 1 : 0) === 1 ? 0 : 1);
            }
        }

        saveNav(p, nav);

        if (kapat) p.closeUI();
        else show(c, p, nav);
    }
    catch (err) { hataGoster(c, "handler", err); }
}