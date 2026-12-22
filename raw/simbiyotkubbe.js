// =====================================================================
//   S\u0130MB\u0130YOT KUBBE (Symbiote Dome)  -  Efsane G\u00fcc\u00fc  (Mappet Script)  v1.0
//
//   Evrenin atmosferini simbiyot kubbesiyle kaplar: g\u00fcne\u015f simbiyota g\u00f6m\u00fcl\u00fcr,
//   g\u00f6ky\u00fcz\u00fc kararÄ±r, f\u0131rt\u0131na kopar, evren mutlak karanl\u0131\u011fa ve so\u011fu\u011fa mahk\u00fbm olur.
//   Sunucudaki herkes (muaflar hari\u00e7) donma hasar\u0131 al\u0131r. A\u00e7ma/kapama tek tu\u015fla.
//
//   Script ad\u0131 Mappet panelinde "simbiyot_kubbe" olmal\u0131 (sonuna .js yazma).
//
//   BA\u011eLANTILAR (Mappet tetikleyicileri)
//   ------------------------------------
//   main          -> GUI'yi a\u00e7ar (e\u015fyaya sa\u011f t\u0131k / tu\u015f)
//   kubbeToggle   -> GUI'siz tek tu\u015f: kapal\u0131ysa A\u00c7AR, a\u00e7\u0131ksa KAPATIR  (\u00d6NER\u0130LEN: tu\u015fa ba\u011fla)
//   kubbeGiris    -> Oyuncu giri\u015fi tetikleyicisi (sonradan girenler de etkilenir,
//                    sunucu yeniden ba\u015flasa bile d\u00f6ng\u00fc canlan\u0131r)
//   kubbeAcil     -> Y\u00f6netici acil durum: her \u015feyi an\u0131nda eski haline getirir
//
//   NASIL \u00c7ALI\u015eIR
//   -----------
//   1) KARARMA (10 sn): simbiyot sal\u0131nt\u0131lar\u0131 ufuktan g\u00fcne\u015fe uzan\u0131r ve g\u00fcne\u015fi kaplar,
//      sonra g\u00f6ky\u00fcz\u00fc h\u0131zla geceye d\u00f6ner, f\u0131rt\u0131na ba\u015flar.
//   2) AKT\u0130F: zaman gece yar\u0131s\u0131nda donar, her oyuncunun \u00fcst\u00fcnde ak\u0131\u015fkan bir simbiyot
//      zar\u0131 (mor damarlar, damlayan salk\u0131mlar) g\u00f6r\u00fcn\u00fcr, kar tanecikleri ve nefes buhar\u0131 \u00e7\u0131kar,
//      yava\u015flama + donma hasar\u0131 uygulan\u0131r.
//   3) \u00c7\u00d6Z\u00dcLME (6 sn): kapat\u0131nca g\u00fcne\u015f yeniden do\u011far, zaman ve hava ESK\u0130 HAL\u0130NE d\u00f6ner.
//
//   G\u00dcVENL\u0130K: a\u00e7\u0131lmadan \u00f6nceki zaman / yaln\u0131z g\u00fcn d\u00f6ng\u00fcs\u00fc kural\u0131 / yaz yar\u0131\u015f\u0131 kaydedilir
//   ve kapan\u0131\u015fta geri verilir. A\u00e7\u0131lan her \u015fey kubbeAcil ile s\u0131f\u0131rlanabilir.
// =====================================================================

var AYAR = {
    sahipler: [],            // gücü kullanabilecek oyuncular (küçük harf). Boş = eşyası olan herkes
    muaf: [],                // hasar ALMAYACAK oyuncular (küçük harf). Gücü açan kişi her zaman muaftır
    yaraticiMuaf: true,      // creative / spectator oyuncular hasar almasın
    kararmaSn: 10,           // kararma sahnesi süresi (saniye)
    cozulmeSn: 6,            // kapanış sahnesi süresi (saniye)
    karanlikZaman: [0, 14500, 18000, 18000],   // seviye 1,2,3 için dünya saati
    hasarPlani: [[0, 0], [1, 3], [2, 2], [3, 2], [6, 2]],  // soğuk seviyesi: [hasar HP, aralık sn]
    hasarArtisi: true,       // hasar zamanla %20/dk artar (en fazla x3)
    sesAralikSn: 7           // ortam sesi aralığı (saniye)
};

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

function ST(c) { return c.getServer().getStates(); }

function num(st, k, d) { return st.has(k) ? Number(st.getNumber(k)) : d; }

function str(st, k) { return st.has(k) ? String(st.getString(k)) : ""; }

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

        c.getSubject().send(SS + "c[Kubbe hatas\u0131 @" + yer + "] " + SS + "f" + String(err && err.message ? err.message : err) + satir);
    }
    catch (e2) { }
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

// oyuncuya \u00f6zel par\u00e7ac\u0131k (sadece o g\u00f6r\u00fcr; sunucuya bindirmez)
function par(p, ad, x, y, z, n, dx, dy, dz, hiz)
{
    var t = ptip(ad);

    if (t === null) return;

    try { p.getWorld().spawnParticles(p, t, true, x, y, z, n, dx, dy, dz, hiz); } catch (err) { }
}

// renkli toz (reddust): n=0 oldu\u011fu i\u00e7in dx,dy,dz = RGB (0..1)
function toz(p, x, y, z, r, g, b)
{
    par(p, "reddust", x, y, z, 0, Math.max(0.001, r), Math.max(0.001, g), Math.max(0.001, b), 1.0);
}

function ses(p, olay, vol, ton)
{
    try
    {
        var pos = p.getPosition();

        p.playSound(olay, pos.x, pos.y, pos.z, vol, ton);
    }
    catch (err) { }
}

function mmss(sn)
{
    sn = Math.max(0, Math.floor(sn));

    return ("0" + Math.floor(sn / 60)).slice(-2) + ":" + ("0" + (sn % 60)).slice(-2);
}

