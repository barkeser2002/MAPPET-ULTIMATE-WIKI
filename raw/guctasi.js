// =====================================================================
//  G\u00dc\u00c7 TA\u015eI  -  Thanos'un Mor Ta\u015f\u0131  (Mappet script, server-side)
//  Dosya adi: guc_tasi.js
//
//  G\u00fc\u00e7 Ta\u015f\u0131, evrenin ham g\u00fcc\u00fcd\u00fcr. Bu script 5 g\u00fc\u00e7 verir:
//
//   1) G\u00dc\u00c7 YUMRU\u011eU     : Bakt\u0131\u011f\u0131n varl\u0131\u011fa dev bir yumruk: a\u011f\u0131r hasar ve
//                        savrulma. Kimse yoksa \u00f6n\u00fcndekileri \u015fok dalgas\u0131yla itersin.
//   2) G\u00dc\u00c7 I\u015eINI       : Mor \u0131\u015f\u0131n! Bakt\u0131\u011f\u0131n y\u00f6ne \u0131\u015f\u0131n f\u0131rlat\u0131r, hattaki
//                        herkese hasar verir ve iter. I\u015f\u0131n, bakt\u0131\u011f\u0131n yeri izler.
//   3) YER PAR\u00c7ALAMA   : Yere vurursun: \u015fok dalgas\u0131, \u00e7atlaklar, \u00e7evrendeki
//                        herkes havaya f\u0131rlar ve hasar al\u0131r.
//   4) A\u015eIRI Y\u00dcKLEME   : Ta\u015f\u0131n g\u00fcc\u00fc bedenini doldurur: g\u00fc\u00e7, diren\u00e7, h\u0131z,
//                        y\u00fckseltilmi\u015f z\u0131plama ve mor aura.
//   5) NOVA            : \u015earj edersin (\u00e7evreden g\u00fc\u00e7 \u00e7ekilir), sonra devasa
//                        bir k\u00fcre \u015feklinde patlar. Yar\u0131\u00e7ap i\u00e7indeki herkes savrulur.
//
//  G\u00fc\u00e7ler "G\u00fc\u00e7 Enerjisi" harcar; enerji zamanla yenilenir.
//
//  Fonksiyonlar:
//   main(c) / panel(c) -> GUI paneli (t\u00fcm g\u00fc\u00e7ler buradan kullan\u0131labilir)
//   yumruk(c)  isin(c)  yerparcala(c)  asiri(c)  nova(c)  dur(c)
//                      -> her g\u00fc\u00e7 i\u00e7in ayr\u0131 tu\u015fa ba\u011flanabilir
//   boot(c)    -> (iste\u011fe ba\u011fl\u0131) oyuncu giri\u015fi trigger'\u0131
//
//  G\u00dcVENL\u0130K: Arazi hasar\u0131 varsay\u0131lan KAPALIDIR (blok yok etmez). Oyunculara
//  hasar GUI'den kapat\u0131labilir. Hasar \u00e7arpan\u0131 ve t\u00fcm de\u011ferler ayarlanabilir.
//
//  Turkce karakterler \u kodlariyla yazilidir, dosya kodlamasi fark etmez.
// =====================================================================

var CFG = {
    yetkililer: [],             // bo\u015f = scripti \u00e7al\u0131\u015ft\u0131ran herkes kullan\u0131r; isim yazarsan sadece onlar
    enerji: true,               // false = s\u0131n\u0131rs\u0131z enerji
    maxEnerji: 100,
    yenilenme: 4,               // saniyede enerji
    maliyet: {pn: 10, bm: 22, sl: 35, ov: 6, nv: 70},   // yumruk, \u0131\u015f\u0131n (sn), yer par\u00e7alama, a\u015f\u0131r\u0131 y\u00fckleme (sn), nova
    menzil: 60,                 // \u0131\u015f\u0131n / hedefleme menzili (blok)
    hasarCarpan: 100,           // t\u00fcm hasarlara uygulanan y\u00fczde
    arazi: false,               // true: patlamalar bloklar\u0131 da yok eder
    oyuncular: true,            // oyunculara da hasar versin mi
    yumrukHasar: 80,
    isinHasar: 14,              // \u0131\u015f\u0131n\u0131n her vuru\u015fu (2 tick'te bir)
    yerHasar: 120,
    novaHasar: 400
};

var NS = "ps.";

var PURPLE = "dragonbreath";

// ---------------------------------------------------------------- yardimcilar
function C(alpha, rgb) { return (alpha << 24) | rgb; }
function S(c) { return c.getServer().getStates(); }
function nowMs() { return new Date().getTime(); }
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

function mget(key, def)
{
    var v = mappet.get(key);

    if (v === null || v === undefined || String(v).length === 0) return def;

    try { return JSON.parse(String(v)); }
    catch (e) { return def; }
}

function mset(key, obj) { mappet.set(key, JSON.stringify(obj)); }

function contains(arr, x)
{
    for (var i = 0; i < arr.length; i++)
    {
        if (arr[i] === x) return true;
    }

    return false;
}

