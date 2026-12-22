// =====================================================================
//  AY FIRLATMA  -  Thanos'un G\u00fcc\u00fc  (Mappet script, server-side)
//  Dosya adi: thanos_ay.js
//
//  Marvel'daki Thanos gibi: g\u00f6ky\u00fcz\u00fcnden DEV B\u0130R AY'I \u00e7ek, elinde tut,
//  kar\u015f\u0131daki ki\u015fiye (veya bakt\u0131\u011f\u0131n yere) f\u0131rlat. \u00c7arp\u0131nca dev patlama,
//  \u015fok dalgas\u0131, hasar ve savrulma.
//
//  Fonksiyonlar:
//   main(c)   -> AKILLI TU\u015e: ay yoksa \u00c7A\u011eIRIR, ay elindeyse FIRLATIR
//   cagir(c)  -> sadece ay \u00e7a\u011f\u0131r\u0131r       firlat(c) -> sadece f\u0131rlat\u0131r
//   iptal(c)  -> ay\u0131 da\u011f\u0131t\u0131r             panel(c)  -> GUI paneli
//   boot(c)   -> (iste\u011fe ba\u011fl\u0131) oyuncu giri\u015fi trigger'\u0131
//
//  Nas\u0131l \u00e7al\u0131\u015f\u0131r?
//   1) \u00c7A\u011eIR: Ay, g\u00f6ky\u00fcz\u00fcn\u00fcn \u00e7ok yukar\u0131s\u0131nda belirir ve sana do\u011fru iner
//      (b\u00fcy\u00fcyerek), elinin \u00fcst\u00fcnde (ba\u015f\u0131n\u0131n \u00fczerinde) durur.
//   2) TUT: Ay sana ba\u011fl\u0131 kal\u0131r; bakt\u0131\u011f\u0131n yerde bir hedef i\u015fareti belirir.
//   3) FIRLAT: Bakt\u0131\u011f\u0131n oyuncuya/varl\u0131\u011fa kilitlenir (hafif y\u00f6nlenme ile
//      ka\u00e7mas\u0131n\u0131 zorla\u015ft\u0131r\u0131r), yoksa bakt\u0131\u011f\u0131n noktaya u\u00e7ar ve \u00e7arpar.
//   4) \u00c7ARPMA: patlama + \u015fok dalgas\u0131 + yar\u0131\u00e7ap i\u00e7inde hasar ve savrulma.
//
//  G\u00f6rsel: Ay, par\u00e7ac\u0131klardan olu\u015fur (d\u00fcnyaya blok koymaz). Arazi hasar\u0131
//  varsay\u0131lan KAPALIDIR; GUI'den a\u00e7abilirsin.
//
//  Turkce karakterler \u kodlariyla yazilidir, dosya kodlamasi fark etmez.
// =====================================================================

var CFG = {
    yetkililer: [],          // bo\u015f = scripti \u00e7al\u0131\u015ft\u0131ran herkes kullan\u0131r; isim yazarsan sadece onlar
    boyut: 4,                // ay\u0131n yar\u0131\u00e7ap\u0131 (blok)
    tutmaYuk: 9,             // elindeyken ba\u015f\u0131n\u0131n ka\u00e7 blok \u00fcst\u00fcnde dursun
    tutmaIleri: 2,           // ve ka\u00e7 blok ileride
    tutmaSn: 20,             // en fazla ka\u00e7 saniye tutabilirsin (sonra da\u011f\u0131l\u0131r)
    cekmeTick: 70,           // ay\u0131n g\u00f6kten inme s\u00fcresi (20 tick = 1 sn)
    hiz: 3.0,                // f\u0131rlat\u0131l\u0131nca en y\u00fcksek h\u0131z (blok/tick)
    yonlenme: 0.12,          // kilitlendi\u011fi hedefi takip g\u00fcc\u00fc (0 = d\u00fcz gider, 0.5 = \u00e7ok y\u00f6nlenir)
    patlama: 6,              // vanilla patlama g\u00fcc\u00fc (0 = kapal\u0131)
    hasarYaricap: 12,        // \u015fok dalgas\u0131 hasar yar\u0131\u00e7ap\u0131 (blok)
    hasar: 300,              // merkezdeki en y\u00fcksek hasar
    arazi: false,            // true: patlama bloklar\u0131 da yok eder
    oyuncular: true,         // oyunculara da hasar versin mi
    kalite: 24,              // tick ba\u015f\u0131na ay y\u00fczeyi par\u00e7ac\u0131k say\u0131s\u0131 (12 d\u00fc\u015f\u00fck, 24 orta, 48 y\u00fcksek)
    menzil: 160,             // hedefleme menzili (blok)
    bekleme: 25              // f\u0131rlatt\u0131ktan sonra bekleme (sn)
};

var NS = "ay.";

// ---------------------------------------------------------------- yardimcilar
function C(alpha, rgb) { return (alpha << 24) | rgb; }
function S(c) { return c.getServer().getStates(); }
function nowMs() { return new Date().getTime(); }
function two(n) { return (n < 10 ? "0" : "") + n; }
function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
function res(ok, text) { return {ok: ok, text: text}; }
function trim(s) { return String(s === null || s === undefined ? "" : s).replace(/^\s+|\s+$/g, ""); }

function clip(s, n)
{
    s = String(s);

    return s.length > n ? s.substring(0, n - 3) + "..." : s;
}

function norm(s)
{
    return String(s).replace(/\u0130/g, "i").replace(/I/g, "i").toLowerCase()
        .replace(/\u0131/g, "i").replace(/\u011f/g, "g").replace(/\u00fc/g, "u")
        .replace(/\u015f/g, "s").replace(/\u00f6/g, "o").replace(/\u00e7/g, "c").replace(/[\s_\-]/g, "");
}

function gnum(key)
{
    var v = mappet.get(key);

    return (v === null || v === undefined) ? 0 : Number(v);
}

function jget(st, key, def)
{
    var raw = st.getString(key);

    if (raw === null || raw === undefined || String(raw).length === 0) return def;

    try { return JSON.parse(String(raw)); }
    catch (e) { return def; }
}

function jset(st, key, obj) { st.setString(key, JSON.stringify(obj)); }

function ease(t)
{
    t = clamp(t, 0, 1);

    return t * t * (3 - 2 * t);
}

function onlineByUid(c, uid)
{
    var l = c.getServer().getAllPlayers();

    for (var i = 0; i < l.size(); i++)
    {
        if (String(l.get(i).getUniqueId()) === uid) return l.get(i);
    }

    return null;
}

function abar(p, text)
{
    try { p.sendActionBar(text); }
    catch (e) {}
}