// ---------------------------------------------------------------------
//  AYARLAR (sunucu geneli, GUI'den de\u011fi\u015fir)
// ---------------------------------------------------------------------
function ayarOku(st)
{
    return {
        dark: clamp(num(st, "kb.s.dark", 3), 1, 3),     // kar\u0131\u015f\u0131kl\u0131k: 1 Kasvet, 2 Gece, 3 Mutlak
        cold: clamp(num(st, "kb.s.cold", 2), 1, 4),     // so\u011fuk \u015fiddeti
        sure: num(st, "kb.s.sure", 0),                  // dakika, 0 = s\u0131n\u0131rs\u0131z
        fx: clamp(num(st, "kb.s.fx", 2), 1, 3),         // g\u00f6rsel yo\u011funluk
        lethal: num(st, "kb.s.lethal", 0) === 1         // hasar \u00f6ld\u00fcrebilir mi
    };
}

var FAZ_ADI = ["KAPALI", "KARARIYOR", "AKT\u0130F", "\u00c7\u00d6Z\u00dcL\u00dcYOR"];

function aktifMi(st) { return num(st, "kb.on", 0) === 1; }

function yetkili(p)
{
    return AYAR.sahipler.length === 0 || AYAR.sahipler.indexOf(lc(p.getName())) >= 0;
}

function muafMi(p, st)
{
    var ad = lc(p.getName());

    if (ad === lc(str(st, "kb.owner"))) return true;
    if (AYAR.muaf.indexOf(ad) >= 0) return true;

    if (AYAR.yaraticiMuaf)
    {
        try { var gm = p.getGameMode(); if (gm === 1 || gm === 3) return true; } catch (err) { }
    }

    return false;
}

// ---------------------------------------------------------------------
//  G\u00dcNE\u015e Y\u00d6N\u00dc (Minecraft'\u0131n g\u00f6k a\u00e7\u0131s\u0131 form\u00fcl\u00fc) - sim\u00e7iyot sald\u0131r\u0131s\u0131 g\u00fcne\u015fin \u00fcst\u00fcnde ba\u015flar
// ---------------------------------------------------------------------
function gokAcisi(zaman)
{
    var t = ((zaman % 24000) + 24000) % 24000;
    var f = t / 24000 - 0.25;

    if (f < 0) f += 1;
    if (f > 1) f -= 1;

    var f1 = 1 - (Math.cos(f * Math.PI) + 1) / 2;

    return f + (f1 - f) / 3;
}

// g\u00fcne\u015fin y\u00f6n vekt\u00f6r\u00fc (do\u011fu = +X, g\u00fcn do\u011farken +X'te, \u00f6\u011flen tepede, bat\u0131da -X)
function gunesYonu(zaman)
{
    var a = gokAcisi(zaman) * 2 * Math.PI;

    return { x: -Math.sin(a), y: Math.cos(a), z: 0 };
}

// ---------------------------------------------------------------------
//  AÇ / KAPAT
// ---------------------------------------------------------------------
function dunyalar(ps)
{
    var m = {}, k = 0;

    for (var i = 0; i < ps.length; i++)
    {
        try
        {
            var w = ps[i].getWorld();

            m[String(w.getDimensionId())] = w;
            k++;
        }
        catch (err) { }
    }

    return m;
}

function herkeseBaslik(c, baslik, alt, mesajSatiri, sesId, ton)
{
    var ps = oyuncular(c);

    for (var i = 0; i < ps.length; i++)
    {
        try
        {
            ps[i].sendTitleDurations(10, 70, 25);
            ps[i].sendTitle(baslik);
            ps[i].sendSubtitle(alt);
            ps[i].send(mesajSatiri);
            ses(ps[i], sesId, 1.0, ton);
        }
        catch (err) { }
    }
}

function kubbeAc(c, p)
{
    var st = ST(c);

    if (!yetkili(p)) { p.send(SS + "5[Kubbe] " + SS + "fBu g\u00fcc\u00fc kullanma yetkin yok."); return false; }
    if (aktifMi(st)) { p.send(SS + "5[Kubbe] " + SS + "fKubbe zaten a\u00e7\u0131k."); return false; }

    var w = p.getWorld();
    var dlc = "true";

    try { dlc = String(w.getGameRule("doDaylightCycle")); } catch (err) { }

    st.setNumber("kb.on", 1);
    st.setNumber("kb.faz", 1);
    st.setNumber("kb.ft", simdi());
    st.setNumber("kb.t0", simdi());
    st.setString("kb.owner", String(p.getName()));
    st.setNumber("kb.time0", Number(w.getTime()));
    st.setString("kb.dlc0", dlc);
    st.setNumber("kb.rain0", w.isRaining() ? 1 : 0);
    st.setNumber("kb.hasar", 0);
    st.setNumber("kb.etk", 0);
    st.setNumber("kb.rampa", 0);
    st.setNumber("kb.tf", 0);
    st.setNumber("kb.t_dmg", simdi());
    st.setNumber("kb.t_amb", simdi());
    st.setNumber("kb.bitis", 0);

    herkeseBaslik(c, SS + "5" + SS + "l\u2620 S\u0130MB\u0130YOT KUBBE \u2620", SS + "7G\u00fcne\u015f kararÄ±yor... Evren so\u011fuyor",
        SS + "5[Kubbe] " + SS + "fSimbiyot kubbe evreni sarmaya ba\u015flad\u0131! " + SS + "7(" + p.getName() + ")", "minecraft:entity.wither.spawn", 0.6);

    loopBaslat(c);

    return true;
}

function kubbeKapat(c, p)
{
    var st = ST(c);

    if (!aktifMi(st)) return false;
    if (num(st, "kb.faz", 0) === 3) return false;

    st.setNumber("kb.faz", 3);
    st.setNumber("kb.ft", simdi());
    st.setNumber("kb.rampa", 0);
    st.setNumber("kb.tf", 0);

    herkeseBaslik(c, SS + "e" + SS + "l\u2600 G\u00dcNE\u015e DO\u011eUYOR", SS + "7Simbiyot kubbe \u00e7\u00f6z\u00fcl\u00fcyor",
        SS + "e[Kubbe] " + SS + "fKubbe \u00e7\u00f6z\u00fcl\u00fcyor, g\u00fcne\u015f geri d\u00f6n\u00fcyor.", "minecraft:block.beacon.deactivate", 0.7);

    loopBaslat(c);

    return true;
}