function without(arr, x)
{
    var out = [];

    for (var i = 0; i < arr.length; i++)
    {
        if (arr[i] !== x) out.push(arr[i]);
    }

    return out;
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

function snd(w, id, x, y, z, vol, pitch)
{
    try { w.playSound(id, x, y, z, vol, pitch); }
    catch (e) {}
}

function ptype(n) { return mappet.getParticleType(n); }

function abar(p, text)
{
    try { p.sendActionBar(text); }
    catch (e) {}
}

// ---------------------------------------------------------------- ayarlar / yetki
function cfgGet(st)
{
    var o = jget(st, NS + "cfg", {});
    var d = function (k, def) { return o[k] === undefined ? def : o[k]; };

    return {
        auth: o.auth || CFG.yetkililer, enerji: d("enerji", CFG.enerji), maxEn: d("maxEn", CFG.maxEnerji), regen: d("regen", CFG.yenilenme),
        cost: CFG.maliyet, menzil: d("menzil", CFG.menzil), dmgX: d("dmgX", CFG.hasarCarpan), arazi: d("arazi", CFG.arazi),
        oyuncular: d("oyuncular", CFG.oyuncular)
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

function setsGet(st, uid)
{
    var o = jget(st, NS + "s." + uid, {});
    var d = function (k, def) { return o[k] === undefined ? def : o[k]; };

    return {pnF: d("pnF", 3), bmS: d("bmS", 4), slR: d("slR", 10), nvR: d("nvR", 22), ovL: d("ovL", 2)};
}

function setsSet(st, uid, s) { jset(st, NS + "s." + uid, s); }

// ---------------------------------------------------------------- enerji
function enGet(st, cf, uid)
{
    var o = jget(st, NS + "en." + uid, null);
    var now = nowMs();

    if (!o) o = {e: cf.maxEn, t: now};

    return {e: Math.min(cf.maxEn, o.e + (now - o.t) / 1000 * cf.regen), t: now};
}

function enLeft(st, cf, uid) { return cf.enerji ? Math.floor(enGet(st, cf, uid).e) : 999; }

function spend(st, cf, uid, cost)
{
    if (!cf.enerji) return true;

    var o = enGet(st, cf, uid);

    if (o.e < cost) return false;

    o.e -= cost;
    jset(st, NS + "en." + uid, o);

    return true;
}

function cdLeft(uid, id) { return Math.max(0, Math.ceil((gnum(NS + "cd." + uid + "." + id) - nowMs()) / 1000)); }
function cdSet(uid, id, sec) { mappet.set(NS + "cd." + uid + "." + id, nowMs() + sec * 1000); }

// ---------------------------------------------------------------- hedefleme / geometri
function aimAt(pl, cf)
{
    var eye = pl.getPosition();
    var ey = eye.y + pl.getEyeHeight();
    var look = pl.getLook();
    var rt = pl.rayTrace(cf.menzil);
    var out = {kind: "miss", e: null, ex: eye.x, ey: ey, ez: eye.z, lx: look.x, ly: look.y, lz: look.z,
               x: eye.x + look.x * cf.menzil, y: ey + look.y * cf.menzil, z: eye.z + look.z * cf.menzil, dist: cf.menzil};

    if (rt.isEntity() && rt.getEntity())
    {
        var ep = rt.getEntity().getPosition();

        out.kind = "entity";
        out.e = rt.getEntity();
        out.x = ep.x;
        out.y = ep.y + 1;
        out.z = ep.z;
        out.dist = Math.sqrt((out.x - eye.x) * (out.x - eye.x) + (out.y - ey) * (out.y - ey) + (out.z - eye.z) * (out.z - eye.z));
    }
    else if (rt.isBlock())
    {
        var h = rt.getHitPosition();

        out.kind = "block";
        out.x = h.x;
        out.y = h.y;
        out.z = h.z;
        out.dist = Math.sqrt((h.x - eye.x) * (h.x - eye.x) + (h.y - ey) * (h.y - ey) + (h.z - eye.z) * (h.z - eye.z));
    }

    return out;
}

// noktanin dogru parcasina uzakligi
function segDist(px, py, pz, ax, ay, az, bx, by, bz)
{
    var vx = bx - ax, vy = by - ay, vz = bz - az;
    var wx = px - ax, wy = py - ay, wz = pz - az;
    var l2 = vx * vx + vy * vy + vz * vz;
    var t = l2 > 0 ? clamp((wx * vx + wy * vy + wz * vz) / l2, 0, 1) : 0;
    var dx = px - (ax + vx * t), dy = py - (ay + vy * t), dz = pz - (az + vz * t);

    return Math.sqrt(dx * dx + dy * dy + dz * dz);
}

function livingOk(e, cf, uid)
{
    try
    {
        if (String(e.getUniqueId()) === uid) return false;
        if (e.isLivingBase && !e.isLivingBase()) return false;
        if (!cf.oyuncular && e.isPlayer()) return false;

        return true;
    }
    catch (err) { return false; }
}

function hurt(pl, e, dmg, cf)
{
    var d = dmg * cf.dmgX / 100;

    if (d <= 0) return;

    try { e.damageAs(pl, d); }
    catch (e1) { try { e.damage(d); } catch (e2) {} }
}

function launch(e, vx, vy, vz)
{
    try { e.setMotion(vx, vy, vz); }
    catch (err) {}
}

// ---------------------------------------------------------------- oyuncu surecleri (isin, asiri yukleme, nova)
function pGet(uid) { return mget(NS + "p." + uid, {bm: 0, ov: 0, nv: null, t: 0}); }

function pSet(uid, P)
{
    mset(NS + "p." + uid, P);

    var pl = mget(NS + "pl", []);
    var any = P.bm > 0 || P.ov || P.nv;

    if (any && !contains(pl, uid)) pl.push(uid);
    if (!any) pl = without(pl, uid);

    mset(NS + "pl", pl);
}

function ensureTick(c)
{
    if (nowMs() - gnum(NS + "beat") > 3000)
    {
        mappet.set(NS + "beat", nowMs());
        c.scheduleScript("tick", 1);
    }
}

function authOf(c, pl)
{
    var cf = cfgGet(S(c));

    if (isAuth(cf, String(pl.getName()))) return null;

    return res(false, "Bu g\u00fcce eri\u015fimin yok. (Ad\u0131n: " + pl.getName() + ")");
}

function fxAdd(uid, kind, x, y, z, max, r)
{
    var fx = mget(NS + "fx", []);

    fx.push({u: uid, k: kind, x: x, y: y, z: z, t: 0, m: max, r: r || 10});
    mset(NS + "fx", fx);
}

// sabit, dengeli dagilmis kure noktalari
var SPH = [];

(function ()
{
    var n = 120;

    for (var i = 0; i < n; i++)
    {
        var y = 1 - 2 * (i + 0.5) / n;
        var r = Math.sqrt(1 - y * y);
        var a = i * 2.399963;

        SPH.push([Math.cos(a) * r, y, Math.sin(a) * r]);
    }
})();

function ring(w, cx, cy, cz, radius, n, type)
{
    var pt = ptype(type);

    for (var i = 0; i < n; i++)
    {
        var a = (i / n) * Math.PI * 2;

        w.spawnParticles(pt, true, cx + Math.cos(a) * radius, cy, cz + Math.sin(a) * radius, 1, 0, 0.1, 0, 0.02);
    }
}

function shell(w, cx, cy, cz, radius, n, type)
{
    var pt = ptype(type);
    var step = Math.max(1, Math.floor(SPH.length / n));

    for (var i = 0; i < SPH.length; i += step)
    {
        var s = SPH[i];

        w.spawnParticles(pt, true, cx + s[0] * radius, cy + s[1] * radius, cz + s[2] * radius, 1, 0, 0, 0, 0);
    }
}

// ---------------------------------------------------------------- guc 1: guc yumrugu
function castPunch(c, pl)
{
    var bad = authOf(c, pl);

    if (bad) return bad;

    var st = S(c), cf = cfgGet(st), uid = String(pl.getUniqueId());
    var set = setsGet(st, uid);
    var left = cdLeft(uid, "pn");

    if (left > 0) return res(false, "Yumruk haz\u0131rlan\u0131yor: " + left + " sn.");
    if (!spend(st, cf, uid, cf.cost.pn)) return res(false, "Yetersiz g\u00fc\u00e7 enerjisi! (" + cf.cost.pn + " gerekli, " + enLeft(st, cf, uid) + " var)");

    var a = aimAt(pl, cf);
    var w = pl.getWorld();
    var spd = 1.0 + 0.6 * set.pnF;
    var hits = 0;
    var cx = a.ex + a.lx * Math.min(a.dist, 4), cy = a.ey + a.ly * Math.min(a.dist, 4), cz = a.ez + a.lz * Math.min(a.dist, 4);
    var list = w.getEntities(a.ex, a.ey, a.ez, 7);

    for (var i = 0; i < list.size(); i++)
    {
        var e = list.get(i);

        if (!livingOk(e, cf, uid)) continue;

        var ep = e.getPosition();
        var dx = ep.x - a.ex, dy = ep.y + 1 - a.ey, dz = ep.z - a.ez;
        var d = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1;
        var dot = (dx * a.lx + dy * a.ly + dz * a.lz) / d;
        var primary = a.kind === "entity" && a.e && String(e.getUniqueId()) === String(a.e.getUniqueId()) && a.dist <= 8;

        if (!primary && dot < 0.5) continue;

        hurt(pl, e, primary ? CFG.yumrukHasar : CFG.yumrukHasar * 0.3, cf);
        launch(e, a.lx * spd * (primary ? 1 : 0.6), 0.45 + 0.12 * set.pnF, a.lz * spd * (primary ? 1 : 0.6));
        w.spawnParticles(ptype(PURPLE), true, ep.x, ep.y + 1, ep.z, 25, 0.3, 0.4, 0.3, 0.05);
        hits++;
    }

    w.spawnParticles(ptype("largeexplode"), true, cx, cy, cz, 1, 0, 0, 0, 0);
    w.spawnParticles(ptype(PURPLE), true, cx, cy, cz, 40, 0.5, 0.5, 0.5, 0.12);
    fxAdd(uid, "ring", cx, cy - 0.5, cz, 8, 6);
    snd(w, "minecraft:entity.generic.explode", cx, cy, cz, 1.4, 0.7);
    snd(w, "minecraft:entity.irongolem.hurt", cx, cy, cz, 1.2, 0.5);

    if (cf.arazi && a.kind === "block" && a.dist <= 7)
    {
        try { w.explode(pl, a.x, a.y, a.z, 2.5, false, true); } catch (e2) {}
    }

    try { pl.swingArm(); } catch (e3) {}

    cdSet(uid, "pn", 1);
    ensureTick(c);

    return res(true, hits > 0 ? "G\u00fc\u00e7 Yumru\u011fu: " + hits + " hedef savruldu!" : "G\u00fc\u00e7 Yumru\u011fu: \u015fok dalgas\u0131 g\u00f6nderildi.");
}

// ---------------------------------------------------------------- guc 2: guc isini
function toggleBeam(c, pl)
{
    var bad = authOf(c, pl);

    if (bad) return bad;

    var st = S(c), cf = cfgGet(st), uid = String(pl.getUniqueId());
    var set = setsGet(st, uid);
    var P = pGet(uid);

    if (P.bm > 0)
    {
        P.bm = 0;
        pSet(uid, P);

        return res(true, "G\u00fc\u00e7 I\u015f\u0131n\u0131 kesildi.");
    }

    if (!spend(st, cf, uid, cf.cost.bm)) return res(false, "Yetersiz g\u00fc\u00e7 enerjisi! (" + cf.cost.bm + " gerekli, " + enLeft(st, cf, uid) + " var)");

    P.bm = set.bmS * 20;
    P.t = 0;
    pSet(uid, P);

    var w = pl.getWorld(), p = pl.getPosition();

    snd(w, "minecraft:entity.lightning.thunder", p.x, p.y, p.z, 0.6, 1.8);
    snd(w, "minecraft:block.portal.trigger", p.x, p.y, p.z, 0.8, 1.9);
    ensureTick(c);

    return res(true, "G\u00fc\u00e7 I\u015f\u0131n\u0131 a\u00e7\u0131ld\u0131 (" + set.bmS + " sn). Bakt\u0131\u011f\u0131n yeri izler.");
}

function stepBeam(c, st, cf, pl, P, uid, set)
{
    if (P.bm <= 0) return;

    P.bm--;
    P.t++;

    var w = pl.getWorld();
    var a = aimAt(pl, cf);
    var len = a.kind === "block" ? a.dist : cf.menzil;
    var ox = a.ex + a.lx * 0.9, oy = a.ey + a.ly * 0.9 - 0.25, oz = a.ez + a.lz * 0.9;
    var ex = a.ex + a.lx * len, ey = a.ey + a.ly * len, ez = a.ez + a.lz * len;
    var i;

    // isin cizimi
    var n = Math.floor(len / 1.5);

    for (i = 1; i <= n; i++)
    {
        var d = i * 1.5;

        w.spawnParticles(ptype(PURPLE), true, ox + a.lx * d, oy + a.ly * d, oz + a.lz * d, 2, 0.12, 0.12, 0.12, 0.01);

        if (i % 2 === 0) w.spawnParticles(ptype("witchMagic"), true, ox + a.lx * d, oy + a.ly * d, oz + a.lz * d, 1, 0.05, 0.05, 0.05, 0);
    }

    w.spawnParticles(ptype("largeexplode"), true, ox, oy, oz, 1, 0, 0, 0, 0);
    w.spawnParticles(ptype(PURPLE), true, ex, ey, ez, 14, 0.5, 0.5, 0.5, 0.1);

    // hasar
    if (P.t % 2 === 0)
    {
        var seen = {};

        for (var s = 0; s <= len; s += 3)
        {
            var list = w.getEntities(ox + a.lx * s, oy + a.ly * s, oz + a.lz * s, 3.6);

            for (i = 0; i < list.size(); i++)
            {
                var e = list.get(i);
                var key = String(e.getUniqueId());

                if (seen[key] || !livingOk(e, cf, uid)) continue;

                seen[key] = true;

                var ep = e.getPosition();

                if (segDist(ep.x, ep.y + 1, ep.z, ox, oy, oz, ex, ey, ez) <= 1.8)
                {
                    hurt(pl, e, CFG.isinHasar, cf);
                    launch(e, a.lx * 0.55, a.ly * 0.55 + 0.15, a.lz * 0.55);
                    w.spawnParticles(ptype("largeexplode"), true, ep.x, ep.y + 1, ep.z, 1, 0, 0, 0, 0);
                }
            }
        }
    }

    if (P.t % 6 === 0)
    {
        snd(w, "minecraft:entity.generic.explode", ex, ey, ez, 0.6, 1.4);

        if (cf.arazi && a.kind === "block")
        {
            try { w.explode(pl, a.x, a.y, a.z, 2.2, false, true); } catch (e2) {}
        }
    }

    if (P.t % 10 === 0) snd(w, "minecraft:block.portal.ambient", ox, oy, oz, 0.7, 0.6);

    if (P.t % 20 === 0 && P.bm > 0 && !spend(st, cf, uid, cf.cost.bm))
    {
        P.bm = 0;
        abar(pl, mappet.style("light_purple", "bold") + "G\u00fc\u00e7 enerjisi t\u00fckendi: \u0131\u015f\u0131n kesildi.");
    }
}

// ---------------------------------------------------------------- guc 3: yer parcalama
function castSlam(c, pl)
{
    var bad = authOf(c, pl);

    if (bad) return bad;

    var st = S(c), cf = cfgGet(st), uid = String(pl.getUniqueId());
    var set = setsGet(st, uid);
    var left = cdLeft(uid, "sl");

    if (left > 0) return res(false, "Yer Par\u00e7alama dinleniyor: " + left + " sn.");
    if (!spend(st, cf, uid, cf.cost.sl)) return res(false, "Yetersiz g\u00fc\u00e7 enerjisi! (" + cf.cost.sl + " gerekli, " + enLeft(st, cf, uid) + " var)");

    var w = pl.getWorld(), p = pl.getPosition();
    var R = set.slR;
    var list = w.getEntities(p.x, p.y, p.z, R);
    var hits = 0;

    for (var i = 0; i < list.size(); i++)
    {
        var e = list.get(i);

        if (!livingOk(e, cf, uid)) continue;

        var ep = e.getPosition();
        var dx = ep.x - p.x, dz = ep.z - p.z;
        var hd = Math.sqrt(dx * dx + dz * dz) || 1;
        var d = Math.sqrt(dx * dx + (ep.y - p.y) * (ep.y - p.y) + dz * dz);
        var f = clamp(1 - d / R, 0, 1);

        hurt(pl, e, CFG.yerHasar * (0.35 + 0.65 * f), cf);
        launch(e, dx / hd * (0.4 + 1.0 * f), 0.8 + 1.0 * f, dz / hd * (0.4 + 1.0 * f));
        hits++;
    }

    w.spawnParticles(ptype("largeexplode"), true, p.x, p.y + 0.5, p.z, 6, R * 0.3, 0.3, R * 0.3, 0);
    w.spawnParticles(ptype(PURPLE), true, p.x, p.y + 0.4, p.z, 90, R * 0.3, 0.5, R * 0.3, 0.1);
    w.spawnParticles(ptype("largesmoke"), true, p.x, p.y + 0.4, p.z, 50, R * 0.3, 0.4, R * 0.3, 0.05);
    fxAdd(uid, "ring", p.x, p.y + 0.3, p.z, 14, R);
    fxAdd(uid, "crack", p.x, p.y + 0.1, p.z, 12, R);
    snd(w, "minecraft:entity.generic.explode", p.x, p.y, p.z, 2.0, 0.55);
    snd(w, "minecraft:block.anvil.land", p.x, p.y, p.z, 1.5, 0.5);

    if (cf.arazi)
    {
        try { w.explode(pl, p.x, p.y, p.z, 3.5, false, true); } catch (e2) {}
    }

    try { pl.swingArm(); } catch (e3) {}

    cdSet(uid, "sl", 4);
    ensureTick(c);

    return res(true, "Yer Par\u00e7alama: " + hits + " varl\u0131k havaya f\u0131rlad\u0131!");
}

// ---------------------------------------------------------------- guc 4: asiri yukleme
var OV_POTIONS = ["strength", "resistance", "speed", "jump_boost", "haste"];

function ovApply(pl, L)
{
    pl.applyPotion(mappet.getPotion("strength"), 60, L, false);
    pl.applyPotion(mappet.getPotion("resistance"), 60, Math.max(0, L - 1), false);
    pl.applyPotion(mappet.getPotion("speed"), 60, Math.min(2, Math.max(0, L - 1)), false);
    pl.applyPotion(mappet.getPotion("jump_boost"), 60, Math.min(2, L), false);
    pl.applyPotion(mappet.getPotion("haste"), 60, L, false);
}

function ovRemove(pl)
{
    for (var i = 0; i < OV_POTIONS.length; i++) pl.removePotion(mappet.getPotion(OV_POTIONS[i]));
}

function toggleOverdrive(c, pl)
{
    var bad = authOf(c, pl);

    if (bad) return bad;

    var st = S(c), cf = cfgGet(st), uid = String(pl.getUniqueId());
    var set = setsGet(st, uid);
    var P = pGet(uid);

    if (P.ov)
    {
        P.ov = 0;
        pSet(uid, P);
        ovRemove(pl);

        return res(true, "A\u015f\u0131r\u0131 Y\u00fckleme kapand\u0131.");
    }

    if (enLeft(st, cf, uid) < 12) return res(false, "Yetersiz g\u00fc\u00e7 enerjisi!");

    P.ov = 1;
    pSet(uid, P);
    ovApply(pl, set.ovL);

    var w = pl.getWorld(), p = pl.getPosition();

    w.spawnParticles(ptype(PURPLE), true, p.x, p.y + 1, p.z, 60, 0.6, 0.9, 0.6, 0.15);
    snd(w, "minecraft:entity.wither.spawn", p.x, p.y, p.z, 0.5, 1.8);
    snd(w, "minecraft:block.beacon.activate", p.x, p.y, p.z, 1.0, 0.7);
    ensureTick(c);

    return res(true, "A\u015f\u0131r\u0131 Y\u00fckleme A\u00c7IK: G\u00fc\u00e7 Ta\u015f\u0131 bedenini dolduruyor.");
}

function stepOverdrive(c, st, cf, pl, P, uid, set, tn)
{
    if (!P.ov) return;

    var p = pl.getPosition();
    var w = pl.getWorld();
    var a = tn * 0.4;

    for (var k = 0; k < 3; k++)
    {
        var an = a + k * 2.094;

        w.spawnParticles(ptype(PURPLE), true, p.x + Math.cos(an) * 0.9, p.y + 0.2 + ((tn + k * 7) % 20) * 0.1, p.z + Math.sin(an) * 0.9, 1, 0, 0.02, 0, 0.01);
    }

    if (tn % 20 === 0)
    {
        if (!spend(st, cf, uid, cf.cost.ov))
        {
            P.ov = 0;
            ovRemove(pl);
            abar(pl, mappet.style("light_purple", "bold") + "G\u00fc\u00e7 enerjisi t\u00fckendi: a\u015f\u0131r\u0131 y\u00fckleme kapand\u0131.");

            return;
        }

        ovApply(pl, set.ovL);
        w.spawnParticles(ptype("portal"), true, p.x, p.y + 1, p.z, 20, 0.5, 0.8, 0.5, 0.4);
        abar(pl, mappet.style("light_purple", "bold") + "G\u00fc\u00e7 Ta\u015f\u0131  " + mappet.style("gray") + "\u2022 Enerji " + enLeft(st, cf, uid) + (P.bm > 0 ? "  \u2022 I\u015f\u0131n" : ""));
    }
}

// ---------------------------------------------------------------- guc 5: nova
var NOVA_CHARGE = 50;

function castNova(c, pl)
{
    var bad = authOf(c, pl);

    if (bad) return bad;

    var st = S(c), cf = cfgGet(st), uid = String(pl.getUniqueId());
    var set = setsGet(st, uid);
    var P = pGet(uid);
    var left = cdLeft(uid, "nv");

    if (P.nv) return res(false, "Nova zaten \u015farj oluyor.");
    if (left > 0) return res(false, "Nova dinleniyor: " + left + " sn.");
    if (!spend(st, cf, uid, cf.cost.nv)) return res(false, "Yetersiz g\u00fc\u00e7 enerjisi! (" + cf.cost.nv + " gerekli, " + enLeft(st, cf, uid) + " var)");

    P.nv = {t: 0, R: set.nvR};
    pSet(uid, P);
    pl.applyPotion(mappet.getPotion("slowness"), NOVA_CHARGE + 10, 4, false);

    var w = pl.getWorld(), p = pl.getPosition();

    snd(w, "minecraft:entity.wither.spawn", p.x, p.y, p.z, 1.0, 0.5);
    snd(w, "minecraft:block.portal.trigger", p.x, p.y, p.z, 1.0, 0.5);
    cdSet(uid, "nv", 20);
    ensureTick(c);

    return res(true, "Nova \u015farj oluyor... \u00c7evreden g\u00fc\u00e7 \u00e7ekiliyor!");
}

function stepNova(c, st, cf, pl, P, uid)
{
    if (!P.nv) return;

    var N = P.nv;
    var w = pl.getWorld();
    var p = pl.getPosition();
    var i;

    N.t++;

    if (N.t < NOVA_CHARGE)
    {
        // cevreden icine akan guc
        var r = 8 * (1 - N.t / NOVA_CHARGE) + 0.8;

        for (i = 0; i < 14; i++)
        {
            var an = N.t * 0.3 + i * (Math.PI * 2 / 14);
            var yy = Math.sin(N.t * 0.2 + i) * r * 0.6;

            w.spawnParticles(ptype(PURPLE), true, p.x + Math.cos(an) * r, p.y + 1 + yy, p.z + Math.sin(an) * r, 1, 0, 0, 0, 0);
        }

        shell(w, p.x, p.y + 1, p.z, 0.8 + N.t / NOVA_CHARGE * 1.2, 20, "witchMagic");

        if (N.t % 10 === 0)
        {
            snd(w, "minecraft:block.portal.ambient", p.x, p.y, p.z, 1.0, 0.5 + N.t / NOVA_CHARGE * 1.2);
            abar(pl, mappet.style("light_purple", "bold") + "NOVA \u015farj oluyor  " + Math.round(N.t / NOVA_CHARGE * 100) + "%");
        }

        return;
    }

    // patlama
    var R = N.R;
    var list = w.getEntities(p.x, p.y + 1, p.z, R);
    var hits = 0;

    for (i = 0; i < list.size(); i++)
    {
        var e = list.get(i);

        if (!livingOk(e, cf, uid)) continue;

        var ep = e.getPosition();
        var dx = ep.x - p.x, dz = ep.z - p.z;
        var hd = Math.sqrt(dx * dx + dz * dz) || 1;
        var d = Math.sqrt(dx * dx + (ep.y + 1 - p.y - 1) * (ep.y + 1 - p.y - 1) + dz * dz);
        var f = clamp(1 - d / R, 0, 1);

        hurt(pl, e, CFG.novaHasar * (0.3 + 0.7 * f), cf);
        launch(e, dx / hd * (1.0 + 2.4 * f), 0.9 + 1.1 * f, dz / hd * (1.0 + 2.4 * f));
        hits++;
    }

    pl.removePotion(mappet.getPotion("slowness"));
    w.spawnParticles(ptype("hugeexplosion"), true, p.x, p.y + 1, p.z, 3, 1.5, 1.0, 1.5, 0);
    w.spawnParticles(ptype(PURPLE), true, p.x, p.y + 1, p.z, 120, 2.0, 1.5, 2.0, 0.3);
    fxAdd(uid, "shell", p.x, p.y + 1, p.z, 24, R);
    fxAdd(uid, "ring", p.x, p.y + 0.3, p.z, 24, R);
    snd(w, "minecraft:entity.generic.explode", p.x, p.y, p.z, 4.0, 0.5);
    snd(w, "minecraft:entity.lightning.thunder", p.x, p.y, p.z, 4.0, 0.6);
    snd(w, "minecraft:entity.generic.explode", p.x, p.y, p.z, 4.0, 0.8);

    if (cf.arazi)
    {
        try
        {
            w.explode(pl, p.x, p.y, p.z, 5, false, true);

            for (i = 0; i < 6; i++)
            {
                var a2 = i * Math.PI / 3;

                w.explode(pl, p.x + Math.cos(a2) * R * 0.5, p.y, p.z + Math.sin(a2) * R * 0.5, 4, false, true);
            }
        }
        catch (e2) {}
    }

    abar(pl, mappet.style("light_purple", "bold") + "NOVA!  " + hits + " varl\u0131k savruldu.");
    P.nv = null;
}

// ---------------------------------------------------------------- dur
function castStop(c, pl)
{
    var bad = authOf(c, pl);

    if (bad) return bad;

    var uid = String(pl.getUniqueId());
    var P = pGet(uid);
    var n = (P.bm > 0 ? 1 : 0) + (P.ov ? 1 : 0) + (P.nv ? 1 : 0);

    if (P.ov) ovRemove(pl);
    if (P.nv) pl.removePotion(mappet.getPotion("slowness"));

    pSet(uid, {bm: 0, ov: 0, nv: null, t: 0});

    return res(n > 0, n > 0 ? "T\u00fcm g\u00fc\u00e7ler durduruldu." : "Durdurulacak aktif g\u00fc\u00e7 yok.");
}

// ---------------------------------------------------------------- ana dongu
function tick(c)
{
    var st = S(c);
    var cf = cfgGet(st);
    var tn = gnum(NS + "tn") + 1;
    var work = false;
    var i;

    mappet.set(NS + "tn", tn);
    mappet.set(NS + "beat", nowMs());

    var pl = mget(NS + "pl", []);

    for (i = 0; i < pl.length; i++)
    {
        var uid = pl[i];
        var p = onlineByUid(c, uid);

        if (!p) { pSet(uid, {bm: 0, ov: 0, nv: null, t: 0}); continue; }

        var P = pGet(uid);
        var set = setsGet(st, uid);

        try
        {
            stepBeam(c, st, cf, p, P, uid, set);
            stepOverdrive(c, st, cf, p, P, uid, set, tn);
            stepNova(c, st, cf, p, P, uid);
        }
        catch (err)
        {
            mappet.getLogger().error("G\u00dc\u00c7 s\u00fcre\u00e7 hatas\u0131: " + err);
            P.bm = 0;
        }

        pSet(uid, P);

        if (P.bm > 0 || P.ov || P.nv) work = true;
    }

    // efektler
    var fx = mget(NS + "fx", []);
    var nfx = [];

    for (i = 0; i < fx.length; i++)
    {
        var f = fx[i];
        var cp = onlineByUid(c, f.u);

        f.t++;

        if (!cp || f.t > f.m) continue;

        var cw = cp.getWorld();
        var frac = f.t / f.m;

        if (f.k === "ring") ring(cw, f.x, f.y, f.z, 1 + frac * f.r, 30, "witchMagic");
        else if (f.k === "shell") shell(cw, f.x, f.y, f.z, frac * f.r, 40, PURPLE);
        else if (f.k === "crack")
        {
            for (var k = 0; k < 8; k++)
            {
                var an = k * Math.PI / 4 + Math.sin(k * 7.3) * 0.2;
                var rr = frac * f.r;

                cw.spawnParticles(ptype("smoke"), true, f.x + Math.cos(an) * rr, f.y, f.z + Math.sin(an) * rr, 2, 0.15, 0.05, 0.15, 0);
                cw.spawnParticles(ptype("crit"), true, f.x + Math.cos(an) * rr, f.y + 0.1, f.z + Math.sin(an) * rr, 1, 0.1, 0.05, 0.1, 0.1);
            }
        }

        nfx.push(f);
    }

    mset(NS + "fx", nfx);

    if (nfx.length > 0) work = true;

    if (work) c.scheduleScript("tick", 1);
}

// ---------------------------------------------------------------- tus fonksiyonlari
function say(p, r) { p.send((r.ok ? "\u00a7d" : "\u00a77") + "[G\u00fc\u00e7 Ta\u015f\u0131] " + (r.ok ? "\u00a7f" : "\u00a7c") + r.text); }

function yumruk(c) { var p = c.getSubject(); say(p, castPunch(c, p)); }
function isin(c) { var p = c.getSubject(); say(p, toggleBeam(c, p)); }
function yerparcala(c) { var p = c.getSubject(); say(p, castSlam(c, p)); }
function asiri(c) { var p = c.getSubject(); say(p, toggleOverdrive(c, p)); }
function nova(c) { var p = c.getSubject(); say(p, castNova(c, p)); }
function dur(c) { var p = c.getSubject(); say(p, castStop(c, p)); }

function boot(c)
{
    if (mget(NS + "pl", []).length > 0 || mget(NS + "fx", []).length > 0) ensureTick(c);
}
// ================================================================= TASARIM SISTEMI
var PW = 520, PH = 318;

var ACC = 0xab47bc, GOLD = 0xffc857;

// mutlak konumlandirma (panel koordinatlari)
function A(comp, x, y, w, h)
{
    return comp.rx(0.5, x - PW / 2).ry(0.5, y - PH / 2).wh(w, h);
}

function mix(a, b, t)
{
    var ar = (a >> 16) & 255, ag = (a >> 8) & 255, ab = a & 255;
    var br = (b >> 16) & 255, bg = (b >> 8) & 255, bb = b & 255;

    return (Math.round(ar + (br - ar) * t) << 16) | (Math.round(ag + (bg - ag) * t) << 8) | Math.round(ab + (bb - ab) * t);
}

function lite(c) { return mix(c, 0xffffff, 0.42); }
function dark(c) { return mix(c, 0x000000, 0.5); }

function T(g, s, x, y, col, ax) { g.text(String(s), x, y, col, ax === undefined ? 0 : ax, 0); }

function edge(g, x, y, w, h, col, a)
{
    g.rect(x, y, w, 1, C(a, col));
    g.rect(x, y + h - 1, w, 1, C(a, col));
    g.rect(x, y, 1, h, C(a, col));
    g.rect(x + w - 1, y, 1, h, C(a, col));
}

function wrapText(s, n)
{
    var words = String(s).split(" ");
    var lines = [];
    var cur = "";

    for (var i = 0; i < words.length; i++)
    {
        if ((cur + " " + words[i]).length > n && cur.length > 0) { lines.push(cur); cur = words[i]; }
        else cur = cur.length > 0 ? cur + " " + words[i] : words[i];
    }

    if (cur.length > 0) lines.push(cur);

    return lines;
}

// koyu cam kart
function dcard(g, x, y, w, h, accent, glowOn)
{
    if (glowOn) g.shadow(x - 2, y - 2, w + 4, h + 4, C(0x70, accent), C(0x00, accent), 7);

    g.gradient(x, y, w, h, C(0xe8, 0x1c1228), C(0xe8, 0x0d0716));
    g.rect(x, y, w, 2, C(0xff, accent));
    g.rect(x, y + 2, w, 1, C(0x40, 0xffffff));
    edge(g, x, y, w, h, glowOn ? lite(accent) : 0x4a3466, glowOn ? 0xaa : 0x90);
}

// gradyanli dugme (cizim) + seffaf tiklama katmani
function dbtn(g, ui, id, x, y, w, h, label, col, on, tip)
{
    var c1 = on ? lite(col) : 0x3a3a44;
    var c2 = on ? dark(col) : 0x1e1e26;

    g.gradient(x, y, w, h, C(0xff, mix(c1, col, 0.55)), C(0xff, mix(c2, col, 0.3)));
    g.rect(x, y, w, 1, C(0x90, 0xffffff));
    g.rect(x, y + h - 1, w, 1, C(0x80, 0x000000));
    edge(g, x, y, w, h, on ? lite(col) : 0x2a2a30, 0x70);
    T(g, label, x + w / 2, y + Math.floor((h - 8) / 2), on ? 0xffffff : 0x70707a, 0.5);

    var b = ui.button("").id(id).noBackground();

    A(b, x, y, w, h);

    if (tip) b.tooltip(tip);
    if (!on) b.enabled(false);
}

// acik/kapali secim dugmesi
function dtog(g, ui, id, x, y, w, h, label, active, col)
{
    if (active) g.shadow(x - 1, y - 1, w + 2, h + 2, C(0x60, col), C(0x00, col), 4);

    g.gradient(x, y, w, h, C(0xff, active ? mix(col, 0xffffff, 0.2) : 0x241a36), C(0xff, active ? dark(col) : 0x120b1e));
    edge(g, x, y, w, h, active ? lite(col) : 0x4a3466, 0xa0);
    T(g, label, x + w / 2, y + Math.floor((h - 8) / 2), active ? 0xffffff : 0xb0a0c8, 0.5);

    var b = ui.button("").id(id).noBackground();

    A(b, x, y, w, h);
}

// parcali enerji cubugu
function segBar(g, x, y, w, h, n, pct, col)
{
    var sw = (w - (n - 1) * 2) / n;

    for (var i = 0; i < n; i++)
    {
        var sx = Math.round(x + i * (sw + 2));
        var on = (i + 0.5) / n <= pct;
        var c1 = on ? mix(col, 0xffffff, 0.35) : 0x24183a;
        var c2 = on ? col : 0x100a1c;

        g.gradient(sx, y, Math.max(2, Math.floor(sw)), h, C(0xff, c1), C(0xff, c2));

        if (on) g.rect(sx, y, Math.max(2, Math.floor(sw)), 1, C(0xa0, 0xffffff));
    }
}

function progBar(g, x, y, w, h, pct, col)
{
    g.rect(x, y, w, h, C(0xc0, 0x000000));
    g.gradient(x, y, Math.max(1, Math.round(w * clamp(pct, 0, 1))), h, C(0xff, lite(col)), C(0xff, dark(col)));
    edge(g, x, y, w, h, 0x4a3466, 0xa0);
}

// kaydirici: cizilen etiket + gercek trackpad
function dslider(g, ui, X, id, label, x, y, w, min, max, def, unit)
{
    X.cur.push(id);

    var cur = X.v["in"][id];

    cur = (cur === undefined) ? def : clamp(Math.round(Number(cur)), min, max);
    T(g, label, x, y, 0xcdbfe3, 0);
    T(g, cur + (unit || ""), x + w, y, GOLD, 1);

    var t = ui.trackpad(cur).id("in." + id).limit(min, max, true);

    A(t, x, y + 10, w, 14);
}

function drawIcon(g, name, x, y, s, base)
{
    var art = ICONS[name];

    for (var r = 0; r < art.length; r++)
    {
        var row = art[r];
        var k = 0;

        while (k < row.length)
        {
            var ch = row.charAt(k);

            if (ch === ".") { k++; continue; }

            var e = k;

            while (e < row.length && row.charAt(e) === ch) e++;

            var col = ch === "L" ? lite(base) : (ch === "D" ? dark(base) : (ch === "W" ? 0xffffff : base));

            g.rect(x + k * s, y + r * s, (e - k) * s, s, C(0xff, col));
            k = e;
        }
    }
}


// ---------------------------------------------------------------- ekran durumu
function getView(name)
{
    var v = {pg: "stone", f: {}, "in": {}, cur: [], msg: "", mok: 1};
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
    X.set = setsGet(st, X.uid);
    X.v = getView(X.name);

    return X;
}

function flt(X, key, def) { return X.v.f[key] || def; }
function inp(X, id) { var s = X.v["in"][id]; return (s === undefined || s === null) ? "" : String(s); }
function clearIn(X, ids) { for (var i = 0; i < ids.length; i++) delete X.v["in"][ids[i]]; }

function numIn(X, id, def)
{
    var n = X.v["in"][id];

    return (n === undefined) ? def : Math.round(Number(n));
}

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

// ---------------------------------------------------------------- piksel ikonlar (8x8)
var ICONS = {
    gem: ["...RRRR.", "..RLLRRR", ".RLLRRRR", "RLLRRRRR", "RRRRRRDR", ".RRRRDD.", "..RRDD..", "...DD..."],
    fist: ["..RRRR..", ".RLLLRR.", "RLLLLRRD", "RLRRRRRD", "RLRLRLRD", ".RRRRRD.", "..RRRD..", "...DD..."],
    beam: ["........", "..R.....", "RRRRRRRR", "LLLLLLLL", "WWWWWWWW", "LLLLLLLL", "RRRRRRRR", "..R....."],
    slam: ["...L....", "..L.L...", "RRRRRRRR", "D.RR.RRD", "..D..D..", ".D....D.", "D......D", "........"],
    bolt: ["...RRR..", "..RRR...", ".RRR....", "RRRRRR..", "..RRR...", ".RRR....", "RR......", "R......."],
    nova: ["R..R..R.", ".R.R.R..", "..RRR...", "RRRWRRR.", "..RRR...", ".R.R.R..", "R..R..R.", "........"],
    gear: ["...RR...", ".R.RR.R.", "..RRRR..", "RRR..RRR", "RRR..RRR", "..RRRR..", ".R.RR.R.", "...RR..."],
    book: ["RRRRRRR.", "RLLLLLRD", "RLWWWLRD", "RLLLLLRD", "RLWWWLRD", "RLLLLLRD", "RRRRRRRD", ".DDDDDD."]
};

// ---------------------------------------------------------------- cerceve, kenar cubugu
var TABS = [
    {id: "stone", n: "Ta\u015f", ic: "gem"},
    {id: "powers", n: "G\u00fc\u00e7ler", ic: "fist"},
    {id: "set", n: "Ayarlar", ic: "gear"},
    {id: "guide", n: "Rehber", ic: "book"}
];

function drawFrame(g, X, energy)
{
    var cf = X.cf;
    var i;

    g.shadow(4, 4, PW - 8, PH - 8, C(0xb0, 0x000000), C(0x00, 0x000000), 14);
    g.gradient(0, 0, PW, PH, C(0xfa, 0x120a1e), C(0xfa, 0x08040f));

    for (i = 48; i < PH - 30; i += 6) g.rect(8, i, PW - 16, 1, C(0x0c, 0xffffff));

    g.gradient(0, 0, PW, 44, C(0xff, 0x5a1a8c), C(0xff, 0x120a1e));
    g.rect(0, 44, PW, 1, C(0xff, GOLD));
    g.rect(0, 45, PW, 1, C(0x50, GOLD));
    g.shadow(0, 40, PW, 8, C(0x50, ACC), C(0x00, ACC), 6);
    g.rect(0, 0, 3, PH, C(0xff, ACC));
    g.rect(PW - 3, 0, 3, PH, C(0x80, ACC));

    g.rect(6, 6, 12, 2, C(0xff, GOLD)); g.rect(6, 6, 2, 12, C(0xff, GOLD));
    g.rect(PW - 18, 6, 12, 2, C(0xff, GOLD)); g.rect(PW - 8, 6, 2, 12, C(0xff, GOLD));
    g.rect(6, PH - 8, 12, 2, C(0xff, GOLD)); g.rect(6, PH - 18, 2, 12, C(0xff, GOLD));
    g.rect(PW - 18, PH - 8, 12, 2, C(0xff, GOLD)); g.rect(PW - 8, PH - 18, 2, 12, C(0xff, GOLD));

    g.shadow(10, 6, 34, 34, C(0x90, ACC), C(0x00, ACC), 8);
    drawIcon(g, "gem", 14, 8, 4, ACC);

    T(g, "G\u00dc\u00c7 TA\u015eI", 54, 9, 0xffffff, 0);
    T(g, "G\u00dc\u00c7 TA\u015eI", 55, 9, 0xffffff, 0);
    T(g, "Thanos'un Mor Ta\u015f\u0131  \u2022  evrenin ham g\u00fcc\u00fc", 54, 23, 0xd9a6e8, 0);
    T(g, X.name, 54, 33, 0x8a6a9a, 0);

    T(g, "G\u00dc\u00c7 ENERJ\u0130S\u0130", PW - 220, 8, 0xe1bee7, 0);
    T(g, cf.enerji ? energy + " / " + cf.maxEn : "SINIRSIZ", PW - 12, 8, GOLD, 1);
    segBar(g, PW - 220, 20, 208, 10, 26, cf.enerji ? energy / cf.maxEn : 1, energy < 20 && cf.enerji ? 0xff7043 : ACC);
    T(g, "+" + cf.regen + "/sn yenilenir  \u2022  hasar x" + (cf.dmgX / 100), PW - 12, 33, 0x8a6a9a, 1);

    g.rect(12, PH - 30, PW - 24, 1, C(0x40, 0xffffff));
}

function drawSidebar(g, ui, X, P)
{
    var i;

    for (i = 0; i < TABS.length; i++)
    {
        var y = 52 + i * 34;
        var act = X.v.pg === TABS[i].id;

        if (act) g.shadow(6, y - 1, 112, 32, C(0x70, ACC), C(0x00, ACC), 6);

        g.gradient(8, y, 108, 30, C(0xff, act ? 0x7b2a9c : 0x24183a), C(0xff, act ? 0x3e1456 : 0x120b1e));
        edge(g, 8, y, 108, 30, act ? lite(ACC) : 0x4a3466, act ? 0xc0 : 0x80);

        if (act) g.rect(8, y, 3, 30, C(0xff, GOLD));

        drawIcon(g, TABS[i].ic, 18, y + 7, 2, act ? 0xf3d9fb : 0xb070cc);
        T(g, TABS[i].n, 42, y + 11, act ? 0xffffff : 0xcdbfe3, 0);

        var b = ui.button("").id("nav." + TABS[i].id).noBackground();

        A(b, 8, y, 108, 30);
    }

    var y0 = 52 + TABS.length * 34 + 4;
    var hh = PH - 36 - y0;

    g.gradient(8, y0, 108, hh, C(0xd0, 0x1a1030), C(0xd0, 0x0a0613));
    edge(g, 8, y0, 108, hh, 0x3a2a55, 0x90);
    T(g, "DURUM", 14, y0 + 5, 0x8a6a9a, 0);
    g.rect(14, y0 + 14, 96, 1, C(0x40, 0xffffff));

    var rows = [["I\u015f\u0131n", P.bm > 0, P.bm > 0 ? (Math.ceil(P.bm / 20) + " sn") : "kapal\u0131"], ["A\u015f\u0131r\u0131 Y\u00fck.", !!P.ov, P.ov ? "A\u00c7IK" : "kapal\u0131"], ["Nova", !!P.nv, P.nv ? "\u015farj" : "haz\u0131r"]];

    for (i = 0; i < rows.length; i++)
    {
        g.rect(14, y0 + 20 + i * 12, 6, 6, C(0xff, rows[i][1] ? 0xce93d8 : 0x4a3a5a));
        T(g, rows[i][0], 24, y0 + 19 + i * 12, rows[i][1] ? 0xffffff : 0x8a7a9a, 0);
        T(g, rows[i][2], 110, y0 + 19 + i * 12, rows[i][1] ? GOLD : 0x6a5a7a, 1);
    }
}

function drawToast(g, X)
{
    var v = X.v;

    if (v.msg && String(v.msg).length > 0)
    {
        var col = v.mok ? 0x2ecc71 : 0xe74c3c;

        g.shadow(12, PH - 26, PW - 24, 18, C(0x60, col), C(0x00, col), 6);
        g.gradient(12, PH - 26, PW - 24, 18, C(0xf4, mix(col, 0x000000, 0.35)), C(0xf4, mix(col, 0x000000, 0.65)));
        edge(g, 12, PH - 26, PW - 24, 18, col, 0xe0);
        T(g, clip(v.msg, 84), PW / 2, PH - 21, 0xffffff, 0.5);
    }
    else
    {
        T(g, "Evrenin g\u00fcc\u00fc, senin ellerinde.", PW / 2, PH - 21, 0x6a5a7a, 0.5);
    }
}

// ================================================================= SAYFALAR
var CARDS = [
    {id: "pn", ic: "fist", col: 0xab47bc, n: "YUMRUK", cost: "pn", kind: "cast", tip: "Bakt\u0131\u011f\u0131n varl\u0131\u011fa dev yumruk: a\u011f\u0131r hasar ve savrulma",
     d: ["A\u011f\u0131r hasar ve", "dev savrulma.", "\u00d6n\u00fcndekileri iter."]},
    {id: "bm", ic: "beam", col: 0xce93d8, n: "I\u015eIN", cost: "bm", kind: "beam", tip: "Bakt\u0131\u011f\u0131n yeri izleyen mor g\u00fc\u00e7 \u0131\u015f\u0131n\u0131",
     d: ["Mor g\u00fc\u00e7 \u0131\u015f\u0131n\u0131.", "Hattaki herkes", "hasar al\u0131r, itilir."]},
    {id: "sl", ic: "slam", col: 0x8e6bd8, n: "YER PAR\u00c7ALA", cost: "sl", kind: "cast", tip: "Yere vur: \u015fok dalgas\u0131, \u00e7atlaklar, herkes havaya f\u0131rlar",
     d: ["\u015eok dalgas\u0131 ve", "\u00e7atlaklar. \u00c7evre", "havaya f\u0131rlar."]},
    {id: "ov", ic: "bolt", col: 0xffb300, n: "A\u015eIRI Y\u00dcK.", cost: "ov", kind: "toggle", tip: "G\u00fc\u00e7, diren\u00e7, h\u0131z ve mor aura",
     d: ["G\u00fc\u00e7, diren\u00e7, h\u0131z", "ve mor aura.", "Beden dolar."]},
    {id: "nv", ic: "nova", col: 0xe040fb, n: "NOVA", cost: "nv", kind: "cast", tip: "\u015earj et, sonra devasa k\u00fcre \u015feklinde patlat",
     d: ["\u00c7evreden g\u00fc\u00e7 \u00e7eker,", "devasa k\u00fcre olarak", "patlar."]}
];

// enerji halkasi
function drawRing(g, cx, cy, rad, pct, col)
{
    var n = 36;

    for (var i = 0; i < n; i++)
    {
        var an = -Math.PI / 2 + (i / n) * Math.PI * 2;
        var on = (i + 0.5) / n <= pct;

        g.rect(Math.round(cx + Math.cos(an) * rad - 2), Math.round(cy + Math.sin(an) * rad - 2), 5, 5, C(0xff, on ? mix(col, 0xffffff, 0.25) : 0x2a1c3a));

        if (on) g.shadow(Math.round(cx + Math.cos(an) * rad - 2), Math.round(cy + Math.sin(an) * rad - 2), 5, 5, C(0x40, col), C(0x00, col), 3);
    }
}

function page_stone(X, g, ui, energy, P)
{
    var cf = X.cf;
    var i;

    // halka karti (sol ust)
    var rx = 124, ry = 52, rw = 122, rh = 102;

    dcard(g, rx, ry, rw, rh, ACC, energy >= cf.maxEn * 0.9);
    drawRing(g, rx + 61, ry + 46, 30, cf.enerji ? energy / cf.maxEn : 1, ACC);
    drawIcon(g, "gem", rx + 61 - 12, ry + 46 - 14, 3, ACC);
    T(g, cf.enerji ? String(energy) : "\u221E", rx + 61, ry + 66, 0xffffff, 0.5);
    T(g, "G\u00dc\u00c7 \u00c7EK\u0130RDE\u011e\u0130", rx + 61, ry + 8, GOLD, 0.5);
    dbtn(g, ui, "ps.dur", rx + 6, ry + rh - 18, rw - 12, 14, "T\u00dcM\u00dcN\u00dc DURDUR", 0x7a6a8a, true, "I\u015f\u0131n, a\u015f\u0131r\u0131 y\u00fckleme ve nova'y\u0131 durdurur");

    for (i = 0; i < CARDS.length; i++)
    {
        var cd = CARDS[i];
        var slot = i + 1;
        var x = 124 + (slot % 3) * 131;
        var y = 52 + Math.floor(slot / 3) * 110;
        var w = 122, h = 102;
        var cost = cf.cost[cd.cost];
        var isOn = (cd.kind === "toggle" && P.ov) || (cd.kind === "beam" && P.bm > 0) || (cd.id === "nv" && P.nv);
        var cdl = cd.id === "pn" ? cdLeft(X.uid, "pn") : (cd.id === "sl" ? cdLeft(X.uid, "sl") : (cd.id === "nv" ? cdLeft(X.uid, "nv") : 0));
        var can = !cf.enerji || energy >= cost || isOn;
        var state, scol;

        if (isOn) { state = cd.id === "nv" ? "\u015eARJ" : "AKT\u0130F"; scol = 0x69f0ae; }
        else if (cdl > 0) { state = cdl + " sn"; scol = 0xffb74d; can = false; }
        else if (!can) { state = "ENERJ\u0130 YOK"; scol = 0xff8a80; }
        else { state = "HAZIR"; scol = 0x69f0ae; }

        dcard(g, x, y, w, h, cd.col, isOn);

        g.gradient(x + 6, y + 9, 30, 30, C(0xff, 0x2a1a3e), C(0xff, 0x0d0716));
        edge(g, x + 6, y + 9, 30, 30, mix(cd.col, 0x000000, 0.3), 0xc0);
        g.shadow(x + 6, y + 9, 30, 30, C(0x30, cd.col), C(0x00, cd.col), 5);
        drawIcon(g, cd.ic, x + 10, y + 13, 3, cd.col);

        T(g, cd.n, x + 42, y + 11, 0xffffff, 0);
        T(g, cd.kind === "beam" || cd.kind === "toggle" ? cost + " enerji/sn" : cost + " enerji", x + 42, y + 22, GOLD, 0);
        g.rect(x + 42, y + 33, 8, 8, C(0xff, scol));
        T(g, state, x + 53, y + 33, scol, 0);

        for (var k = 0; k < cd.d.length; k++) T(g, cd.d[k], x + 8, y + 47 + k * 11, 0xb7a3c9, 0);

        var label = cd.kind === "toggle" ? (P.ov ? "KAPAT" : "A\u00c7") : (cd.kind === "beam" ? (P.bm > 0 ? "KES" : "ATE\u015eLE") : (cd.id === "nv" ? (P.nv ? "\u015eARJ..." : "\u015eARJ ET") : "KULLAN"));

        dbtn(g, ui, "ps." + cd.id, x + 6, y + h - 24, w - 12, 18, label, isOn ? 0x2e9e5b : cd.col, can && !(cd.id === "nv" && P.nv), cd.tip);
    }

    // alt serit
    g.gradient(124, 270, 384, 20, C(0xd0, 0x1a1030), C(0xd0, 0x0a0613));
    edge(g, 124, 270, 384, 20, 0x3a2a55, 0x90);

    var parts = [];

    if (P.bm > 0) parts.push("I\u015f\u0131n " + Math.ceil(P.bm / 20) + " sn");
    if (P.ov) parts.push("A\u015f\u0131r\u0131 Y\u00fckleme A\u00c7IK");
    if (P.nv) parts.push("Nova \u015farj\u0131 %" + Math.round(P.nv.t / NOVA_CHARGE * 100));

    T(g, parts.length > 0 ? parts.join("   \u2022   ") : "Aktif g\u00fc\u00e7 yok  \u2022  g\u00fc\u00e7ler enerji harcar, enerji kendili\u011finden yenilenir", 316, 276, parts.length > 0 ? GOLD : 0x8a7a9a, 0.5);
}

function page_powers(X, g, ui)
{
    var set = X.set;
    var defs = [
        {x: 124, y: 52, col: 0xab47bc, n: "G\u00dc\u00c7 YUMRU\u011eU", d: "Yumru\u011fun savurma g\u00fcc\u00fc.", s: ["n_pnF", "Savurma g\u00fcc\u00fc", 1, 5, set.pnF, ""]},
        {x: 320, y: 52, col: 0xce93d8, n: "G\u00dc\u00c7 I\u015eINI", d: "I\u015f\u0131n\u0131n s\u00fcresi.", s: ["n_bmS", "I\u015f\u0131n s\u00fcresi", 2, 10, set.bmS, " sn"]},
        {x: 124, y: 126, col: 0x8e6bd8, n: "YER PAR\u00c7ALAMA", d: "\u015eok dalgas\u0131n\u0131n yar\u0131\u00e7ap\u0131.", s: ["n_slR", "Yar\u0131\u00e7ap", 4, 20, set.slR, " blok"]},
        {x: 320, y: 126, col: 0xe040fb, n: "NOVA", d: "Patlaman\u0131n yar\u0131\u00e7ap\u0131.", s: ["n_nvR", "Yar\u0131\u00e7ap", 8, 30, set.nvR, " blok"]},
        {x: 124, y: 200, col: 0xffb300, n: "A\u015eIRI Y\u00dcKLEME", d: "G\u00fc\u00e7 ve diren\u00e7 seviyesi.", s: ["n_ovL", "Seviye", 1, 4, set.ovL, ""]}
    ];

    for (var i = 0; i < defs.length; i++)
    {
        var d = defs[i];

        dcard(g, d.x, d.y, 188, 68, d.col, false);
        T(g, d.n, d.x + 10, d.y + 8, lite(d.col), 0);
        T(g, d.d, d.x + 10, d.y + 19, 0xb7a3c9, 0);
        dslider(g, ui, X, d.s[0], d.s[1], d.x + 10, d.y + 34, 168, d.s[2], d.s[3], d.s[4], d.s[5]);
    }

    dcard(g, 320, 200, 188, 68, GOLD, false);
    T(g, "KAYDET", 330, 208, GOLD, 0);
    T(g, "G\u00fc\u00e7lerin ayarlar\u0131 kaydedilir.", 330, 219, 0xb7a3c9, 0);
    dbtn(g, ui, "st.save", 330, 236, 168, 22, "G\u00dc\u00c7LER\u0130 KAYDET", 0x2e9e5b, true, "Ayarlar\u0131 kaydet");
}

function page_set(X, g, ui)
{
    var cf = X.cf;
    var i;
    var en = flt(X, "enerji", cf.enerji ? "1" : "0") === "1";
    var ar = flt(X, "arazi", cf.arazi ? "1" : "0") === "1";
    var op = flt(X, "oyun", cf.oyuncular ? "1" : "0") === "1";

    dcard(g, 124, 52, 190, 232, ACC, false);
    T(g, "GENEL AYARLAR", 134, 60, GOLD, 0);
    dtog(g, ui, "flt.enerji.1", 134, 72, 82, 15, "Enerji: A\u00e7\u0131k", en, ACC);
    dtog(g, ui, "flt.enerji.0", 220, 72, 84, 15, "S\u0131n\u0131rs\u0131z", !en, ACC);
    dslider(g, ui, X, "n_maxEn", "Azami enerji", 134, 94, 170, 50, 500, cf.maxEn, "");
    dslider(g, ui, X, "n_regen", "Yenilenme (enerji/sn)", 134, 120, 170, 1, 20, cf.regen, "");
    dslider(g, ui, X, "n_dmgX", "Hasar \u00e7arpan\u0131", 134, 146, 170, 25, 400, cf.dmgX, "%");
    dslider(g, ui, X, "n_menzil", "I\u015f\u0131n / hedef menzili", 134, 172, 170, 20, 120, cf.menzil, " blok");
    dtog(g, ui, "flt.arazi.0", 134, 204, 82, 15, "Arazi: Korunur", !ar, ACC);
    dtog(g, ui, "flt.arazi.1", 220, 204, 84, 15, "Arazi: Hasar", ar, 0xe53935);
    dtog(g, ui, "flt.oyun.1", 134, 224, 82, 15, "Oyuncuya hasar", op, ACC);
    dtog(g, ui, "flt.oyun.0", 220, 224, 84, 15, "Sadece varl\u0131k", !op, ACC);
    dbtn(g, ui, "cf.save", 134, 250, 82, 20, "KAYDET", 0x2e9e5b, true, "Ayarlar\u0131 kaydet");
    dbtn(g, ui, "cf.reset", 222, 250, 82, 20, "SIFIRLA", 0x7a6a8a, true, "Varsay\u0131lana d\u00f6n");

    dcard(g, 322, 52, 186, 232, GOLD, false);
    T(g, "YETK\u0130L\u0130LER", 332, 60, GOLD, 0);
    T(g, cf.auth.length === 0 ? "Liste bo\u015f: herkes kullanabilir" : "Yaln\u0131zca bu oyuncular kullan\u0131r", 332, 72, 0x8a7a9a, 0);

    for (i = 0; i < Math.min(7, cf.auth.length); i++)
    {
        var y = 86 + i * 20;

        g.gradient(332, y, 166, 16, C(0xc0, 0x24183a), C(0xc0, 0x120b1e));
        edge(g, 332, y, 166, 16, 0x4a3466, 0x90);
        g.rect(336, y + 5, 6, 6, C(0xff, X.c.getServer().getPlayer(String(cf.auth[i])) ? 0x69f0ae : 0x4a3a5a));
        T(g, clip(cf.auth[i], 16), 346, y + 4, 0xffffff, 0);
        dbtn(g, ui, "cf.del." + i, 458, y + 2, 36, 12, "Kald\u0131r", 0xc0392b, true, "Yetkiyi kald\u0131r");
    }

    T(g, "Yeni yetkili:", 332, 236, 0xcdbfe3, 0);
    X.cur.push("aname");

    var tb = ui.textbox(inp(X, "aname")).id("in.aname").maxLength(24);

    A(tb, 332, 248, 120, 16);
    tb.tooltip("Yetki verilecek oyuncu ad\u0131");
    dbtn(g, ui, "cf.add", 458, 248, 40, 16, "EKLE", 0x2e9e5b, true, "Listeye ekle");
}

var GUIDE = {
    powers: [
        ["G\u00dc\u00c7 YUMRU\u011eU", "Bakt\u0131\u011f\u0131n varl\u0131\u011fa dev bir yumruk atar: a\u011f\u0131r hasar ve b\u00fcy\u00fck savrulma. Kimse yoksa \u00f6n\u00fcndeki herkesi \u015fok dalgas\u0131yla iter."],
        ["G\u00dc\u00c7 I\u015eINI", "Mor \u0131\u015f\u0131n bakt\u0131\u011f\u0131n yeri izler. Hattaki herkes hasar al\u0131r ve itilir. I\u015f\u0131n blokta durur; enerji saniyede harcan\u0131r, bitince \u0131\u015f\u0131n kesilir."],
        ["YER PAR\u00c7ALAMA", "Yere vurursun: \u00e7evrendeki herkes havaya f\u0131rlar ve hasar al\u0131r. Merkeze yak\u0131n olan daha \u00e7ok zarar g\u00f6r\u00fcr."],
        ["A\u015eIRI Y\u00dcKLEME", "G\u00fc\u00e7, diren\u00e7, h\u0131z, z\u0131plama ve h\u0131z (kazma) g\u00fc\u00e7lenir; mor aura \u00e7\u0131kar. Enerji saniyede harcan\u0131r."],
        ["NOVA", "\u00c7evreden g\u00fc\u00e7 \u00e7ekersin (yava\u015flars\u0131n), sonra devasa k\u00fcre \u015feklinde patlar. Yar\u0131\u00e7ap i\u00e7indeki herkes savrulur."]
    ],
    safe: [
        ["Arazi", "Arazi hasar\u0131 varsay\u0131lan olarak KAPALIDIR: hi\u00e7bir blok yok olmaz. Ayarlar'dan a\u00e7\u0131labilir."],
        ["Oyuncular", "G\u00fc\u00e7ler oyunculara da hasar verir. Ayarlar'dan 'Sadece varl\u0131k' se\u00e7ilirse oyuncular etkilenmez."],
        ["Hasar \u00e7arpan\u0131", "T\u00fcm hasarlar Ayarlar'daki y\u00fczdeyle \u00e7arp\u0131l\u0131r. Dengeyi buradan ayarlars\u0131n."],
        ["Yetki", "Yetkili listesi bo\u015fsa scripti \u00e7al\u0131\u015ft\u0131ran herkes kullan\u0131r. \u0130sim eklersen yaln\u0131zca onlar kullan\u0131r."]
    ],
    keys: [
        ["Panel", "'main' fonksiyonu bu paneli a\u00e7ar."],
        ["Tek tu\u015f", "'yumruk', 'isin', 'yerparcala', 'asiri', 'nova' ve 'dur' fonksiyonlar\u0131n\u0131 ayr\u0131 tu\u015flara ba\u011flayabilirsin."],
        ["I\u015f\u0131n", "'isin' tu\u015fu \u0131\u015f\u0131n\u0131 a\u00e7ar; tekrar bas\u0131nca keser. A\u00e7\u0131kken bakt\u0131\u011f\u0131n yeri izler."],
        ["Kurulum", "'boot' fonksiyonunu oyuncu giri\u015fi trigger'\u0131na ba\u011fla (iste\u011fe ba\u011fl\u0131)."]
    ]
};

function page_guide(X, g, ui)
{
    var sub = flt(X, "guide", "powers");
    var subs = [["powers", "G\u00fc\u00e7ler"], ["safe", "G\u00fcvenlik"], ["keys", "K\u0131sayollar"]];
    var i, k;

    for (i = 0; i < subs.length; i++) dtog(g, ui, "flt.guide." + subs[i][0], 124 + i * 100, 52, 96, 16, subs[i][1], sub === subs[i][0], GOLD);

    dcard(g, 124, 74, 384, 210, ACC, false);

    var y = 84;
    var items = GUIDE[sub];

    for (i = 0; i < items.length; i++)
    {
        T(g, items[i][0], 134, y, GOLD, 0);
        y += 11;

        var lines = wrapText(items[i][1], 64);

        for (k = 0; k < lines.length; k++) { T(g, lines[k], 134, y, 0xcdbfe3, 0); y += 10; }

        y += 7;
    }
}

var PAGE_FN = {stone: page_stone, powers: page_powers, set: page_set, guide: page_guide};

// ---------------------------------------------------------------- cizim
function render(c, p)
{
    var X = makeX(c, p);
    var v = X.v;
    var energy = enLeft(X.st, X.cf, X.uid);
    var P = pGet(X.uid);
    var ui = mappet.createUI(c, "handler").background();
    var g = ui.graphics().id("g").rxy(0.5, 0.5).wh(PW, PH).anchor(0.5);

    drawFrame(g, X, energy);
    drawSidebar(g, ui, X, P);

    try
    {
        PAGE_FN[v.pg](X, g, ui, energy, P);
    }
    catch (err)
    {
        mappet.getLogger().error("G\u00dc\u00c7 sayfa hatas\u0131 (" + v.pg + "): " + err);
        T(g, "Bu sayfa y\u00fcklenirken bir hata olu\u015ftu: " + clip(err, 60), 316, 150, 0xff8a80, 0.5);
    }

    drawToast(g, X);

    v.msg = "";
    v.cur = X.cur;

    setView(X.name, v);
    p.openUI(ui);
}

// ---------------------------------------------------------------- islemler
function act_nav(X, a) { X.v.pg = a[1]; }
function act_flt(X, a) { X.v.f[a[1]] = a[2]; }

function syncSets(X)
{
    var s = X.set;
    var v = X.v["in"];

    if (v.n_pnF !== undefined) s.pnF = clamp(Math.round(Number(v.n_pnF)), 1, 5);
    if (v.n_bmS !== undefined) s.bmS = clamp(Math.round(Number(v.n_bmS)), 2, 10);
    if (v.n_slR !== undefined) s.slR = clamp(Math.round(Number(v.n_slR)), 4, 20);
    if (v.n_nvR !== undefined) s.nvR = clamp(Math.round(Number(v.n_nvR)), 8, 30);
    if (v.n_ovL !== undefined) s.ovL = clamp(Math.round(Number(v.n_ovL)), 1, 4);

    setsSet(X.st, X.uid, s);
}

function act_st(X, a)
{
    if (a[1] === "save")
    {
        syncSets(X);

        return res(true, "G\u00fc\u00e7 ayarlar\u0131 kaydedildi.");
    }
}

function act_ps(X, a)
{
    var verb = a[1];
    var r;

    syncSets(X);
    X.set = setsGet(X.st, X.uid);

    if (verb === "pn") r = castPunch(X.c, X.p);
    else if (verb === "sl") r = castSlam(X.c, X.p);
    else if (verb === "nv") r = castNova(X.c, X.p);
    else if (verb === "bm")
    {
        var was = pGet(X.uid).bm > 0;

        r = toggleBeam(X.c, X.p);

        if (r.ok && !was)
        {
            try { X.p.closeUI(); } catch (e) {}

            return false;
        }

        return r;
    }
    else if (verb === "ov") return toggleOverdrive(X.c, X.p);
    else if (verb === "dur") return castStop(X.c, X.p);
    else return false;

    if (r.ok)
    {
        try { X.p.closeUI(); } catch (e2) {}

        return false;
    }

    return r;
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

        return res(true, "Ayarlar varsay\u0131lana d\u00f6nd\u00fc.");
    }

    if (a[1] === "add")
    {
        var nm = trim(inp(X, "aname"));

        if (nm.length < 2) return res(false, "Bir oyuncu ad\u0131 yaz.");
        if (cf.auth.length > 0 && isAuth(cf, nm)) return res(false, "Bu oyuncu zaten listede.");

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
        o.enerji = flt(X, "enerji", cf.enerji ? "1" : "0") === "1";
        o.arazi = flt(X, "arazi", cf.arazi ? "1" : "0") === "1";
        o.oyuncular = flt(X, "oyun", cf.oyuncular ? "1" : "0") === "1";
        o.maxEn = clamp(numIn(X, "n_maxEn", cf.maxEn), 50, 500);
        o.regen = clamp(numIn(X, "n_regen", cf.regen), 1, 20);
        o.dmgX = clamp(numIn(X, "n_dmgX", cf.dmgX), 25, 400);
        o.menzil = clamp(numIn(X, "n_menzil", cf.menzil), 20, 120);
        jset(st, NS + "cfg", o);

        return res(true, "Ayarlar kaydedildi.");
    }
}

function panel(c)
{
    var p = c.getSubject();
    var cf = cfgGet(S(c));

    if (!isAuth(cf, String(p.getName())))
    {
        say(p, res(false, "Bu g\u00fcce eri\u015fimin yok. (Ad\u0131n: " + p.getName() + ")"));

        return;
    }

    render(c, p);
}

function main(c) { panel(c); }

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
            mappet.getLogger().error("G\u00dc\u00c7 i\u015flem hatas\u0131 (" + X.last + "): " + err);
            r = res(false, "\u0130\u015flem s\u0131ras\u0131nda bir hata olu\u015ftu.");
        }

        if (r === false) redraw = false;
        else if (r && r.text !== undefined) toast(X, r);
    }

    setView(X.name, X.v);

    if (redraw) render(c, p);
}

var ACT = {nav: act_nav, flt: act_flt, st: act_st, ps: act_ps, cf: act_cf};