// ---------------------------------------------------------------- ayarlar
function cfgGet(st)
{
    var o = jget(st, NS + "cfg", {});
    var d = function (k, def) { return o[k] === undefined ? def : o[k]; };

    return {
        auth: o.auth || CFG.yetkililer, boyut: d("boyut", CFG.boyut), tutmaYuk: d("tutmaYuk", CFG.tutmaYuk), tutmaIleri: CFG.tutmaIleri,
        tutmaSn: d("tutmaSn", CFG.tutmaSn), cekme: d("cekme", CFG.cekmeTick), hiz: d("hiz", CFG.hiz), yon: d("yon", CFG.yonlenme),
        patlama: d("patlama", CFG.patlama), brad: d("brad", CFG.hasarYaricap), hasar: d("hasar", CFG.hasar), arazi: d("arazi", CFG.arazi),
        oyuncular: d("oyuncular", CFG.oyuncular), kalite: d("kalite", CFG.kalite), menzil: d("menzil", CFG.menzil), cd: d("cd", CFG.bekleme)
    };
}

function isAuth(cf, name)
{
    if (cf.auth.length === 0) return true;

    var n = norm(name);

    for (var i = 0; i < cf.auth.length; i++)
    {
        if (norm(cf.auth[i]) === n) return true;
    }

    return false;
}

// ---------------------------------------------------------------- ay kaydi
function actGet()
{
    var a = mappet.get(NS + "act");

    return (a === null || String(a).length === 0) ? [] : JSON.parse(String(a));
}
function actSet(a) { mappet.set(NS + "act", JSON.stringify(a)); }

function moonGet(uid)
{
    var m = mappet.get(NS + "m." + uid);

    return (m === null || String(m).length === 0) ? null : JSON.parse(String(m));
}

function moonSet(M) { mappet.set(NS + "m." + M.uid, JSON.stringify(M)); }

function moonDel(uid)
{
    mappet.set(NS + "m." + uid, "");

    var a = actGet(), out = [];

    for (var i = 0; i < a.length; i++)
    {
        if (a[i] !== uid) out.push(a[i]);
    }

    actSet(out);
}

function ensureTick(c)
{
    if (nowMs() - gnum(NS + "beat") > 3000)
    {
        mappet.set(NS + "beat", nowMs());
        c.scheduleScript("tick", 1);
    }
}

function cdLeft(uid) { return Math.max(0, Math.ceil((gnum(NS + "cd." + uid) - nowMs()) / 1000)); }

function dirOf(pl)
{
    // yatay bakis yonu (birim vektor)
    var l = pl.getLook();
    var h = Math.sqrt(l.x * l.x + l.z * l.z);

    if (h < 0.01) return {x: 0, z: 1};

    return {x: l.x / h, z: l.z / h};
}

// elin ustundeki tutma noktasi
function holdPoint(pl, cf)
{
    var p = pl.getPosition();
    var d = dirOf(pl);

    return {x: p.x + d.x * cf.tutmaIleri, y: p.y + cf.tutmaYuk, z: p.z + d.z * cf.tutmaIleri};
}

// ---------------------------------------------------------------- hedefleme
function aimAt(pl, cf)
{
    var eye = pl.getPosition();
    var ey = eye.y + pl.getEyeHeight();
    var look = pl.getLook();
    var rt = pl.rayTrace(cf.menzil);
    var out = {e: null, x: eye.x + look.x * cf.menzil, y: ey + look.y * cf.menzil, z: eye.z + look.z * cf.menzil, kind: "miss"};

    if (rt.isEntity() && rt.getEntity())
    {
        var e = rt.getEntity();
        var ep = e.getPosition();

        out.e = e;
        out.x = ep.x;
        out.y = ep.y + 1.0;
        out.z = ep.z;
        out.kind = "entity";
    }
    else if (rt.isBlock())
    {
        var h = rt.getHitPosition();

        out.x = h.x;
        out.y = h.y;
        out.z = h.z;
        out.kind = "block";
    }

    return out;
}

// ---------------------------------------------------------------- gorsel
var SPH = [];

(function ()
{
    // sabit, dengeli dagilmis (Fibonacci) yuzey noktalari
    var n = 96;

    for (var i = 0; i < n; i++)
    {
        var y = 1 - 2 * (i + 0.5) / n;
        var r = Math.sqrt(1 - y * y);
        var a = i * 2.399963;

        SPH.push([Math.cos(a) * r, y, Math.sin(a) * r]);
    }
})();

function ptype(n) { return mappet.getParticleType(n); }

// Ay'i parcacik kuresi olarak cizer
function drawMoon(w, cf, M, glow)
{
    var r = M.r;
    var n = Math.min(SPH.length, cf.kalite);
    var cloud = ptype("cloud");
    var i;

    // yuzey: her tick farkli bir dilim (donen yuzey hissi)
    var off = (M.t * 7) % SPH.length;

    for (i = 0; i < n; i++)
    {
        var s = SPH[(off + i * Math.floor(SPH.length / n)) % SPH.length];
        var wob = M.t * 0.07;
        var cx = Math.cos(wob), sx = Math.sin(wob);
        var px = s[0] * cx - s[2] * sx, pz = s[0] * sx + s[2] * cx;

        w.spawnParticles(cloud, true, M.x + px * r, M.y + s[1] * r, M.z + pz * r, 1, 0, 0, 0, 0);
    }

    // parlak benekler ve koyu kraterler
    if (M.t % 2 === 0)
    {
        for (i = 0; i < 3; i++)
        {
            var q = SPH[(M.t * 13 + i * 31) % SPH.length];

            w.spawnParticles(ptype("endRod"), true, M.x + q[0] * r, M.y + q[1] * r, M.z + q[2] * r, 1, 0, 0, 0, 0);
        }

        var k = SPH[(M.t * 5) % SPH.length];

        w.spawnParticles(ptype("smoke"), true, M.x + k[0] * r, M.y + k[1] * r, M.z + k[2] * r, 2, 0.15, 0.15, 0.15, 0);
    }

    // hacim (ic yogunluk)
    if (M.t % 3 === 0) w.spawnParticles(cloud, true, M.x, M.y, M.z, 8, r * 0.45, r * 0.45, r * 0.45, 0);

    if (glow) w.spawnParticles(ptype("endRod"), true, M.x, M.y, M.z, 6, r * 0.8, r * 0.8, r * 0.8, 0.02);
}

function ring(w, cx, cy, cz, radius, n, type)
{
    var pt = ptype(type);

    for (var i = 0; i < n; i++)
    {
        var a = (i / n) * Math.PI * 2;

        w.spawnParticles(pt, true, cx + Math.cos(a) * radius, cy, cz + Math.sin(a) * radius, 1, 0, 0.1, 0, 0.02);
    }
}

function snd(w, id, x, y, z, vol, pitch)
{
    try { w.playSound(id, x, y, z, vol, pitch); }
    catch (e) {}
}

// ---------------------------------------------------------------- hasar / carpma
function livingOk(e, cf)
{
    try
    {
        if (e.isLivingBase && !e.isLivingBase()) return false;
        if (!cf.oyuncular && e.isPlayer()) return false;

        return true;
    }
    catch (err) { return false; }
}