// Her \u015feyi an\u0131nda eski haline getirir
function tamTemizlik(c, st)
{
    var ps = oyuncular(c);
    var ws = dunyalar(ps);
    var dim;
    var time0 = num(st, "kb.time0", 6000);
    var dlc = str(st, "kb.dlc0") !== "false";

    for (dim in ws)
    {
        if (!ws.hasOwnProperty(dim)) continue;

        try { ws[dim].setGameRule("doDaylightCycle", dlc); ws[dim].setTime(time0); ws[dim].setRaining(num(st, "kb.rain0", 0) === 1); } catch (err) { }
    }

    try { c.executeCommand("/weather " + (num(st, "kb.rain0", 0) === 1 ? "rain" : "clear") + " 1000000"); } catch (e2) { }

    for (var i = 0; i < ps.length; i++) etkiTemizle(ps[i]);

    st.setNumber("kb.on", 0);
    st.setNumber("kb.faz", 0);
}

function etkiTemizle(p)
{
    efektAl(p, "slowness");
    efektAl(p, "mining_fatigue");
    efektAl(p, "weakness");
    efektAl(p, "blindness");
}

// ---------------------------------------------------------------------
//  D\u00d6NG\u00dc
// ---------------------------------------------------------------------
function loopBaslat(c)
{
    var st = ST(c);

    if (simdi() - num(st, "kb.hb", 0) < 3000) return;

    st.setNumber("kb.hb", simdi());

    try { c.scheduleScript("kubbeTick", 2); } catch (err) { }
}

function kubbeTick(c)
{
    var sonraki = 4;

    try { sonraki = dongu(c); }
    catch (err) { hataGoster(c, "tick", err); sonraki = 10; }

    if (sonraki > 0)
    {
        try { c.scheduleScript("kubbeTick", sonraki); } catch (e2) { }
    }
}

// d\u00f6nd\u00fcrd\u00fc\u011f\u00fc de\u011fer: bir sonraki \u00e7a\u011fr\u0131ya kadar tick (0 = d\u00f6ng\u00fc biter)
function dongu(c)
{
    var st = ST(c);

    if (!aktifMi(st)) return 0;

    var now = simdi();

    st.setNumber("kb.hb", now);

    var ayar = ayarOku(st);
    var faz = num(st, "kb.faz", 1);
    var gecen = (now - num(st, "kb.ft", now)) / 1000;
    var ps = oyuncular(c);
    var ws = dunyalar(ps);

    if (faz === 1) return fazKararma(c, st, ps, ws, ayar, gecen);
    if (faz === 2) return fazAktif(c, st, ps, ws, ayar, now);

    return fazCozulme(c, st, ps, ws, ayar, gecen);
}

// --- zaman s\u00fcpr\u00fcrme yard\u0131mc\u0131s\u0131: ileri y\u00f6nde from'dan to'ya k (0..1) oran\u0131nda
function zamanKaydir(ws, from, to, k)
{
    var delta = (((to - from) % 24000) + 24000) % 24000;
    var t = Math.floor(from + delta * clamp(k, 0, 1));

    for (var dim in ws)
    {
        if (ws.hasOwnProperty(dim)) { try { ws[dim].setTime(t); } catch (err) { } }
    }
}

function fazKararma(c, st, ps, ws, ayar, gecen)
{
    var toplam = AYAR.kararmaSn;
    var kapama = toplam * 0.6;               // ilk %60: g\u00fcne\u015f kaplan\u0131r, kalan: g\u00f6k kararÄ±r
    var hedef = AYAR.karanlikZaman[ayar.dark];
    var i, dim;

    // sahne 1: g\u00fcne\u015f kaplan\u0131yor
    var ilerleme = clamp(gecen / kapama, 0, 1);

    for (i = 0; i < ps.length; i++) gunesKaplama(ps[i], ws, ilerleme, ayar.fx);

    // sahne 2: zaman gece yar\u0131s\u0131na s\u00fcp\u00fcr\u00fcl\u00fcr, f\u0131rt\u0131na ba\u015flar
    if (gecen >= kapama)
    {
        if (num(st, "kb.rampa", 0) === 0)
        {
            st.setNumber("kb.rampa", 1);

            for (dim in ws)
            {
                if (!ws.hasOwnProperty(dim)) continue;

                try
                {
                    st.setNumber("kb.tf", Number(ws[dim].getTime()));
                    ws[dim].setGameRule("doDaylightCycle", false);
                }
                catch (err) { }
            }

            hava(c, ayar);

            for (i = 0; i < ps.length; i++) ses(ps[i], "minecraft:entity.lightning.thunder", 1.0, 0.5);
        }

        zamanKaydir(ws, num(st, "kb.tf", 6000), hedef, (gecen - kapama) / (toplam - kapama));
    }

    for (i = 0; i < ps.length; i++) kubbeZari(ps[i], ws, ayar.fx, 0.5 + 0.5 * ilerleme);

    if (gecen >= toplam)
    {
        st.setNumber("kb.faz", 2);
        st.setNumber("kb.ft", simdi());
        st.setNumber("kb.t_dmg", simdi());

        if (ayar.sure > 0) st.setNumber("kb.bitis", simdi() + ayar.sure * 60000);

        for (i = 0; i < ps.length; i++) ses(ps[i], "minecraft:entity.enderdragon.growl", 0.8, 0.5);

        return 4;
    }

    return 2;
}

// hava: seviyeye g\u00f6re ya\u011fmur / f\u0131rt\u0131na
function hava(c, ayar)
{
    try { c.executeCommand("/weather " + (ayar.dark >= 2 ? "thunder" : "rain") + " 1000000"); } catch (err) { }
}