function impact(c, cf, M, pl, P, directEntity)
{
    var w = pl.getWorld();
    var uid = M.uid;
    var list = w.getEntities(P.x, P.y, P.z, cf.brad);
    var hit = 0;
    var i;

    // vanilla patlama (ses, parcacik, istege bagli arazi hasari)
    if (cf.patlama > 0)
    {
        try { w.explode(pl, P.x, P.y, P.z, cf.patlama, false, cf.arazi); }
        catch (e) {}
    }

    for (i = 0; i < list.size(); i++)
    {
        var e = list.get(i);

        if (String(e.getUniqueId()) === uid || !livingOk(e, cf)) continue;

        var ep = e.getPosition();
        var dx = ep.x - P.x, dy = ep.y + 1 - P.y, dz = ep.z - P.z;
        var d = Math.sqrt(dx * dx + dy * dy + dz * dz);
        var f = clamp(1 - d / cf.brad, 0, 1);
        var direct = directEntity && String(e.getUniqueId()) === String(directEntity.getUniqueId());
        var dmg = direct ? cf.hasar : cf.hasar * (0.25 + 0.5 * f);

        if (cf.hasar > 0)
        {
            try { e.damageAs(pl, dmg); } catch (e1) { try { e.damage(dmg); } catch (e2) {} }
        }

        var hd = Math.sqrt(dx * dx + dz * dz) || 1;
        var k = 0.6 + 2.4 * f;

        try { e.setMotion(dx / hd * k, 0.5 + 1.0 * f, dz / hd * k); } catch (e3) {}

        hit++;
    }

    // gorsel: kor edici patlama ve duman
    w.spawnParticles(ptype("hugeexplosion"), true, P.x, P.y, P.z, 3, 1.5, 1.0, 1.5, 0);
    w.spawnParticles(ptype("largeexplode"), true, P.x, P.y, P.z, 12, cf.brad * 0.25, 1.5, cf.brad * 0.25, 0);
    w.spawnParticles(ptype("largesmoke"), true, P.x, P.y + 1, P.z, 90, cf.brad * 0.3, 2.0, cf.brad * 0.3, 0.05);
    w.spawnParticles(ptype("cloud"), true, P.x, P.y + 1, P.z, 80, cf.brad * 0.3, 1.5, cf.brad * 0.3, 0.2);

    snd(w, "minecraft:entity.generic.explode", P.x, P.y, P.z, 4.0, 0.5);
    snd(w, "minecraft:entity.generic.explode", P.x, P.y, P.z, 4.0, 0.8);
    snd(w, "minecraft:entity.lightning.thunder", P.x, P.y, P.z, 4.0, 0.6);

    return hit;
}

// ---------------------------------------------------------------- ay yasam dongusu
function findEntity(c, w, uid, near)
{
    try
    {
        var e = c.getServer().getEntity(uid);

        if (e) return e;
    }
    catch (err) {}

    try
    {
        var list = w.getEntities(near.x, near.y, near.z, 50);

        for (var i = 0; i < list.size(); i++)
        {
            if (String(list.get(i).getUniqueId()) === uid) return list.get(i);
        }
    }
    catch (err2) {}

    return null;
}

function summon(c, pl)
{
    var st = S(c);
    var cf = cfgGet(st);
    var uid = String(pl.getUniqueId());

    if (!isAuth(cf, String(pl.getName()))) return res(false, "Bu g\u00fcce eri\u015fimin yok. (Ad\u0131n: " + pl.getName() + ")");
    if (moonGet(uid)) return res(false, "Zaten bir ay\u0131n var.");

    var left = cdLeft(uid);

    if (left > 0) return res(false, "G\u00fc\u00e7 dinleniyor: " + left + " sn.");

    var H = holdPoint(pl, cf);
    var d = dirOf(pl);
    var M = {
        uid: uid, n: String(pl.getName()), ph: "pull", t: 0, bt: 0,
        x: H.x + d.x * 35, y: H.y + 95, z: H.z + d.z * 35, r: cf.boyut * 0.3,
        sx: H.x + d.x * 35, sy: H.y + 95, sz: H.z + d.z * 35,
        dx: 0, dy: -1, dz: 0, tx: 0, ty: 0, tz: 0, tu: "", px: 0, py: 0, pz: 0
    };
    var a = actGet();

    a.push(uid);
    actSet(a);
    moonSet(M);

    var w = pl.getWorld(), p = pl.getPosition();

    snd(w, "minecraft:entity.lightning.thunder", p.x, p.y, p.z, 3.0, 0.5);
    snd(w, "minecraft:entity.wither.spawn", p.x, p.y, p.z, 0.8, 0.5);
    abar(pl, mappet.style("light_purple", "bold") + "AY \u00c7A\u011eRILIYOR...");
    ensureTick(c);

    return res(true, "Ay g\u00f6kten iniyor...");
}

function throwMoon(c, pl)
{
    var st = S(c);
    var cf = cfgGet(st);
    var uid = String(pl.getUniqueId());
    var M = moonGet(uid);

    if (!M) return res(false, "Elinde ay yok. \u00d6nce ay\u0131 \u00e7a\u011f\u0131r.");
    if (M.ph !== "hold") return res(false, M.ph === "pull" ? "Ay hen\u00fcz inmedi, bekle." : "Ay zaten f\u0131rlat\u0131ld\u0131.");

    var a = aimAt(pl, cf);
    var dx = a.x - M.x, dy = a.y - M.y, dz = a.z - M.z;
    var len = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1;

    M.ph = "fly";
    M.t = 0;
    M.dx = dx / len;
    M.dy = dy / len;
    M.dz = dz / len;
    M.tx = a.x;
    M.ty = a.y;
    M.tz = a.z;
    M.tu = a.e ? String(a.e.getUniqueId()) : "";
    M.kind = a.kind;
    moonSet(M);

    mappet.set(NS + "cd." + uid, nowMs() + cf.cd * 1000);

    var w = pl.getWorld(), p = pl.getPosition();

    snd(w, "minecraft:entity.generic.explode", p.x, p.y, p.z, 1.5, 0.5);
    snd(w, "minecraft:entity.enderdragon.growl", p.x, p.y, p.z, 1.5, 0.6);

    try { pl.swingArm(); } catch (e) {}

    abar(pl, mappet.style("gold", "bold") + "AY FIRLATILDI!");
    ensureTick(c);

    return res(true, a.kind === "entity" ? "Ay hedefe kilitlendi ve f\u0131rlat\u0131ld\u0131!" : "Ay f\u0131rlat\u0131ld\u0131!");
}

function cancelMoon(c, pl)
{
    var uid = String(pl.getUniqueId());
    var M = moonGet(uid);

    if (!M) return res(false, "Da\u011f\u0131t\u0131lacak ay yok.");

    if (M.ph === "fly" || M.ph === "boom") return res(false, "Ay zaten f\u0131rlat\u0131ld\u0131.");

    M.ph = "fade";
    M.t = 0;
    moonSet(M);
    mappet.set(NS + "cd." + uid, nowMs() + 4000);

    return res(true, "Ay da\u011f\u0131l\u0131yor.");
}

// Bir ayi bir tick ilerletir. Dondurdugu deger: true = devam, false = bitti
function stepMoon(c, cf, M, pl)
{
    var w = pl.getWorld();
    var i;

    if (M.ph === "pull")
    {
        M.t++;

        var f = ease(M.t / cf.cekme);
        var H = holdPoint(pl, cf);

        M.x = M.sx + (H.x - M.sx) * f;
        M.y = M.sy + (H.y - M.sy) * f;
        M.z = M.sz + (H.z - M.sz) * f;
        M.r = cf.boyut * (0.3 + 0.7 * f);
        drawMoon(w, cf, M, f > 0.5);

        if (M.t % 14 === 0) snd(w, "minecraft:entity.wither.ambient", M.x, M.y, M.z, 3.0, 0.5);

        if (M.t >= cf.cekme)
        {
            var p = pl.getPosition();

            M.ph = "hold";
            M.t = 0;
            ring(w, p.x, p.y + 0.3, p.z, 3, 24, "cloud");
            ring(w, p.x, p.y + 0.3, p.z, 5, 32, "smoke");
            snd(w, "minecraft:block.anvil.land", p.x, p.y, p.z, 1.5, 0.5);
            abar(pl, mappet.style("light_purple", "bold") + "AY EL\u0130NDE  \u2022  tekrar bas: FIRLAT");
        }

        return true;
    }

    if (M.ph === "hold")
    {
        var H2 = holdPoint(pl, cf);

        M.x += (H2.x - M.x) * 0.4;
        M.y += (H2.y - M.y) * 0.4;
        M.z += (H2.z - M.z) * 0.4;
        M.r = cf.boyut;
        M.t++;
        drawMoon(w, cf, M, true);

        if (M.t % 4 === 0)
        {
            var a = aimAt(pl, cf);

            try { w.spawnParticles(pl, ptype("flame"), true, a.x, a.y + 0.3, a.z, 5, 0.25, 0.25, 0.25, 0.01); } catch (e) {}
        }

        if (M.t % 20 === 0)
        {
            var left = Math.max(0, cf.tutmaSn - Math.floor(M.t / 20));

            abar(pl, mappet.style("light_purple", "bold") + "AY EL\u0130NDE  \u2022  " + left + " sn  \u2022  tekrar bas: FIRLAT");
        }

        if (M.t >= cf.tutmaSn * 20)
        {
            M.ph = "fade";
            M.t = 0;
            mappet.set(NS + "cd." + M.uid, nowMs() + 4000);
        }

        return true;
    }

    if (M.ph === "fade")
    {
        M.t++;
        M.r = cf.boyut * Math.max(0.05, 1 - M.t / 24);
        drawMoon(w, cf, M, false);
        w.spawnParticles(ptype("largesmoke"), true, M.x, M.y, M.z, 10, M.r * 0.6, M.r * 0.6, M.r * 0.6, 0.05);

        return M.t < 24;
    }

    if (M.ph === "fly")
    {
        M.t++;

        var s = Math.min(cf.hiz, 0.9 + M.t * 0.14);
        var tgt = M.tu ? findEntity(c, w, M.tu, {x: M.x, y: M.y, z: M.z}) : null;

        if (tgt)
        {
            var tp = tgt.getPosition();

            M.tx = tp.x;
            M.ty = tp.y + 1;
            M.tz = tp.z;

            var nx = M.tx - M.x, ny = M.ty - M.y, nz = M.tz - M.z;
            var nl = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;

            M.dx += (nx / nl - M.dx) * cf.yon;
            M.dy += (ny / nl - M.dy) * cf.yon;
            M.dz += (nz / nl - M.dz) * cf.yon;

            var dl = Math.sqrt(M.dx * M.dx + M.dy * M.dy + M.dz * M.dz) || 1;

            M.dx /= dl;
            M.dy /= dl;
            M.dz /= dl;
        }

        M.x += M.dx * s;
        M.y += M.dy * s;
        M.z += M.dz * s;
        M.r = cf.boyut;
        drawMoon(w, cf, M, true);
        w.spawnParticles(ptype("flame"), true, M.x - M.dx * M.r, M.y - M.dy * M.r, M.z - M.dz * M.r, 25, M.r * 0.5, M.r * 0.5, M.r * 0.5, 0.06);
        w.spawnParticles(ptype("largesmoke"), true, M.x - M.dx * M.r * 1.5, M.y - M.dy * M.r * 1.5, M.z - M.dz * M.r * 1.5, 18, M.r * 0.5, M.r * 0.5, M.r * 0.5, 0.03);

        if (M.t % 6 === 0) snd(w, "minecraft:entity.generic.explode", M.x, M.y, M.z, 1.2, 0.5);

        // carpma kontrolleri
        var P = null, direct = null;
        var dxT = M.tx - M.x, dyT = M.ty - M.y, dzT = M.tz - M.z;
        var dT = Math.sqrt(dxT * dxT + dyT * dyT + dzT * dzT);
        var list = w.getEntities(M.x, M.y, M.z, M.r + 2);

        for (i = 0; i < list.size(); i++)
        {
            var e = list.get(i);

            if (String(e.getUniqueId()) === M.uid || !livingOk(e, cf)) continue;

            var ep = e.getPosition();
            var ddx = ep.x - M.x, ddy = ep.y + 1 - M.y, ddz = ep.z - M.z;

            if (Math.sqrt(ddx * ddx + ddy * ddy + ddz * ddz) <= M.r + 1.0)
            {
                direct = e;
                P = {x: M.x, y: M.y, z: M.z};

                break;
            }
        }

        if (!P && dT <= s + 0.8)
        {
            P = {x: M.tx, y: M.ty, z: M.tz};
        }

        if (!P && M.t > 240) P = {x: M.x, y: M.y, z: M.z};

        if (P)
        {
            impact(c, cf, M, pl, P, direct);
            M.ph = "boom";
            M.bt = 0;
            M.px = P.x;
            M.py = P.y;
            M.pz = P.z;
        }

        return true;
    }

    if (M.ph === "boom")
    {
        M.bt++;

        var rr = 2 + M.bt * 1.1;

        ring(w, M.px, M.py + 0.4, M.pz, rr, 40, "explode");

        if (M.bt % 3 === 0) ring(w, M.px, M.py + 0.2, M.pz, rr * 0.7, 28, "cloud");

        return rr < cf.brad + 3;
    }

    return false;
}

function tick(c)
{
    var act = actGet();

    if (act.length === 0) return;

    var st = S(c);
    var cf = cfgGet(st);

    mappet.set(NS + "beat", nowMs());

    for (var i = 0; i < act.length; i++)
    {
        var M = moonGet(act[i]);

        if (!M) { moonDel(act[i]); continue; }

        var pl = onlineByUid(c, act[i]);

        if (!pl) { moonDel(act[i]); continue; }

        var keep = false;

        try
        {
            keep = stepMoon(c, cf, M, pl);
        }
        catch (err)
        {
            mappet.getLogger().error("AY ad\u0131m hatas\u0131: " + err);
        }

        if (keep) moonSet(M);
        else moonDel(act[i]);
    }

    c.scheduleScript("tick", 1);
}

// ---------------------------------------------------------------- giris noktalari
function yetki(c, p)
{
    var cf = cfgGet(S(c));

    if (isAuth(cf, String(p.getName()))) return true;

    p.send("\u00a7c[HATA] Bu g\u00fcce eri\u015fimin yok! (Ad\u0131n: " + p.getName() + ")");

    return false;
}

function say(p, r) { p.send((r.ok ? "\u00a7d" : "\u00a7c") + "[Ay] " + r.text); }