function fazAktif(c, st, ps, ws, ayar, now)
{
    var i, dim;
    var gecen = (now - num(st, "kb.ft", now)) / 1000;
    var hedef = AYAR.karanlikZaman[ayar.dark];

    // zaman ve g\u00fcn d\u00f6ng\u00fcs\u00fc kilidi (saniyede bir)
    if (now - num(st, "kb.t_sabit", 0) > 1000)
    {
        st.setNumber("kb.t_sabit", now);

        for (dim in ws)
        {
            if (!ws.hasOwnProperty(dim)) continue;

            try
            {
                ws[dim].setGameRule("doDaylightCycle", false);

                var cur = ((Number(ws[dim].getTime()) % 24000) + 24000) % 24000;

                if (Math.abs(cur - (hedef % 24000)) > 60) ws[dim].setTime(hedef);
            }
            catch (err) { }
        }
    }

    // hava tazeleme (dakikada bir)
    if (now - num(st, "kb.t_hava", 0) > 60000)
    {
        st.setNumber("kb.t_hava", now);
        hava(c, ayar);
    }

    // s\u00fcre doldu mu?
    var bitis = num(st, "kb.bitis", 0);

    if (bitis > 0 && now >= bitis)
    {
        kubbeKapat(c, null);

        return 2;
    }

    // do\u011fal etkiler + g\u00f6rsel
    var etkilenen = 0;

    for (i = 0; i < ps.length; i++)
    {
        var p = ps[i];
        var muaf = muafMi(p, st);

        kubbeZari(p, ws, ayar.fx, 1.0);
        sogukGorseli(p, ayar.fx);

        if (muaf) continue;

        etkilenen++;
        efektler(p, ayar);
    }

    st.setNumber("kb.etk", etkilenen);

    // so\u011fuk hasar\u0131
    var plan = AYAR.hasarPlani[ayar.cold];
    var carpan = AYAR.hasarArtisi ? Math.min(3, 1 + Math.floor(gecen / 60) * 0.2) : 1;

    if (now - num(st, "kb.t_dmg", 0) >= plan[1] * 1000)
    {
        st.setNumber("kb.t_dmg", now);

        var toplam = num(st, "kb.hasar", 0);

        for (i = 0; i < ps.length; i++)
        {
            if (muafMi(ps[i], st)) continue;

            var hp = 0;

            try { hp = Number(ps[i].getHp()); } catch (err2) { }

            var dmg = plan[0] * carpan;

            if (!ayar.lethal) dmg = Math.min(dmg, Math.max(0, hp - 1));

            if (dmg <= 0) continue;

            try { ps[i].damage(dmg); toplam += dmg; } catch (err3) { }

            ses(ps[i], "minecraft:entity.player.hurt_freeze", 0.5, 1.0);

            try { if (Math.random() < 0.4) ps[i].send(SS + "b\u2744 " + SS + "7So\u011fuktan donuyorsun..."); } catch (e4) { }
        }

        st.setNumber("kb.hasar", toplam);
    }

    // aktif mesaj + ortam sesi
    for (i = 0; i < ps.length; i++)
    {
        if (!muafMi(ps[i], st) && now % 2000 < 260) hudMesaji(ps[i], st, gecen, bitis, now);
    }

    if (now - num(st, "kb.t_amb", 0) > AYAR.sesAralikSn * 1000)
    {
        st.setNumber("kb.t_amb", now);

        var sesler = [["minecraft:ambient.cave", 0.7, 0.6], ["minecraft:entity.wither.ambient", 0.3, 0.5],
            ["minecraft:entity.lightning.thunder", 0.4, 0.7], ["minecraft:block.portal.ambient", 0.5, 0.5], ["minecraft:entity.enderdragon.growl", 0.2, 0.5]];

        for (i = 0; i < ps.length; i++)
        {
            var s = sesler[Math.floor(Math.random() * sesler.length)];

            ses(ps[i], s[0], s[1], s[2]);
        }
    }

    return 4;
}

function efektler(p, ayar)
{
    var s = [0, 0, 1, 2, 3][ayar.cold];

    efektVer(p, "slowness", 60, s);
    if (ayar.cold >= 2) efektVer(p, "mining_fatigue", 60, Math.max(0, s - 1));
    if (ayar.cold >= 3) efektVer(p, "weakness", 60, s - 2);
    if (ayar.dark >= 3) efektVer(p, "blindness", 60, 0);
}

function sicaklik(sn) { return Math.round(15 - 135 * (1 - Math.exp(-sn / 100))); }

function hudMesaji(p, st, gecen, bitis, now)
{
    var kalan = bitis > 0 ? " " + SS + "7\u2022 " + SS + "f" + mmss((bitis - now) / 1000) + " kald\u0131" : "";

    try { p.sendActionBar(SS + "b\u2744 " + sicaklik(gecen) + "\u00b0C  " + SS + "5\u2620 Simbiyot Kubbe" + kalan); } catch (err) { }
}

function fazCozulme(c, st, ps, ws, ayar, gecen)
{
    var toplam = AYAR.cozulmeSn;
    var i;

    if (num(st, "kb.rampa", 0) === 0)
    {
        st.setNumber("kb.rampa", 1);

        for (var dim in ws)
        {
            if (ws.hasOwnProperty(dim)) { try { st.setNumber("kb.tf", Number(ws[dim].getTime())); } catch (err) { } }
        }

        try { c.executeCommand("/weather clear 1000000"); } catch (e2) { }

        for (i = 0; i < ps.length; i++) { etkiTemizle(ps[i]); ses(ps[i], "minecraft:block.beacon.power_select", 1.0, 0.6); }
    }

    zamanKaydir(ws, num(st, "kb.tf", 18000), num(st, "kb.time0", 6000), gecen / toplam);

    var k = clamp(gecen / toplam, 0, 1);

    for (i = 0; i < ps.length; i++) kubbeZari(ps[i], ws, ayar.fx, 1.0 - k);

    for (i = 0; i < ps.length; i++) gunIsigi(ps[i], k);

    if (gecen >= toplam)
    {
        tamTemizlik(c, st);

        herkeseBaslik(c, SS + "e" + SS + "l\u2600 G\u00dcNE\u015e", SS + "7Evren yeniden \u0131\u015f\u0131\u011fa kavu\u015ftu", SS + "e[Kubbe] " + SS + "fSimbiyot kubbe tamamen \u00e7\u00f6z\u00fcld\u00fc.", "minecraft:entity.player.levelup", 0.6);

        return 0;
    }

    return 2;
}