function main(c)
{
    var p = c.getSubject();

    if (!yetki(c, p)) return;

    var M = moonGet(String(p.getUniqueId()));

    if (!M) { var r = summon(c, p); if (!r.ok) say(p, r); return; }

    if (M.ph === "hold") { var r2 = throwMoon(c, p); if (!r2.ok) say(p, r2); return; }

    if (M.ph === "pull") abar(p, mappet.style("light_purple") + "Ay iniyor, birazdan f\u0131rlatabilirsin...");
}

function cagir(c) { var p = c.getSubject(); if (yetki(c, p)) { var r = summon(c, p); if (!r.ok) say(p, r); } }
function firlat(c) { var p = c.getSubject(); if (yetki(c, p)) { var r = throwMoon(c, p); if (!r.ok) say(p, r); } }
function iptal(c) { var p = c.getSubject(); if (yetki(c, p)) say(p, cancelMoon(c, p)); }
function boot(c) { if (actGet().length > 0) ensureTick(c); }

// ---------------------------------------------------------------- GUI yardimcilari
var CW = 384;                      // icerik satir genisligi
var BTN = {ok: 0x2e9e5b, bad: 0xc0392b, neu: 0x2a3a4a, gold: 0xb8860b, blue: 0x2d6cdf, dis: 0x3a3f47, purple: 0x7b4bb8};

function head(col, text) { return col.label(text).h(14).color(0xffc857); }

function line(col, text, color, h)
{
    return col.label(String(text)).h(h || 12).color(color === undefined ? 0xcfd8dc : color);
}

function gap(col, h) { col.label("").h(h || 4); }

function card(col, lines, bg)
{
    for (var i = 0; i < lines.length; i++)
    {
        col.label(String(lines[i][0])).h(12).color(lines[i][1] === undefined ? 0xcfd8dc : lines[i][1]).background(bg === undefined ? C(0x55, 0x14202c) : bg);
    }
}

function btn(b, text, id, color, w, h)
{
    var x = b.button(text).id(id).h(h || 18).background(color === undefined ? BTN.neu : color);

    if (w) x.w(w);

    return x;
}

function chips(col, X, key, opts, cur)
{
    var r = col.row(2);

    r.getCurrent().h(16);

    for (var i = 0; i < opts.length; i++)
    {
        r.button(opts[i][1]).id("flt." + key + "." + opts[i][0]).h(16).background(cur === opts[i][0] ? BTN.blue : 0x22303d);
    }
}

function subTabs(col, X, key, opts, cur)
{
    var r = col.row(3);

    r.getCurrent().h(18);

    for (var i = 0; i < opts.length; i++)
    {
        r.button(opts[i][1]).id("sub." + key + "." + opts[i][0]).h(18).background(cur === opts[i][0] ? BTN.gold : 0x22303d);
    }
}

function bar(col, pct, color, w)
{
    w = w || CW;

    var f = Math.max(1, Math.round(w * clamp(pct, 0, 1)));
    var r = col.row(0);

    r.getCurrent().h(7);
    r.label("").w(f).h(7).background(C(0xff, color));

    if (w - f > 1) r.label("").w(w - f).h(7).background(C(0x55, 0xffffff));
}

function stats(col, items)
{
    var r = col.row(4);

    r.getCurrent().h(28);

    for (var i = 0; i < items.length; i++)
    {
        var k = r.column(0);

        k.label(items[i][0]).h(12).color(0x90a4ae).background(C(0x66, 0x14202c)).labelAnchor(0.5, 0.5);
        k.label(String(items[i][1])).h(16).color(items[i][2]).background(C(0x66, 0x14202c)).labelAnchor(0.5, 0.5);
    }
}

// Liste satiri: [ikon] [iki satir bilgi] [sag deger] [butonlar]
function entry(col, o)
{
    var h = o.h || 26;
    var half = Math.floor(h / 2);
    var bg = o.bg === undefined ? C(0x55, 0x14202c) : o.bg;
    var rw = o.r1 !== undefined ? (o.rw || 78) : 0;
    var bw = 0;

    if (o.btn)
    {
        for (var i = 0; i < o.btn.length; i++) bw += (o.btn[i][3] || 60) + 2;
    }

    var iw = CW - (o.item ? 28 : 0) - (rw ? rw + 4 : 0) - (bw ? bw + 4 : 0);
    var row = col.row(4);

    row.getCurrent().h(h);

    if (o.item) row.item(o.item).wh(24, 24).enabled(false);

    var info = row.column(0);

    info.getCurrent().w(iw);
    info.label(String(o.t1)).h(half).color(o.c1 === undefined ? 0xffffff : o.c1).background(bg);
    info.label(String(o.t2 === undefined ? "" : o.t2)).h(h - half).color(o.c2 === undefined ? 0x90a4ae : o.c2).background(bg);

    if (rw)
    {
        var rc = row.column(0);

        rc.getCurrent().w(rw);
        rc.label(String(o.r1)).h(half).color(o.rc === undefined ? 0x69f0ae : o.rc).background(bg).labelAnchor(0.5, 0.5);
        rc.label(String(o.r2 === undefined ? "" : o.r2)).h(h - half).color(o.rc2 === undefined ? 0x80cbc4 : o.rc2).background(bg).labelAnchor(0.5, 0.5);
    }

    if (bw)
    {
        var br = row.row(2);

        br.getCurrent().w(bw);

        for (var j = 0; j < o.btn.length; j++)
        {
            var b = o.btn[j];
            var x = br.button(b[0]).id(b[1]).h(h).background(b[2] === undefined ? BTN.neu : b[2]);

            if (b[3]) x.w(b[3]);
            if (b[4]) x.enabled(false);
        }
    }
}

function prange(X, key, total, per)
{
    var pages = Math.max(1, Math.ceil(total / per));
    var cur = clamp(X.v.pn[key] || 0, 0, pages - 1);

    X.v.pn[key] = cur;

    return {from: cur * per, to: Math.min(total, cur * per + per), pages: pages, cur: cur, total: total};
}

function pager(col, key, r)
{
    if (r.pages <= 1) return;

    var pg = col.row(4);

    pg.getCurrent().h(16);
    pg.button("<").id("pg." + key + ".p").w(30).h(16).background(BTN.neu);
    pg.label("Sayfa " + (r.cur + 1) + " / " + r.pages + "   \u2022   " + r.total + " kay\u0131t").h(16).color(0x90a4ae).labelAnchor(0.5, 0.5);
    pg.button(">").id("pg." + key + ".n").w(30).h(16).background(BTN.neu);
}

function input(col, X, id, tip, maxLen)
{
    X.cur.push(id);

    var t = col.textbox(inp(X, id)).id("in." + id).h(16).tooltip(tip);

    if (maxLen) t.maxLength(maxLen);

    return t;
}

function area(col, X, id, tip, h)
{
    X.cur.push(id);

    return col.textarea(inp(X, id)).id("in." + id).h(h || 44).tooltip(tip);
}