// ---------------------------------------------------------------------
//  G\u00d6RSEL: g\u00fcne\u015fin kaplanmas\u0131, kubbe zar\u0131, so\u011fuk, g\u00fcn \u0131\u015f\u0131\u011f\u0131
// ---------------------------------------------------------------------
// g\u00fcne\u015f y\u00f6n\u00fcnde ufuktan akan sal\u0131nt\u0131lar + g\u00fcne\u015fi kaplayan kara k\u00fctle
function gunesKaplama(p, ws, ilerleme, fx)
{
    var pos = p.getPosition();
    var w = p.getWorld();
    var zaman = 6000;

    try { zaman = Number(w.getTime()); } catch (err) { }

    var d = gunesYonu(zaman);
    var gundüz = d.y > 0.02;

    // g\u00fcne\u015f g\u00f6ky\u00fcz\u00fcnde de\u011filse kubbe tepeden ba\u015flar
    var yon = gundüz ? d : { x: 0, y: 1, z: 0.001 };
    var mesafe = 26;
    var sx = pos.x + yon.x * mesafe, sy = pos.y + 1.6 + yon.y * mesafe, sz = pos.z + yon.z * mesafe;

    // diske dik taban
    var ux = -yon.z, uy = 0, uz = yon.x;
    var ul = Math.sqrt(ux * ux + uz * uz) || 1;

    ux /= ul; uz /= ul;

    var vx = yon.y * uz - 0 * 0, vy = yon.z * ux - yon.x * uz, vz = 0 * ux - yon.y * ux;
    var vl = Math.sqrt(vx * vx + vy * vy + vz * vz) || 1;

    vx /= vl; vy /= vl; vz /= vl;

    var R = 4.8 * (0.3 + 0.7 * ilerleme);
    var yog = [0, 14, 26, 40][fx];
    var i;

    // kara k\u00fctle (g\u00fcne\u015fi kaplar)
    for (i = 0; i < yog * (0.4 + ilerleme); i++)
    {
        var a = rnd(0, Math.PI * 2), r = R * Math.sqrt(Math.random());

        par(p, "smoke", sx + (Math.cos(a) * ux + Math.sin(a) * vx) * r, sy + (Math.sin(a) * vy) * r + (Math.cos(a) * 0), sz + (Math.cos(a) * uz + Math.sin(a) * vz) * r, 1, 0.1, 0.1, 0.1, 0.0);
    }

    // koyu tozlar + mor halka
    for (i = 0; i < yog; i++)
    {
        var a2 = rnd(0, Math.PI * 2), r2 = R * (0.6 + 0.5 * Math.random());

        toz(p, sx + (Math.cos(a2) * ux + Math.sin(a2) * vx) * r2, sy + Math.sin(a2) * vy * r2, sz + (Math.cos(a2) * uz + Math.sin(a2) * vz) * r2, 0.45, 0.08, 0.9);
    }

    // ufuktan g\u00fcne\u015fe uzanan sal\u0131nt\u0131lar
    var kol = 4 + fx;

    for (var t = 0; t < kol; t++)
    {
        var az = (t / kol) * Math.PI * 2 + 0.4;
        var hx = pos.x + Math.cos(az) * 30, hy = pos.y + 3, hz = pos.z + Math.sin(az) * 30;
        var adim = 9;

        for (var s = 0; s <= adim * ilerleme; s++)
        {
            var f = s / adim;
            var wob = Math.sin(f * 9 + t * 1.7 + w.getTotalTime() * 0.15) * 1.2 * (1 - f);

            toz(p, hx + (sx - hx) * f + wob, hy + (sy - hy) * f + Math.abs(wob) * 0.3, hz + (sz - hz) * f - wob, 0.04, 0.02, 0.07);

            if (s % 2 === 0) toz(p, hx + (sx - hx) * f + wob, hy + (sy - hy) * f + 0.2, hz + (sz - hz) * f - wob, 0.5, 0.1, 0.95);
        }
    }

    if (ilerleme > 0.85 && Math.random() < 0.5) par(p, "witchMagic", sx, sy, sz, 6, R * 0.5, R * 0.5, R * 0.5, 0.1);
}

// oyuncunun \u00fcst\u00fcnde ak\u0131\u015fkan simbiyot zar\u0131: mor damarlar, parlay\u0131\u015flar, damlayan salk\u0131mlar
function kubbeZari(p, ws, fx, guc)
{
    var pos = p.getPosition();
    var n = Math.round([0, 8, 14, 22][fx] * guc);
    var w = p.getWorld();
    var tt = 0;

    try { tt = Number(w.getTotalTime()); } catch (err) { }

    for (var i = 0; i < n; i++)
    {
        var th = rnd(0, Math.PI * 2);
        var el = Math.asin(rnd(0.38, 1.0));         // en az ~22\u00b0 y\u00fcksekte
        var r = rnd(19, 24);
        var x = pos.x + r * Math.cos(el) * Math.cos(th);
        var y = pos.y + 1.5 + r * Math.sin(el);
        var z = pos.z + r * Math.cos(el) * Math.sin(th);
        var q = Math.random();

        if (q < 0.55) toz(p, x, y, z, 0.18, 0.03, 0.34);          // koyu mor zar
        else if (q < 0.9) toz(p, x, y, z, 0.45, 0.1, 0.95);       // parlak mor damar
        else toz(p, x, y, z, 0.7, 0.9, 1.0);                      // elektrik parlamas\u0131
    }

    // damlayan salk\u0131mlar (yavaşça a\u015fa\u011f\u0131 uzar)
    var damla = [0, 1, 2, 3][fx];

    for (var d = 0; d < damla; d++)
    {
        var th2 = rnd(0, Math.PI * 2), el2 = Math.asin(rnd(0.5, 0.9)), r2 = rnd(20, 23);
        var bx = pos.x + r2 * Math.cos(el2) * Math.cos(th2), bz = pos.z + r2 * Math.cos(el2) * Math.sin(th2), by = pos.y + 1.5 + r2 * Math.sin(el2);
        var uzun = rnd(3, 7) * guc;

        for (var k = 0; k < uzun; k++) toz(p, bx, by - k * 0.8, bz, 0.06, 0.02, 0.1);

        par(p, "smoke", bx, by - uzun * 0.8, bz, 1, 0.05, 0.05, 0.05, 0.0);
    }

    // ufuk karartmas\u0131
    if (fx >= 2 && Math.random() < 0.6) par(p, "smoke", pos.x + rnd(-14, 14), pos.y + 0.5, pos.z + rnd(-14, 14), 2, 1, 0.3, 1, 0.01);
}

function sogukGorseli(p, fx)
{
    var pos = p.getPosition();
    var n = [0, 3, 6, 10][fx];

    par(p, "snowshovel", pos.x, pos.y + 2.2, pos.z, n, 4, 1.5, 4, 0.01);

    // nefes buhar\u0131
    try
    {
        var look = p.getLook();

        if (Math.random() < 0.35) par(p, "cloud", pos.x + look.x * 0.35, pos.y + p.getEyeHeight() - 0.1, pos.z + look.z * 0.35, 2, 0.04, 0.02, 0.04, 0.015);
    }
    catch (err) { }
}