function slider(col, X, id, label, min, max, def)
{
    X.cur.push(id);

    var cur = X.v["in"][id];

    cur = (cur === undefined) ? def : clamp(Math.round(Number(cur)), min, max);

    var r = col.row(4);

    r.getCurrent().h(16);
    r.label(label).w(110).h(16).color(0xb0bec5);
    r.trackpad(cur).id("in." + id).limit(min, max, true).h(16);
}

function numIn(X, id, def)
{
    var n = X.v["in"][id];

    return (n === undefined) ? def : Math.round(Number(n));
}


CW = 464;
BTN.blue = 0x5b3fb8;
BTN.gold = 0xa8841a;
BTN.neu = 0x262236;
BTN.ok = 0x2e8b57;

// ---------------------------------------------------------------- ekran durumu
function getView(name)
{
    var v = {pg: "power", f: {}, pn: {}, "in": {}, cur: [], msg: "", mok: 1};
    var raw = mappet.get(NS + "v." + name);

    if (raw !== null && raw !== undefined && String(raw).length > 0)
    {
        try
        {
            var o = JSON.parse(String(raw));

            for (var k in o) v[k] = o[k];
        }
        catch (e) {}
    }

    return v;
}

function setView(name, v) { mappet.set(NS + "v." + name, JSON.stringify(v)); }

function makeX(c, p)
{
    var st = S(c);
    var X = {c: c, p: p, st: st, uid: String(p.getUniqueId()), name: String(p.getName()), cur: []};

    X.cf = cfgGet(st);
    X.v = getView(X.name);

    return X;
}

function flt(X, key, def) { return X.v.f[key] || def; }
function inp(X, id) { var s = X.v["in"][id]; return (s === undefined || s === null) ? "" : String(s); }
function clearIn(X, ids) { for (var i = 0; i < ids.length; i++) delete X.v["in"][ids[i]]; }

function toast(X, r)
{
    X.v.msg = r.text;
    X.v.mok = r.ok ? 1 : 0;

    try
    {
        var pos = X.p.getPosition();

        X.p.playSound(r.ok ? "minecraft:entity.player.levelup" : "minecraft:entity.villager.no", pos.x, pos.y, pos.z, 1.0, r.ok ? 1.3 : 1.0);
    }
    catch (e) {}
}

// ---------------------------------------------------------------- ay (piksel sanati)
var ART = [
    "....XXXXXX....",
    "..XXXXXXXXXX..",
    ".XXXXCXXXXXXX.",
    ".XXXXXXXXXCXX.",
    "XXXXXXXXXXXXXX",
    "XXCCXXXXXXXXXX",
    "XXCCXXXXXXCXXX",
    "XXXXXXXXXXXXXX",
    "XXXXXXCXXXXXXX",
    ".XXXXXXXXXXXX.",
    ".XXXXXXXXCXXX.",
    "..XXXXXXXXXX..",
    "....XXXXXX...."
];

function drawMoonArt(g, x, y, s, a)
{
    for (var r = 0; r < ART.length; r++)
    {
        for (var k = 0; k < ART[r].length; k++)
        {
            var ch = ART[r].charAt(k);

            if (ch === ".") continue;

            var col = ch === "C" ? 0x9aa0b4 : ((r < 4 && k < 7) ? 0xf2f4fa : 0xd5d9e6);

            g.rect(x + k * s, y + r * s, s, s, C(a, col));
        }
    }
}

var TABS = [
    {id: "power", n: "G\u00fc\u00e7"},
    {id: "set", n: "Ayarlar"},
    {id: "guide", n: "Rehber"}
];

var PHASE = {pull: "Ay g\u00f6kten iniyor...", hold: "Ay elinde", fly: "Ay f\u0131rlat\u0131ld\u0131!", boom: "Ay \u00e7arpt\u0131", fade: "Ay da\u011f\u0131l\u0131yor"};

// ---------------------------------------------------------------- cizim
function render(c, p)
{
    var X = makeX(c, p);
    var v = X.v;
    var PW = 500, PH = 296;
    var M = moonGet(X.uid);
    var ui = mappet.createUI(c, "handler").background();
    var g = ui.graphics().rxy(0.5, 0.5).wh(PW, PH).anchor(0.5);

    g.shadow(4, 4, PW - 8, PH - 8, C(0xaa, 0x000000), C(0x00, 0x000000), 12);
    g.rect(0, 0, PW, PH, C(0xf6, 0x0a0817));
    g.gradient(0, 0, PW, 34, C(0xff, 0x2d1a63), C(0xf6, 0x0a0817));
    g.rect(0, 34, PW, 1, C(0xff, 0xffc857));
    g.rect(0, 35, PW, 1, C(0x40, 0xffc857));
    g.rect(0, 0, 3, PH, C(0xff, 0x8e6bff));
    g.rect(PW - 3, 0, 3, PH, C(0x70, 0x8e6bff));
    drawMoonArt(g, PW - 200, 80, 12, 0x13);
    drawMoonArt(g, 12, 6, 2, 0xff);
    g.text("AY FIRLATMA", 46, 8, 0xffffff);
    g.text("Thanos'un G\u00fcc\u00fc  \u2022  g\u00f6kten ay\u0131 \u00e7ek, f\u0131rlat", 46, 20, 0xb8a6ff);
    g.text(M ? PHASE[M.ph] : "haz\u0131r", PW - 14, 14, M ? 0xffc857 : 0x69f0ae, 1, 0);
    g.rect(12, PH - 24, PW - 24, 1, C(0x30, 0xffffff));
    g.text("Evrenin yar\u0131s\u0131 ... bir ay\u0131n alt\u0131nda kal\u0131r.", PW / 2, PH - 15, 0x4a4466, 0.5, 0);

    var tabs = ui.row(3);

    tabs.getCurrent().rx(0.5).ry(0.5, -PH / 2 + 40).wh(PW - 24, 18).anchor(0.5, 0);

    for (var i = 0; i < TABS.length; i++)
    {
        tabs.button(TABS[i].n).id("nav." + TABS[i].id).h(18).background(v.pg === TABS[i].id ? BTN.blue : 0x211c36);
    }

    var col = ui.column(3, 4);

    col.getCurrent().scroll().rx(0.5).ry(0.5, -PH / 2 + 64).wh(PW - 24, PH - 92).anchor(0.5, 0);

    try
    {
        PAGE_FN[v.pg](X, col);
    }
    catch (err)
    {
        mappet.getLogger().error("AY sayfa hatas\u0131 (" + v.pg + "): " + err);
        line(col, "Bu sayfa y\u00fcklenirken bir hata olu\u015ftu: " + err, 0xff8a80);
    }

    if (v.msg && String(v.msg).length > 0)
    {
        ui.label(v.msg).rx(0.5).ry(0.5, PH / 2 - 21).wh(PW - 24, 16).anchor(0.5, 0)
          .color(v.mok ? 0x69f0ae : 0xff8a80)
          .background(v.mok ? C(0xf0, 0x0b3d2b) : C(0xf0, 0x5a1414))
          .labelAnchor(0.5, 0.5);
    }

    v.msg = "";
    v.cur = X.cur;

    setView(X.name, v);
    p.openUI(ui);
}