// kapan\u0131\u015f: g\u00fcne\u015f \u0131\u015f\u0131klar\u0131
function gunIsigi(p, k)
{
    var pos = p.getPosition();
    var n = Math.round(6 + 14 * k);

    par(p, "endRod", pos.x, pos.y + 6, pos.z, n, 6, 4, 6, 0.04);

    if (Math.random() < 0.3) par(p, "firework", pos.x, pos.y + 12, pos.z, 4, 5, 2, 5, 0.02);
}

// ---------------------------------------------------------------------
//  ARAY\u00dcZ (GUI)
// ---------------------------------------------------------------------
var W = 460, H = 306;

var TH = {
    bg: 0x07040d, panel: 0x0f0818, card: 0x170d26, card2: 0x22123a, border: 0x3b1f66,
    violet: 0xa855f7, deep: 0x5b21b6, cyan: 0x7df9ff, green: 0x5ee6a8, red: 0xff4d6d, gold: 0xf5c451, orange: 0xffa94d,
    text: 0xf1eaff, dim: 0x9d8fc0, faint: 0x5d4f80
};

var BTN = {
    primary: { top: 0x9d4dff, bot: 0x5b21b6, fg: 0xffffff },
    danger: { top: 0xff4d6d, bot: 0xa31635, fg: 0xffffff },
    success: { top: 0x4fd197, bot: 0x2f9a6a, fg: 0x06150e },
    secondary: { top: 0x3b2670, bot: 0x261747, fg: 0xf1eaff },
    ghost: { top: 0x22123a, bot: 0x170d26, fg: 0xb9a9dd },
    disabled: { top: 0x1f1530, bot: 0x180f27, fg: 0x5d4f80 }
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

Pen.prototype.bar = function (x, y, w, h, frac, rgb)
{
    this.rect(x, y, w, h, 0x07040d);
    this.rect(x + 1, y + 1, Math.max(0, Math.round((w - 2) * clamp(frac, 0, 1))), h - 2, rgb);
};

Pen.prototype.face = function (label, x, y, w, h, style, disabled)
{
    var st = disabled ? BTN.disabled : BTN[style || "secondary"];

    this.rect(x, y + h, w, 1, 0x000000, 0x90);
    this.grad(x, y, w, h, st.top, st.bot);
    this.rect(x, y, w, 1, 0xffffff, 0x50);
    this.text(label, x + w / 2, y + Math.floor((h - 8) / 2), st.fg, 0.5);
};

// dolu daire (sat\u0131r sat\u0131r)
Pen.prototype.circle = function (cx, cy, r, rgb, a)
{
    for (var dy = -r; dy <= r; dy++)
    {
        var w = Math.floor(Math.sqrt(r * r - dy * dy));

        this.rect(cx - w, cy + dy, w * 2 + 1, 1, rgb, a);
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

Shell.prototype.chips = function (prefix, opts, x, y, w, gap, cur, disabled)
{
    var n = opts.length;
    var cw = Math.floor((w - gap * (n - 1)) / n);

    for (var i = 0; i < n; i++)
    {
        var cx = x + i * (cw + gap);
        var on = (String(cur) === String(opts[i].v));

        this.rect(cx - 1, y - 1, cw + 2, 20, on ? TH.violet : TH.border);
        this.grad(cx, y, cw, 18, on ? 0x7c3aed : TH.card2, on ? 0x4c1d95 : TH.card);
        this.text(opts[i].label, cx + cw / 2, y + 5, on ? 0xffffff : (disabled ? TH.faint : TH.dim), 0.5);

        if (!disabled) this.click(prefix + ":" + opts[i].v, cx, y, cw, 18, opts[i].tip);
    }
};

// ---- ana sahne: kubbe tasviri (durumu g\u00f6sterir)
function sahne(pen, x0, y0, w, h, kapsama, faz)
{
    var i, k;
    var gece = kapsama;

    // g\u00f6ky\u00fcz\u00fc
    pen.rect(x0 - 1, y0 - 1, w + 2, h + 2, TH.border);
    pen.grad(x0, y0, w, h, mixc(0x3b8be0, 0x03000a, gece), mixc(0xbfe6ff, 0x1a0a30, gece));

    // y\u0131ld\u0131zlar
    if (kapsama > 0.45)
    {
        for (i = 0; i < 34; i++)
        {
            var sx = x0 + ((i * 53 + 17) % (w - 4)) + 2, sy = y0 + ((i * 31 + 7) % Math.floor(h * 0.55));

            pen.rect(sx, sy, 1, 1, 0xffffff, Math.round(60 + 120 * ((i * 7) % 5) / 5 * kapsama));
        }
    }

    var cx = x0 + Math.floor(w / 2), cy = y0 + Math.floor(h * 0.4);

    // g\u00fcne\u015f
    pen.circle(cx, cy, 30, 0xfff3b0, 0x30);
    pen.circle(cx, cy, 24, 0xffe27a, 0x60);
    pen.circle(cx, cy, 18, 0xfff7c9, 0xff);

    // g\u00fcne\u015f \u0131\u015f\u0131nlar\u0131 (kaplanma azald\u0131k\u00e7a)
    if (kapsama < 0.6)
    {
        for (i = 0; i < 12; i++)
        {
            var an = i * Math.PI / 6;

            pen.rect(cx + Math.round(Math.cos(an) * 34), cy + Math.round(Math.sin(an) * 34), 3, 3, 0xffe27a, Math.round(200 * (1 - kapsama)));
        }
    }

    // simbiyot k\u00fctlesi g\u00fcne\u015fi yutar
    if (kapsama > 0.05)
    {
        var rr = Math.round(8 + 28 * kapsama);

        pen.circle(cx, cy, rr + 2, 0x7c3aed, Math.round(0x90 * kapsama));
        pen.circle(cx, cy, rr, 0x05020a, 0xff);

        // korona
        if (kapsama > 0.7)
        {
            for (i = 0; i < 20; i++)
            {
                var a2 = i * Math.PI / 10;

                pen.rect(cx + Math.round(Math.cos(a2) * (rr + 4)), cy + Math.round(Math.sin(a2) * (rr + 4)), 2, 2, 0xc4b5fd, 0xd0);
            }
        }
    }

    // tavandan damlayan simbiyot
    var kalin = Math.round(8 + 38 * kapsama);

    pen.rect(x0, y0, w, Math.round(kalin * kapsama), 0x05020a, Math.round(0xff * Math.min(1, kapsama * 1.3)));

    if (kapsama > 0.05)
    {
        for (var xx = 4; xx < w - 4; xx += 7)
        {
            var uz = Math.round((12 + Math.abs(Math.sin(xx * 0.31)) * 34 + ((xx * 13) % 17)) * kapsama);

            pen.rect(x0 + xx, y0 + Math.round(kalin * kapsama) - 2, 4, uz, 0x05020a);
            pen.rect(x0 + xx, y0 + Math.round(kalin * kapsama) - 2, 1, uz, 0x8b5cf6, 0x70);
            pen.circle(x0 + xx + 2, y0 + Math.round(kalin * kapsama) + uz - 1, 3, 0x05020a);
        }
    }

    // ufuk silueti
    for (i = 0; i < w; i += 3)
    {
        var th = 10 + Math.round(Math.abs(Math.sin(i * 0.09)) * 12 + Math.abs(Math.sin(i * 0.23)) * 6);

        pen.rect(x0 + i, y0 + h - th, 3, th, mixc(0x1c3a1a, 0x07040d, gece));
    }

    // so\u011fuk: kar taneleri
    if (kapsama > 0.8)
    {
        for (k = 0; k < 18; k++) pen.rect(x0 + ((k * 47 + 11) % (w - 3)), y0 + Math.floor(h * 0.3) + ((k * 29) % Math.floor(h * 0.6)), 2, 2, 0xdff4ff, 0xb0);
    }
}

function mixc(a, b, t)
{
    var ar = (a >> 16) & 255, ag = (a >> 8) & 255, ab = a & 255;
    var br = (b >> 16) & 255, bg = (b >> 8) & 255, bb = b & 255;

    return (Math.round(ar + (br - ar) * t) << 16) | (Math.round(ag + (bg - ag) * t) << 8) | Math.round(ab + (bb - ab) * t);
}

function getNav(p)
{
    var raw = mappet.get("kb.nav." + lc(p.getName()));
    var nav = null;

    try { nav = JSON.parse(String(raw)); } catch (err) { nav = null; }

    if (!nav || typeof nav !== "object") nav = { conf: 0 };

    return nav;
}

function saveNav(p, nav) { mappet.set("kb.nav." + lc(p.getName()), JSON.stringify(nav)); }

function show(c, p, nav)
{
    var st = ST(c);
    var ayar = ayarOku(st);
    var faz = aktifMi(st) ? num(st, "kb.faz", 1) : 0;
    var izin = yetkili(p);
    var now = simdi();
    var S = new Shell(c, p);
    var g = S.bg;

    // --- \u00e7er\u00e7eve
    g.rect(0, 0, W, H, TH.bg, 0xfa);
    g.rect(0, 40, W, H - 40, TH.panel);
    g.grad(0, 0, W, 38, 0x2e1065, 0x0b0516);
    g.grad(0, 38, W / 2, 2, TH.deep, TH.violet);
    g.grad(W / 2, 38, W / 2, 2, TH.violet, TH.cyan);

    g.text("\u2620 S\u0130MB\u0130YOT KUBBE", 14, 9, 0xffffff, 0);
    g.text("Kozmik Karartma G\u00fcc\u00fc", 14, 23, TH.dim, 0);

    var renk = [TH.dim, TH.orange, TH.violet, TH.cyan][faz];

    g.pill(W - 14, 13, FAZ_ADI[faz], renk, 1);

    g.rect(0, H - 20, W, 20, 0x09050f);
    g.rect(0, H - 20, W, 1, TH.border);
    g.text("\u2726 Athena Roleplay  \u2022  v1.0", W - 12, H - 14, TH.faint, 1);

    var tt = nav.toast;

    if (tt && now - tt.ts < 8000) g.text(tt.t, 12, H - 14, tt.c === undefined ? TH.green : tt.c, 0);
    else g.text("ESC ile kapat", 12, H - 14, TH.faint, 0);

    // --- sol: sahne + ana d\u00fc\u011fme
    var kaps = faz === 0 ? 0 : (faz === 1 ? clamp((now - num(st, "kb.ft", now)) / 1000 / AYAR.kararmaSn, 0.15, 0.95) : (faz === 2 ? 1 : clamp(1 - (now - num(st, "kb.ft", now)) / 1000 / AYAR.cozulmeSn, 0, 0.9)));

    sahne(S, 12, 50, 214, 168, kaps, faz);

    if (nav.conf === 1 && faz === 0)
    {
        S.rect(12, 224, 214, 66, TH.red, 0x30);
        S.rect(12, 224, 214, 1, TH.red);
        S.text("T\u00dcM SUNUCU HASAR ALACAK!", 119, 230, TH.red, 0.5);
        S.text("G\u00fcne\u015f kararacak, evren donacak.", 119, 241, TH.dim, 0.5);
        S.button("kb:yes", "EVET, KARART", 18, 256, 124, 26, "danger", "Kubbeyi ger\u00e7ekten a\u00e7");
        S.button("kb:no", "Vazge\u00e7", 148, 256, 72, 26, "ghost");
    }
    else if (faz === 0)
    {
        S.button("kb:toggle", "\u2620 KUBBEY\u0130 A\u00c7", 12, 226, 214, 32, "danger", izin ? "T\u00fcm sunucuyu karanl\u0131\u011fa g\u00f6m\u00fc" : "", !izin);
        S.text(izin ? "A\u00e7mak i\u00e7in onay istenecek." : "Bu g\u00fcc\u00fc kullanma yetkin yok.", 119, 264, TH.faint, 0.5);
    }
    else if (faz === 2)
    {
        S.button("kb:toggle", "\u2600 KUBBEY\u0130 KAPAT", 12, 226, 214, 32, "success", izin ? "G\u00fcne\u015fi geri getir" : "", !izin);
        S.text("Kapatman\u0131n ard\u0131ndan 6 sn'de eski haline d\u00f6ner.", 119, 264, TH.faint, 0.5);
    }
    else
    {
        S.button("", faz === 1 ? "KARARIYOR..." : "\u00c7\u00d6Z\u00dcL\u00dcYOR...", 12, 226, 214, 32, "ghost", "", true);
        S.button("kb:refresh", "\u27f3 Yenile", 12, 264, 214, 20, "secondary");
    }

    // --- sa\u011f: durum kart\u0131
    var gecen = faz === 0 ? 0 : (now - num(st, "kb.t0", now)) / 1000;
    var bitis = num(st, "kb.bitis", 0);
    var sure = faz === 0 ? "\u2014" : (bitis > 0 ? mmss((bitis - now) / 1000) + " kald\u0131" : mmss(gecen) + " (s\u0131n\u0131rs\u0131z)");

    S.card(238, 50, 210, 84, renk);
    S.text("DURUM", 250, 56, TH.dim, 0);

    var satir = [
        ["S\u00fcre", sure, TH.text],
        ["S\u0131cakl\u0131k", faz === 0 ? "20\u00b0C" : sicaklik(gecen) + "\u00b0C", faz === 0 ? TH.green : TH.cyan],
        ["Etkilenen oyuncu", String(num(st, "kb.etk", 0)), TH.text],
        ["Toplam hasar", Math.floor(num(st, "kb.hasar", 0)) + " HP", TH.red],
        ["A\u00e7an", faz === 0 ? "\u2014" : trunc(str(st, "kb.owner"), 14), TH.violet]
    ];

    for (var i = 0; i < satir.length; i++)
    {
        S.text(satir[i][0], 250, 68 + i * 12, TH.dim, 0);
        S.text(satir[i][1], 438, 68 + i * 12, satir[i][2], 1);
    }

    // --- sa\u011f: ayarlar
    S.card(238, 142, 210, 142, TH.violet);

    var kilit = !izin;

    S.text(SS + "lKaranl\u0131k", 250, 150, TH.text);
    S.chips("set:dark", [{ v: 1, label: "Kasvet" }, { v: 2, label: "Gece" }, { v: 3, label: "Mutlak" }], 250, 162, 186, 3, ayar.dark, kilit);

    S.text(SS + "lSo\u011fuk \u015fiddeti", 250, 186, TH.text);
    S.chips("set:cold", [{ v: 1, label: "Hafif" }, { v: 2, label: "Orta" }, { v: 3, label: "A\u011f\u0131r" }, { v: 4, label: "\u015eiddetli" }], 250, 198, 186, 3, ayar.cold, kilit);

    S.text(SS + "lS\u00fcre", 250, 222, TH.text);
    S.chips("set:sure", [{ v: 0, label: "S\u0131n\u0131rs\u0131z" }, { v: 5, label: "5 dk" }, { v: 10, label: "10 dk" }, { v: 30, label: "30 dk" }], 250, 234, 186, 3, ayar.sure, kilit);

    S.text(SS + "lEfekt", 250, 258, TH.text);
    S.chips("set:fx", [{ v: 1, label: "D\u00fc\u015f\u00fck" }, { v: 2, label: "Orta" }, { v: 3, label: "Y\u00fcksek" }], 288, 254, 100, 2, ayar.fx, kilit);

    S.button("set:lethal:" + (ayar.lethal ? 0 : 1), ayar.lethal ? "\u2620 \u00d6ld\u00fcr\u00fcc\u00fc: A\u00c7IK" : "\u2620 \u00d6ld\u00fcr\u00fcc\u00fc: kapal\u0131", 392, 254, 50, 18, ayar.lethal ? "danger" : "ghost", "A\u00e7\u0131kken hasar oyuncuyu \u00f6ld\u00fcrebilir; kapal\u0131yken 1 HP'de durur", kilit);

    p.openUI(S.ui);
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

        var st = ST(c);

        if (aktifMi(st)) loopBaslat(c);

        var nav = { conf: 0 };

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

        function hata(m) { nav.toast = { t: m, c: TH.red, ts: simdi() }; }

        if (parts[0] === "kb")
        {
            if (parts[1] === "toggle")
            {
                if (!yetkili(p)) hata("Yetkin yok.");
                else if (aktifMi(st))
                {
                    if (kubbeKapat(c, p)) nav.toast = { t: "Kubbe kapan\u0131yor...", c: TH.green, ts: simdi() };
                }
                else nav.conf = 1;
            }
            else if (parts[1] === "no") nav.conf = 0;
            else if (parts[1] === "yes")
            {
                nav.conf = 0;
                saveNav(p, nav);
                p.closeUI();
                kubbeAc(c, p);

                return;
            }
        }
        else if (parts[0] === "set")
        {
            if (!yetkili(p)) hata("Ayarlar\u0131 de\u011fi\u015ftirme yetkin yok.");
            else st.setNumber("kb.s." + parts[1], Number(parts[2]));
        }

        saveNav(p, nav);
        show(c, p, nav);
    }
    catch (err) { hataGoster(c, "handler", err); }
}

// GUI'siz tek tu\u015f: kapal\u0131ysa a\u00e7ar, a\u00e7\u0131ksa kapat\u0131r
function kubbeToggle(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) return;

        if (aktifMi(ST(c))) kubbeKapat(c, p);
        else kubbeAc(c, p);
    }
    catch (err) { hataGoster(c, "toggle", err); }
}

// Oyuncu giri\u015fi: kubbe a\u00e7\u0131ksa d\u00f6ng\u00fcy\u00fc canland\u0131r ve oyuncuya durumu bildir
function kubbeGiris(c)
{
    try
    {
        var p = c.getSubject();
        var st = ST(c);

        if (!aktifMi(st)) return;

        loopBaslat(c);

        if (p !== null && p !== undefined && p.isPlayer())
        {
            p.sendTitleDurations(10, 70, 25);
            p.sendTitle(SS + "5" + SS + "l\u2620 S\u0130MB\u0130YOT KUBBE");
            p.sendSubtitle(SS + "7Evren karanl\u0131\u011fa ve so\u011fu\u011fa g\u00f6m\u00fcld\u00fc");
        }
    }
    catch (err) { hataGoster(c, "giris", err); }
}

// Y\u00f6netici acil durum: her \u015feyi an\u0131nda eski haline getirir
function kubbeAcil(c)
{
    try
    {
        tamTemizlik(c, ST(c));

        c.getSubject().send(SS + "a[Kubbe] Her \u015fey eski haline getirildi.");
    }
    catch (err) { hataGoster(c, "acil", err); }
}