function textBlock(col, text, color, bg)
{
    return col.text(text).h(Math.max(16, 12 * Math.ceil(text.length / 76) + 4)).color(color, false).background(bg === undefined ? C(0x44, 0x1c1840) : bg);
}

// ---------------------------------------------------------------- sayfalar
function page_power(X, col)
{
    var cf = X.cf;
    var M = moonGet(X.uid);
    var cd = cdLeft(X.uid);

    head(col, "G\u00fc\u00e7 Paneli");

    card(col, [
        ["Durum:  " + (M ? PHASE[M.ph] : (cd > 0 ? "G\u00fc\u00e7 dinleniyor" : "Haz\u0131r")), M ? 0xffc857 : (cd > 0 ? 0xff8a80 : 0x69f0ae)],
        [M && M.ph === "hold" ? "Ay\u0131 tutuyorsun. Birini ya da bir yeri hedefle ve FIRLAT." : "Ay\u0131 \u00e7a\u011f\u0131r, elinde tut, sonra f\u0131rlat.", 0xb8a6ff]
    ], C(0x66, 0x2d1a63));

    if (M && M.ph === "hold") bar(col, 1 - M.t / (cf.tutmaSn * 20), 0xb8a6ff);

    stats(col, [
        ["Bekleme", cd > 0 ? cd + " sn" : "HAZIR", cd > 0 ? 0xff8a80 : 0x69f0ae],
        ["Hasar", cf.hasar, 0xffc857],
        ["Patlama yar\u0131\u00e7ap\u0131", cf.brad + " blok", 0x81d4fa],
        ["Ay boyutu", cf.boyut, 0xb8a6ff]
    ]);

    var r = col.row(3);

    r.getCurrent().h(28);
    r.button("AYI \u00c7A\u011eIR").id("ay.summon").h(28).background(!M && cd === 0 ? 0x5b3fb8 : 0x2a2a33).enabled(!M && cd === 0);
    r.button("FIRLAT!").id("ay.throw").h(28).background(M && M.ph === "hold" ? 0xc2410c : 0x2a2a33).enabled(!!M && M.ph === "hold");
    r.button("Da\u011f\u0131t").id("ay.cancel").w(70).h(28).background(M && (M.ph === "hold" || M.ph === "pull") ? 0x555a6a : 0x2a2a33).enabled(!!M && (M.ph === "hold" || M.ph === "pull"));

    line(col, "\u00c7a\u011f\u0131r / F\u0131rlat sonras\u0131 panel kapan\u0131r. H\u0131zl\u0131 kullan\u0131m i\u00e7in 'main' fonksiyonunu bir tu\u015fa ba\u011fla: ilk bas\u0131\u015f \u00e7a\u011f\u0131r\u0131r, ikincisi f\u0131rlat\u0131r.", 0x78809c, 11);
}

function page_set(X, col)
{
    var cf = X.cf;
    var i;

    head(col, "Ayarlar");

    slider(col, X, "n_boyut", "Ay boyutu (blok)", 2, 8, cf.boyut);
    slider(col, X, "n_tutma", "Tutma s\u00fcresi (sn)", 5, 60, cf.tutmaSn);
    slider(col, X, "n_cekme", "G\u00f6kten inme (tick)", 20, 200, cf.cekme);
    slider(col, X, "n_hiz", "F\u0131rlatma h\u0131z\u0131", 1, 6, Math.round(cf.hiz));
    slider(col, X, "n_yon", "Hedef takibi (%)", 0, 50, Math.round(cf.yon * 100));
    slider(col, X, "n_patlama", "Patlama g\u00fcc\u00fc", 0, 15, cf.patlama);
    slider(col, X, "n_brad", "Hasar yar\u0131\u00e7ap\u0131", 4, 30, cf.brad);
    slider(col, X, "n_hasar", "Hasar", 0, 2000, cf.hasar);
    slider(col, X, "n_menzil", "Hedef menzili", 30, 300, cf.menzil);
    slider(col, X, "n_cd", "Bekleme (sn)", 0, 120, cf.cd);

    chips(col, X, "arazi", [["0", "Arazi hasar\u0131: Kapal\u0131"], ["1", "Arazi hasar\u0131: A\u00e7\u0131k"]], flt(X, "arazi", cf.arazi ? "1" : "0"));
    chips(col, X, "oyun", [["1", "Oyunculara hasar: Evet"], ["0", "Hay\u0131r"]], flt(X, "oyun", cf.oyuncular ? "1" : "0"));
    chips(col, X, "kal", [["12", "D\u00fc\u015f\u00fck"], ["24", "Orta"], ["48", "Y\u00fcksek"]], flt(X, "kal", String(cf.kalite)));

    var b = col.row(3);

    b.getCurrent().h(18);
    btn(b, "Ayarlar\u0131 Kaydet", "cf.save", BTN.ok);
    btn(b, "Varsay\u0131lana D\u00f6n", "cf.reset", BTN.neu);

    head(col, "Yetkililer  (bo\u015fsa herkes kullanabilir)");

    if (cf.auth.length === 0) line(col, "Liste bo\u015f: scripti \u00e7al\u0131\u015ft\u0131ran herkes kullan\u0131r.", 0x78809c, 11);

    for (i = 0; i < cf.auth.length; i++)
    {
        entry(col, {t1: cf.auth[i], c1: 0xffc857, t2: X.c.getServer().getPlayer(String(cf.auth[i])) ? "\u00e7evrimi\u00e7i" : "\u00e7evrimd\u0131\u015f\u0131", h: 22,
                    btn: [["Kald\u0131r", "cf.del." + i, BTN.bad, 52]]});
    }

    var r = col.row(3);

    r.getCurrent().h(16);
    X.cur.push("aname");
    r.textbox(inp(X, "aname")).id("in.aname").h(16).tooltip("Yetki verilecek oyuncu ad\u0131").maxLength(24);
    btn(r, "Ekle", "cf.add", BTN.ok, 50, 16);
}

function page_guide(X, col)
{
    head(col, "Rehber");

    textBlock(col, "Thanos gibi g\u00f6kten dev bir ay \u00e7ek, elinde tut ve kar\u015f\u0131ndakine f\u0131rlat. \u00c7arp\u0131nca dev patlama, \u015fok dalgas\u0131, hasar ve savrulma olur.", 0xe8e0ff, C(0x55, 0x2d1a63));

    head(col, "Kullan\u0131m");
    textBlock(col, "1) 'main' fonksiyonunu bir TU\u015eA ba\u011fla. \u0130lk bas\u0131\u015f ay\u0131 \u00c7A\u011eIRIR: ay g\u00f6ky\u00fcz\u00fcnde belirir, b\u00fcy\u00fcyerek iner ve ba\u015f\u0131n\u0131n \u00fcst\u00fcnde durur.", 0xcfd8dc);
    textBlock(col, "2) Ay\u0131 tutarken bakt\u0131\u011f\u0131n yerde alevli bir hedef i\u015fareti g\u00f6r\u00fcrs\u00fcn. Bir oyuncuya ya da varl\u0131\u011fa bakarsan ay ona K\u0130L\u0130TLEN\u0130R.", 0xcfd8dc);
    textBlock(col, "3) Tu\u015fa tekrar bas: ay FIRLATILIR. Kilitlendi\u011fi hedefi hafif\u00e7e takip eder, \u00e7arp\u0131nca patlar.", 0xcfd8dc);
    textBlock(col, "\u0130stersen 'cagir', 'firlat' ve 'iptal' fonksiyonlar\u0131n\u0131 ayr\u0131 tu\u015flara ba\u011flayabilirsin.", 0xcfd8dc);

    head(col, "G\u00fcvenlik ve ayarlar");
    textBlock(col, "Ay, par\u00e7ac\u0131klardan olu\u015fur; d\u00fcnyaya blok koymaz. Arazi hasar\u0131 varsay\u0131lan KAPALIDIR, Ayarlar'dan a\u00e7abilirsin. Hasar, yar\u0131\u00e7ap, h\u0131z ve kalite ayarlanabilir.", 0xcfd8dc);
    textBlock(col, "\u00c7ok oyuncu varsa ya da sunucu yava\u015fl\u0131yorsa 'Kalite'yi D\u00fc\u015f\u00fck yap: ay y\u00fczeyi daha az par\u00e7ac\u0131kla \u00e7izilir.", 0xcfd8dc);

    head(col, "Sorun giderme");
    textBlock(col, "Ay g\u00f6r\u00fcnm\u00fcyorsa par\u00e7ac\u0131k mesafesini kontrol et; ay \u00e7ok y\u00fcksekte ba\u015flar ve sana do\u011fru iner. \u00c7arpma olmuyorsa hedef menzilini art\u0131r.", 0xcfd8dc);
}

// ---------------------------------------------------------------- islemler
function act_nav(X, a) { X.v.pg = a[1]; }
function act_flt(X, a) { X.v.f[a[1]] = a[2]; X.v.pn[a[1]] = 0; }
function act_pg(X, a) { X.v.pn[a[1]] = Math.max(0, (X.v.pn[a[1]] || 0) + (a[2] === "n" ? 1 : -1)); }

function act_ay(X, a)
{
    var r;

    if (a[1] === "summon") r = summon(X.c, X.p);
    else if (a[1] === "throw") r = throwMoon(X.c, X.p);
    else if (a[1] === "cancel") r = cancelMoon(X.c, X.p);
    else return false;

    if (r.ok && a[1] !== "cancel")
    {
        try { X.p.closeUI(); } catch (e) {}

        return false;
    }

    return r;
}

function numIn(X, id, def)
{
    var n = X.v["in"][id];

    return (n === undefined) ? def : Math.round(Number(n));
}

function act_cf(X, a)
{
    if (!isAuth(X.cf, X.name)) return res(false, "Bu i\u015flem i\u00e7in yetkin yok.");

    var st = X.st;
    var o = jget(st, NS + "cfg", {});
    var cf = X.cf;

    if (a[1] === "reset")
    {
        var keep = o.auth;

        o = {};

        if (keep) o.auth = keep;

        jset(st, NS + "cfg", o);
        X.v["in"] = {};

        return res(true, "Ayarlar varsay\u0131lana d\u00f6nd\u00fc.");
    }

    if (a[1] === "add")
    {
        var nm = trim(inp(X, "aname"));

        if (nm.length < 2) return res(false, "Bir oyuncu ad\u0131 yaz.");
        if (cf.auth.length > 0 && isAuth(cf, nm)) return res(false, "Bu oyuncu zaten listede.");

        // liste bos iken ilk ekleme, ekleyeni de listeye alir (kendini kilitlememek icin)
        var list = cf.auth.length === 0 ? [X.name] : cf.auth.slice(0);

        if (!isAuth({auth: list}, nm)) list.push(nm);

        o.auth = list;
        jset(st, NS + "cfg", o);
        clearIn(X, ["aname"]);

        return res(true, nm + " yetkili yap\u0131ld\u0131.");
    }

    if (a[1] === "del")
    {
        var idx = parseInt(a[2], 10);
        var out = [];

        for (var i = 0; i < cf.auth.length; i++)
        {
            if (i !== idx) out.push(cf.auth[i]);
        }

        o.auth = out;
        jset(st, NS + "cfg", o);

        return res(true, "Yetkili kald\u0131r\u0131ld\u0131.");
    }

    if (a[1] === "save")
    {
        o.boyut = clamp(numIn(X, "n_boyut", cf.boyut), 2, 8);
        o.tutmaSn = clamp(numIn(X, "n_tutma", cf.tutmaSn), 5, 60);
        o.cekme = clamp(numIn(X, "n_cekme", cf.cekme), 20, 200);
        o.hiz = clamp(numIn(X, "n_hiz", Math.round(cf.hiz)), 1, 6);
        o.yon = clamp(numIn(X, "n_yon", Math.round(cf.yon * 100)), 0, 50) / 100;
        o.patlama = clamp(numIn(X, "n_patlama", cf.patlama), 0, 15);
        o.brad = clamp(numIn(X, "n_brad", cf.brad), 4, 30);
        o.hasar = clamp(numIn(X, "n_hasar", cf.hasar), 0, 2000);
        o.menzil = clamp(numIn(X, "n_menzil", cf.menzil), 30, 300);
        o.cd = clamp(numIn(X, "n_cd", cf.cd), 0, 120);
        o.arazi = flt(X, "arazi", cf.arazi ? "1" : "0") === "1";
        o.oyuncular = flt(X, "oyun", cf.oyuncular ? "1" : "0") === "1";
        o.kalite = parseInt(flt(X, "kal", String(cf.kalite)), 10);
        jset(st, NS + "cfg", o);

        return res(true, "Ayarlar kaydedildi.");
    }
}

function panel(c)
{
    var p = c.getSubject();

    if (!yetki(c, p)) return;

    render(c, p);
}

function absorb(X)
{
    var cur = X.v.cur || [];

    for (var i = 0; i < cur.length; i++)
    {
        var id = cur[i];

        if (!X.data.has("in." + id)) continue;

        if (id.indexOf("n_") === 0) X.v["in"][id] = X.data.getDouble("in." + id);
        else X.v["in"][id] = String(X.data.getString("in." + id));
    }
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var X = makeX(c, p);

    X.data = ctx.getData();
    X.last = String(ctx.getLast());

    absorb(X);

    var parts = X.last.split(".");
    var verb = parts[0];
    var redraw = true;

    if (verb === "in" || !ACT[verb])
    {
        redraw = false;
    }
    else
    {
        var r;

        try
        {
            r = ACT[verb](X, parts);
        }
        catch (err)
        {
            mappet.getLogger().error("AY i\u015flem hatas\u0131 (" + X.last + "): " + err);
            r = res(false, "\u0130\u015flem s\u0131ras\u0131nda bir hata olu\u015ftu.");
        }

        if (r === false) redraw = false;
        else if (r && r.text !== undefined) toast(X, r);
    }

    setView(X.name, X.v);

    if (redraw) render(c, p);
}

var PAGE_FN = {power: page_power, set: page_set, guide: page_guide};
var ACT = {nav: act_nav, flt: act_flt, pg: act_pg, ay: act_ay, cf: act_cf};