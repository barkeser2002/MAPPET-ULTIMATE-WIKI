// =====================================================================
//  GRAND MASTER'IN MASKES\u0130  -  Mappet script (server-side)
//  Dosya adi: grand_master_mask.js
//
//  Efsane gucu: "Kendisi bir maskeye sahiptir. Bu maskeyi takan kisileri
//  GRAND MASTER goremez. Bu maskeyi takan kisiler GRAND MASTER'i 20
//  saniyeligine carptirabilir."
//
//  main(c)  -> Muhur Atolyesi / Guc Paneli GUI'sini acar
//  power(c) -> GUI acmadan gucu kullanir (bir tusa baglanabilir)
//  boot(c)  -> "oyuncu girisi" trigger'ina bagla; gozcu donguyu baslatir
//
//  Nasil calisir?
//   - Atolyeden envanterdeki herhangi bir esya "muhurlenir" (esyaya gizli
//     bir NBT isareti, ad, aciklama ve istege bagli parilti eklenir).
//   - Gozcu dongu, KAFASINDA muhurlu esya olan oyunculari izler. Maskeli biri
//     Grand Master'in bakis acisinda ve menzilinde ise Grand Master'in gozu
//     kararir (Kor etkisi): onu goremez.
//   - Maskeyi takan kisi, GUI'den (veya power) Grand Master'i carptirir:
//     secilen sure boyunca hareket edemez, kazamaz, vuramaz.
//
//  Turkce karakterler \u kodlariyla yazilidir, dosya kodlamasi fark etmez.
// =====================================================================

var CFG = {
    grandMasters: ["OyuncuAdi"],   // gozunden kaybolunan kisi(ler); GUI'den de degistirilebilir
    forgers: [],                  // muhur basabilecek oyuncular (+ Athena yoneticileri ve RP yetkilileri)
    owners: [],                   // ayarlari degistirebilen yoneticiler (+ Athena yoneticileri)
    hideMode: "blind",            // blind = Kor etkisi | invis = maskeli gorunmez olur | both | off
    range: 40,                    // menzil (blok)
    cone: 110,                    // Grand Master'in "gorus acisi" (derece, tam aci)
    stunSeconds: 20,              // carptirma suresi
    cooldownSeconds: 90,          // maskeli kisinin gucu tekrar kullanma bekleme suresi
    stunLevel: 6                  // yavaslik seviyesi: 2 hafif, 4 orta, 6 tam hareketsiz
};

var TAG = "AthenaGrandMask";
var NS = "gmask.";
var ATH = "athena.";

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

function fmtDate(ms)
{
    var d = new Date(ms);

    return two(d.getDate()) + "." + two(d.getMonth() + 1) + " " + two(d.getHours()) + ":" + two(d.getMinutes());
}

function secLeft(until)
{
    return Math.max(0, Math.ceil((until - nowMs()) / 1000));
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

function say(p, color, text)
{
    p.send(mappet.style("dark_purple", "bold") + "[Maske] " + mappet.style("reset") + mappet.style(color) + text);
}

function sfx(p, id, pitch)
{
    var pos = p.getPosition();

    p.playSound(id, pos.x, pos.y, pos.z, 1.0, pitch);
}

function titleTo(p, title, sub)
{
    p.sendTitleDurations(5, 60, 15);
    p.sendTitle(title);
    p.sendSubtitle(sub);
}

// ---------------------------------------------------------------- ayarlar (calisma zamani)
function cfgGet(st)
{
    var o = jget(st, NS + "cfg", {});
    var c = {
        gms: o.gms || CFG.grandMasters, hideMode: o.hideMode || CFG.hideMode, range: o.range || CFG.range,
        cone: o.cone || CFG.cone, stun: o.stun || CFG.stunSeconds, cd: o.cd || CFG.cooldownSeconds,
        level: o.level || CFG.stunLevel
    };

    return c;
}

function isGM(cf, name)
{
    var low = String(name).toLowerCase();

    for (var i = 0; i < cf.gms.length; i++)
    {
        if (String(cf.gms[i]).toLowerCase() === low) return true;
    }

    return false;
}

function athRoles(st, uid)
{
    var raw = st.getString(ATH + "r." + uid);

    return (raw === null || raw === undefined || String(raw).length === 0) ? [] : String(raw).split(",");
}

function inList(list, name)
{
    var low = String(name).toLowerCase();

    for (var i = 0; i < list.length; i++)
    {
        if (String(list[i]).toLowerCase() === low) return true;
    }

    return false;
}

function permsOf(st, p)
{
    var uid = String(p.getUniqueId());
    var name = String(p.getName());
    var roles = athRoles(st, uid);
    var admin = inList(CFG.owners, name) || contains(roles, "admin");
    var forger = admin || inList(CFG.forgers, name) || contains(roles, "yet");

    return {admin: admin, forger: forger};
}

// ---------------------------------------------------------------- maske mantigi
function headStack(p)
{
    try
    {
        var inv = p.getInventory();

        if (inv.size() < 40) return null;

        return inv.getStack(39);
    }
    catch (e) { return null; }
}

function isMask(s)
{
    try { return !!(s && !s.isEmpty() && s.hasData() && s.getData().has(TAG)); }
    catch (e) { return false; }
}

function wearsMask(p) { return isMask(headStack(p)); }

function dist(a, b)
{
    var dx = a.x - b.x, dy = a.y - b.y, dz = a.z - b.z;

    return Math.sqrt(dx * dx + dy * dy + dz * dz);
}

// hedef, bakan oyuncunun gorus acisinda mi?
function inView(viewer, target, coneDeg)
{
    var vp = viewer.getPosition(), tp = target.getPosition();
    var ex = vp.x, ey = vp.y + viewer.getEyeHeight(), ez = vp.z;
    var dx = tp.x - ex, dy = tp.y + 1.0 - ey, dz = tp.z - ez;
    var len = Math.sqrt(dx * dx + dy * dy + dz * dz);

    if (len < 1.0) return true;

    var yaw = viewer.getYaw() * Math.PI / 180, pitch = viewer.getPitch() * Math.PI / 180;
    var lx = -Math.sin(yaw) * Math.cos(pitch), ly = -Math.sin(pitch), lz = Math.cos(yaw) * Math.cos(pitch);
    var dot = (dx * lx + dy * ly + dz * lz) / len;

    return dot >= Math.cos((coneDeg / 2) * Math.PI / 180);
}

function sameWorld(a, b)
{
    try { return a.getDimension() === b.getDimension(); }
    catch (e) { return true; }
}

function applyFx(p, potion, ticks, amp)
{
    p.applyPotion(mappet.getPotion(potion), ticks, amp, false);
}

// Gozcu dongu: maskeli kisileri Grand Master'dan gizler
function guard(c)
{
    var st = S(c);
    var cf = cfgGet(st);
    var list = c.getServer().getAllPlayers();
    var gms = [], masked = [];
    var i, j;

    mappet.set(NS + "beat", nowMs());

    for (i = 0; i < list.size(); i++)
    {
        var pl = list.get(i);

        if (isGM(cf, String(pl.getName()))) gms.push(pl);
        else if (wearsMask(pl)) masked.push(pl);
    }

    try
    {
        if (cf.hideMode !== "off" && gms.length > 0 && masked.length > 0)
        {
            for (i = 0; i < gms.length; i++)
            {
                var gm = gms[i];
                var seen = false;

                for (j = 0; j < masked.length; j++)
                {
                    var mk = masked[j];

                    if (!sameWorld(gm, mk) || dist(gm.getPosition(), mk.getPosition()) > cf.range) continue;

                    if (cf.hideMode === "invis" || cf.hideMode === "both") applyFx(mk, "invisibility", 25, 0);

                    if ((cf.hideMode === "blind" || cf.hideMode === "both") && inView(gm, mk, cf.cone)) seen = true;
                }

                if (seen)
                {
                    applyFx(gm, "blindness", 30, 0);

                    var key = NS + "msg." + gm.getName();

                    if (nowMs() - gnum(key) > 4000)
                    {
                        mappet.set(key, nowMs());
                        gm.sendActionBar(mappet.style("dark_purple") + "Birinin varl\u0131\u011f\u0131n\u0131 hissediyorsun ama g\u00f6zlerin onu g\u00f6remiyor...");
                    }
                }
            }
        }
    }
    catch (err)
    {
        mappet.getLogger().error("MASKE g\u00f6zc\u00fc hatas\u0131: " + err);
    }

    c.scheduleScript("guard", gms.length > 0 ? 5 : 20);
}

function ensureGuard(c)
{
    if (nowMs() - gnum(NS + "beat") > 3000)
    {
        mappet.set(NS + "beat", nowMs());
        c.scheduleScript("guard", 5);
    }
}

function logAdd(st, kind, by, tg, note)
{
    var arr = jget(st, NS + "log", []);

    arr.unshift({t: nowMs(), k: kind, by: by, tg: tg, n: note});

    if (arr.length > 50) arr = arr.slice(0, 50);

    jset(st, NS + "log", arr);
}

// Maskeli kisinin Grand Master'i carptirmasi
function doStun(c, p)
{
    var st = S(c);
    var cf = cfgGet(st);
    var uid = String(p.getUniqueId());

    if (!wearsMask(p)) return res(false, "Kafanda Grand Master'\u0131n maskesi yok.");

    var cdKey = NS + "cd." + uid;
    var cdLeft = secLeft(gnum(cdKey));

    if (cdLeft > 0) return res(false, "G\u00fc\u00e7 hen\u00fcz haz\u0131r de\u011fil: " + cdLeft + " sn bekle.");

    var list = c.getServer().getAllPlayers();
    var best = null, bd = 1e9, online = false;

    for (var i = 0; i < list.size(); i++)
    {
        var gm = list.get(i);

        if (!isGM(cf, String(gm.getName()))) continue;

        online = true;

        if (!sameWorld(gm, p)) continue;

        var d = dist(gm.getPosition(), p.getPosition());

        if (d <= cf.range && d < bd) { best = gm; bd = d; }
    }

    if (!online) return res(false, "Grand Master \u015fu anda \u00e7evrimd\u0131\u015f\u0131.");
    if (!best) return res(false, "Grand Master menzilde de\u011fil (" + cf.range + " blok).");

    var gUid = String(best.getUniqueId());
    var stLeft = secLeft(gnum(NS + "st." + gUid));

    if (stLeft > 0) return res(false, "Grand Master zaten \u00e7arp\u0131lm\u0131\u015f durumda (" + stLeft + " sn).");

    var ticks = cf.stun * 20;

    applyFx(best, "slowness", ticks, cf.level);
    applyFx(best, "jump_boost", ticks, 128);
    applyFx(best, "mining_fatigue", ticks, 3);
    applyFx(best, "weakness", ticks, 3);

    try
    {
        var w = best.getWorld(), bp = best.getPosition();

        w.spawnParticles(mappet.getParticleType("magicCrit"), true, bp.x, bp.y + 1, bp.z, 60, 0.5, 0.9, 0.5, 0.2);
        w.spawnParticles(mappet.getParticleType("witchMagic"), true, bp.x, bp.y + 1, bp.z, 40, 0.4, 0.8, 0.4, 0.1);
    }
    catch (e) {}

    sfx(best, "minecraft:entity.lightning.thunder", 1.2);
    sfx(p, "minecraft:entity.evocation_illager.cast_spell", 1.0);
    titleTo(best, "\u00c7ARPILDIN!", "G\u00f6r\u00fcnmeyen bir g\u00fc\u00e7 seni fel\u00e7 etti...");
    best.sendActionBar(mappet.style("dark_red", "bold") + "Hareket edemiyorsun! (" + cf.stun + " sn)");

    mappet.set(NS + "st." + gUid, nowMs() + cf.stun * 1000);
    mappet.set(cdKey, nowMs() + cf.cd * 1000);
    logAdd(st, "stun", String(p.getName()), String(best.getName()), cf.stun + " sn");

    c.setValue("gmName", String(best.getName()));
    c.scheduleScript("stunEnd", ticks);

    return res(true, String(best.getName()) + " " + cf.stun + " saniyeli\u011fine \u00e7arp\u0131ld\u0131!");
}

function stunEnd(c)
{
    var p = c.getServer().getPlayer(c.getValue("gmName"));

    if (p) p.sendActionBar(mappet.style("green") + "\u00c7arp\u0131lma etkisi sona erdi.");
}

function cancelStun(c, name)
{
    var gm = c.getServer().getPlayer(name);

    if (!gm) return false;

    var pots = ["slowness", "jump_boost", "mining_fatigue", "weakness"];

    for (var i = 0; i < pots.length; i++) gm.removePotion(mappet.getPotion(pots[i]));

    mappet.set(NS + "st." + String(gm.getUniqueId()), 0);

    return true;
}

// ---------------------------------------------------------------- muhurleme
function sealStack(st, stack, name, byName, glint, unbreakable)
{
    var copy = stack.copy();

    copy.setCount(1);

    var d = copy.hasData() ? copy.getData() : mappet.createCompound();
    var flags = 0;

    d.setInt(TAG, 1);
    d.setString(TAG + "By", byName);

    if (glint)
    {
        try
        {
            var g = mappet.createCompound("{ench:[{id:0s,lvl:1s}]}");

            d.setList("ench", g.getList("ench"));
            flags += 1;
        }
        catch (e) {}
    }

    if (unbreakable) flags += 4;

    if (flags) d.setInt("HideFlags", flags);

    copy.setData(d);
    copy.setDisplayName(name);
    copy.addLore("");
    copy.addLore(mappet.style("dark_purple", "bold") + "Efsane G\u00fc\u00e7: Hi\u00e7bir Y\u00fcz");
    copy.addLore(mappet.style("gray") + "Bu maskeyi takan ki\u015fi GRAND MASTER'\u0131n g\u00f6z\u00fcnden kaybolur.");
    copy.addLore(mappet.style("gray") + "Takan ki\u015fi GRAND MASTER'\u0131 " + cfgGet(st).stun + " saniyeli\u011fine \u00e7arpt\u0131rabilir.");
    copy.addLore(mappet.style("dark_gray") + "Kaleyi korur, y\u00fcceli\u011fi korur.");

    if (unbreakable) copy.setUnbreakable(true);

    return copy;
}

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


CW = 484;
BTN.blue = 0x6a3fb0;
BTN.gold = 0xa8741a;
BTN.neu = 0x2c2438;

// ---------------------------------------------------------------- ekran durumu
function getView(name)
{
    var v = {pg: "", f: {}, pn: {}, "in": {}, cur: [], msg: "", mok: 1, slot: -1, sig: ""};
    var raw = mappet.get(NS + "v." + name);

    if (raw !== null && raw !== undefined)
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
    var pm = permsOf(st, p);

    X.admin = pm.admin;
    X.forger = pm.forger;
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

    if (r.ok) sfx(X.p, "minecraft:entity.player.levelup", 1.0);
    else sfx(X.p, "minecraft:entity.villager.no", 1.0);
}

var TABS = [
    {id: "forge", n: "M\u00fch\u00fcr At\u00f6lyesi", need: "forger"},
    {id: "power", n: "G\u00fc\u00e7 Paneli"},
    {id: "log", n: "Kay\u0131tlar", need: "forger"},
    {id: "lore", n: "Efsane"},
    {id: "set", n: "Ayarlar", need: "admin"}
];

function tabOk(X, id)
{
    for (var i = 0; i < TABS.length; i++)
    {
        if (TABS[i].id !== id) continue;

        if (TABS[i].need === "forger") return X.forger;
        if (TABS[i].need === "admin") return X.admin;

        return true;
    }

    return false;
}

// ---------------------------------------------------------------- maske resmi (piksel sanati)
var ART = [
    "..SSSSSSSS..",
    ".SSSSSSSSSS.",
    "SSSSSSSSSSSS",
    "SSEESSSSEESS",
    "SSEESSSSEESS",
    "SSSSSSSSSSSS",
    ".SSSGGGGSSS.",
    "..SSSGGSSS..",
    "...SSSSSS...",
    "....SSSS...."
];

function drawMask(g, x, y, s, a)
{
    for (var r = 0; r < ART.length; r++)
    {
        for (var k = 0; k < ART[r].length; k++)
        {
            var ch = ART[r].charAt(k);

            if (ch === ".") continue;

            var col = ch === "E" ? 0x7df9ff : (ch === "G" ? 0xffc857 : (r < 2 ? 0x6d3fb0 : 0x4a2a7a));

            g.rect(x + k * s, y + r * s, s, s, C(a, col));
        }
    }
}

// ---------------------------------------------------------------- cizim
function render(c, p)
{
    var X = makeX(c, p);
    var v = X.v;

    if (!v.pg || !tabOk(X, v.pg)) v.pg = X.forger ? "forge" : "power";

    var PW = 520, PH = 300;
    var ui = mappet.createUI(c, "handler").background();
    var g = ui.graphics().rxy(0.5, 0.5).wh(PW, PH).anchor(0.5);

    g.shadow(4, 4, PW - 8, PH - 8, C(0xaa, 0x000000), C(0x00, 0x000000), 12);
    g.rect(0, 0, PW, PH, C(0xf6, 0x0b0713));
    g.gradient(0, 0, PW, 34, C(0xff, 0x3a1a63), C(0xf6, 0x0b0713));
    g.rect(0, 34, PW, 1, C(0xff, 0xffc857));
    g.rect(0, 35, PW, 1, C(0x40, 0xffc857));
    g.rect(0, 0, 3, PH, C(0xff, 0x8e44ff));
    g.rect(PW - 3, 0, 3, PH, C(0x70, 0x8e44ff));
    drawMask(g, PW - 200, 74, 14, 0x14);
    drawMask(g, 12, 7, 2, 0xff);
    g.text("GRAND MASTER'IN MASKES\u0130", 44, 8, 0xffffff);
    g.text("Hi\u00e7bir Y\u00fcz  \u2022  Efsane G\u00fc\u00e7", 44, 20, 0xb388ff);
    g.text(X.name + (X.admin ? "  \u2022  Y\u00f6netici" : (X.forger ? "  \u2022  M\u00fch\u00fcrc\u00fc" : "")), PW - 14, 14, 0xffc857, 1, 0);
    g.rect(12, PH - 24, PW - 24, 1, C(0x30, 0xffffff));
    g.text("Kaleyi korur, y\u00fcceli\u011fi korur.", PW / 2, PH - 15, 0x4a3f62, 0.5, 0);

    var tabs = ui.row(3);

    tabs.getCurrent().rx(0.5).ry(0.5, -PH / 2 + 40).wh(PW - 24, 18).anchor(0.5, 0);

    for (var i = 0; i < TABS.length; i++)
    {
        if (!tabOk(X, TABS[i].id)) continue;

        tabs.button(TABS[i].n).id("nav." + TABS[i].id).h(18).background(v.pg === TABS[i].id ? BTN.blue : 0x241a36);
    }

    var col = ui.column(3, 4);

    col.getCurrent().scroll().rx(0.5).ry(0.5, -PH / 2 + 64).wh(PW - 24, PH - 92).anchor(0.5, 0);

    try
    {
        PAGE_FN[v.pg](X, col);
    }
    catch (err)
    {
        mappet.getLogger().error("MASKE sayfa hatas\u0131 (" + v.pg + "): " + err);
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
    return col.text(text).h(Math.max(16, 12 * Math.ceil(text.length / 80) + 4)).color(color, false).background(bg === undefined ? C(0x44, 0x1c1030) : bg);
}

// ---------------------------------------------------------------- sayfalar
function onlineGMs(c, cf)
{
    var list = c.getServer().getAllPlayers();
    var out = [];

    for (var i = 0; i < list.size(); i++)
    {
        if (isGM(cf, String(list.get(i).getName()))) out.push(list.get(i));
    }

    return out;
}

function page_power(X, col)
{
    var cf = cfgGet(X.st);
    var wearing = wearsMask(X.p);
    var cd = secLeft(gnum(NS + "cd." + X.uid));
    var gms = onlineGMs(X.c, cf);
    var me = isGM(cf, X.name);
    var i;

    head(col, "G\u00fc\u00e7 Paneli");

    card(col, [
        ["Maske durumu: " + (wearing ? "KAFANDA TAKILI" : "tak\u0131l\u0131 de\u011fil"), wearing ? 0x69f0ae : 0xff8a80],
        [wearing ? "Grand Master seni g\u00f6remiyor." : "M\u00fch\u00fcrl\u00fc bir e\u015fyay\u0131 kafana tak (ba\u015fl\u0131k yuvas\u0131).", wearing ? 0xb388ff : 0x90a4ae]
    ], C(0x66, 0x2a1450));

    stats(col, [
        ["Menzil", cf.range + " blok", 0x81d4fa],
        ["\u00c7arpma s\u00fcresi", cf.stun + " sn", 0xffc857],
        ["Bekleme", cf.cd + " sn", 0xce93d8],
        ["Haz\u0131r m\u0131?", cd > 0 ? cd + " sn" : "HAZIR", cd > 0 ? 0xff8a80 : 0x69f0ae]
    ]);

    head(col, "Grand Master");

    if (gms.length === 0) line(col, "\u015eu anda \u00e7evrimd\u0131\u015f\u0131.", 0x78909c);

    var target = null;

    for (i = 0; i < gms.length; i++)
    {
        var gm = gms[i];
        var near = sameWorld(gm, X.p) ? dist(gm.getPosition(), X.p.getPosition()) : 9999;
        var stl = secLeft(gnum(NS + "st." + String(gm.getUniqueId())));

        if (near <= cf.range && (!target || near < target.d)) target = {p: gm, d: near};

        if (me && String(gm.getUniqueId()) === X.uid) near = 0;

        entry(col, {
            t1: String(gm.getName()), c1: 0xffc857,
            t2: stl > 0 ? "\u00c7ARPILMI\u015e: " + stl + " sn kald\u0131" : (near < 9000 ? Math.round(near) + " blok uzakta" : "ba\u015fka boyutta"),
            c2: stl > 0 ? 0xff5252 : 0x90a4ae,
            r1: near <= cf.range ? "MENZ\u0130LDE" : "uzak", rc: near <= cf.range ? 0x69f0ae : 0x90a4ae, rw: 70, h: 26
        });
    }

    gap(col, 2);

    var reason = "";

    if (!wearing) reason = "\u00d6nce maskeyi kafana takmal\u0131s\u0131n.";
    else if (cd > 0) reason = "G\u00fc\u00e7 dinleniyor: " + cd + " sn.";
    else if (gms.length === 0) reason = "Grand Master \u00e7evrimd\u0131\u015f\u0131.";
    else if (!target) reason = "Grand Master menzilde de\u011fil.";
    else if (secLeft(gnum(NS + "st." + String(target.p.getUniqueId()))) > 0) reason = "Grand Master zaten \u00e7arp\u0131lm\u0131\u015f.";

    var r = col.row(3);

    r.getCurrent().h(28);
    r.button("\u26A1 GRAND MASTER'I \u00c7ARP  (" + cf.stun + " sn)").id("pw.stun").h(28)
     .background(reason ? 0x2a2a33 : 0x7b2fd6).enabled(!reason);

    line(col, reason ? reason : "G\u00fc\u00e7 haz\u0131r! Butona bas ya da 'power' tu\u015funu kullan.", reason ? 0xffab91 : 0x69f0ae, 11);

    if (me) textBlock(col, "Sen Grand Master's\u0131n: maskeyi takanlar menzilinde ve bak\u0131\u015f a\u00e7\u0131nda oldu\u011funda g\u00f6zlerin karar\u0131r, onlar\u0131 g\u00f6remezsin. Maske sahipleri seni " + cf.stun + " saniyeli\u011fine \u00e7arpt\u0131rabilir.", 0xcfd8dc, C(0x55, 0x3a1a63));

    if (X.forger)
    {
        head(col, "Maskeli Oyuncular (\u00e7evrimi\u00e7i)");

        var list = X.c.getServer().getAllPlayers();
        var n = 0;

        for (i = 0; i < list.size(); i++)
        {
            if (!wearsMask(list.get(i))) continue;

            n++;
            entry(col, {t1: String(list.get(i).getName()), c1: 0xffffff, t2: "Maske tak\u0131l\u0131", c2: 0xb388ff, h: 22});
        }

        if (n === 0) line(col, "\u015eu anda maske takan kimse yok.", 0x78909c);

        var stunned = false;

        for (i = 0; i < gms.length; i++)
        {
            if (secLeft(gnum(NS + "st." + String(gms[i].getUniqueId()))) > 0) stunned = true;
        }

        if (stunned)
        {
            var cr = col.row(3);

            cr.getCurrent().h(18);
            btn(cr, "\u00c7arp\u0131lmay\u0131 Kald\u0131r", "pw.cancel", BTN.bad, 140, 18);
        }
    }
}

function sealedInInventory(p)
{
    var inv = p.getInventory();
    var out = [];

    for (var i = 0; i < inv.size(); i++)
    {
        var s = inv.getStack(i);

        if (isMask(s)) out.push({slot: i, s: s});
    }

    return out;
}

function sig(s)
{
    return s.getItem().getId() + ":" + s.getMeta() + ":" + (s.hasData() ? s.getData().stringify() : "");
}

function page_forge(X, col)
{
    var inv = X.p.getInventory();
    var picked = null;
    var i;

    head(col, "M\u00fch\u00fcr At\u00f6lyesi");
    line(col, "Envanterindeki bir e\u015fyaya Grand Master'\u0131n Maskesi g\u00fcc\u00fcn\u00fc m\u00fch\u00fcrle. E\u015fya kafaya tak\u0131labilen bir e\u015fya olmal\u0131 (ba\u015fl\u0131k, kafa, balkaba\u011f\u0131, mod \u015fapkas\u0131...).", 0x78909c, 11);

    if (X.v.slot >= 0 && X.v.slot < inv.size())
    {
        var s = inv.getStack(X.v.slot);

        if (!s.isEmpty() && sig(s) === X.v.sig) picked = s;
    }

    if (picked === null)
    {
        X.v.slot = -1;
        X.v.sig = "";
    }

    var sealed = picked ? isMask(picked) : false;
    var wrap = col.row(16);

    wrap.getCurrent().h(150);

    var left = wrap.column(4);

    left.getCurrent().w(150);
    left.label("1) E\u015fya se\u00e7").h(11).color(0xb388ff);

    if (picked) left.item(picked).id("pick").wh(44, 44).tooltip("Ba\u015fka e\u015fya se\u00e7mek i\u00e7in t\u0131kla");
    else left.item().id("pick").wh(44, 44).tooltip("T\u0131kla ve envanterinden bir e\u015fya se\u00e7");

    var name = picked ? String(picked.getDisplayName()) : "";
    var info = picked
        ? name + "\n" + picked.getCount() + " adet\n" + (sealed ? "ZATEN M\u00dcH\u00dcRL\u00dc" : "M\u00fch\u00fcrlenebilir")
        : "Kutuya t\u0131klay\u0131p envanterinden bir e\u015fya se\u00e7. Y\u0131\u011f\u0131nsa tek bir tanesi m\u00fch\u00fcrlenir.";

    left.text(info).h(70).color(sealed ? 0xce93d8 : 0xb0bec5, false);

    var right = wrap.column(5);

    right.label("2) Ad ve g\u00f6r\u00fcn\u00fcm").h(11).color(0xb388ff);

    if (X.v["in"].mname === undefined) X.v["in"].mname = "Grand Master'\u0131n Maskesi";

    input(right, X, "mname", "M\u00fch\u00fcrl\u00fc e\u015fyan\u0131n ad\u0131", 40);
    chips(right, X, "fg", [["1", "Par\u0131lt\u0131: A\u00e7\u0131k"], ["0", "Par\u0131lt\u0131: Kapal\u0131"]], flt(X, "fg", "1"));
    chips(right, X, "fu", [["1", "K\u0131r\u0131lmaz: Evet"], ["0", "K\u0131r\u0131lmaz: Hay\u0131r"]], flt(X, "fu", "1"));

    var br = right.row(4);

    br.getCurrent().h(22);
    br.button("M\u00fch\u00fcrle").id("mk.seal").h(22).background(0x7b2fd6).enabled(picked !== null && !sealed);
    br.button("M\u00fchr\u00fc Kald\u0131r").id("mk.unseal").h(22).background(0x8e2f2f).enabled(sealed);
    br.button("Temizle").id("mk.clear").w(60).h(22).background(BTN.neu);

    var have = sealedInInventory(X.p);

    head(col, "Envanterimdeki M\u00fch\u00fcrl\u00fc E\u015fyalar (" + have.length + ")");

    if (have.length === 0) line(col, "Envanterinde m\u00fch\u00fcrl\u00fc e\u015fya yok.", 0x78909c);

    for (i = 0; i < Math.min(5, have.length); i++)
    {
        entry(col, {
            item: have[i].s, t1: String(have[i].s.getDisplayName()), c1: 0xce93d8,
            t2: "Slot " + have[i].slot + (have[i].slot === 39 ? "  \u2022  kafanda" : "") + "  \u2022  M\u00fch\u00fcrleyen: " + (have[i].s.getData().has(TAG + "By") ? have[i].s.getData().getString(TAG + "By") : "?"),
            btn: [["Se\u00e7", "mk.sel." + have[i].slot, BTN.blue, 40]]
        });
    }
}

function page_log(X, col)
{
    var arr = jget(X.st, NS + "log", []);
    var names = {seal: "M\u00dcH\u00dcR", unseal: "M\u00dcH\u00dcR KALDIRILDI", stun: "\u00c7ARPTI"};
    var cols = {seal: 0xce93d8, unseal: 0xff8a80, stun: 0xffc857};

    head(col, "Kay\u0131tlar");

    if (arr.length === 0)
    {
        line(col, "Hen\u00fcz kay\u0131t yok.", 0x78909c);

        return;
    }

    var rg = prange(X, "log", arr.length, 7);

    for (var i = rg.from; i < rg.to; i++)
    {
        var o = arr[i];

        entry(col, {
            t1: o.by + (o.tg ? "  \u2192  " + o.tg : ""), c1: 0xffffff,
            t2: fmtDate(o.t) + "  \u2022  " + o.n,
            r1: names[o.k], rc: cols[o.k], rw: 110, h: 24
        });
    }

    pager(col, "log", rg);
}

function page_lore(X, col)
{
    head(col, "Hi\u00e7bir Y\u00fcz");

    textBlock(col, "Kendisi bir maskeye sahiptir. Kendisine ait kalede bu maskeyi korumal\u0131 ve y\u00fcceli\u011fini korumal\u0131d\u0131r.", 0xffe082, C(0x55, 0x3a1a63));
    textBlock(col, "Bu maskeyi takan ki\u015fileri GRAND MASTER g\u00f6remez.", 0xcfd8dc);
    textBlock(col, "Bu maskeyi takan ki\u015filer GRAND MASTER'\u0131 " + cfgGet(X.st).stun + " saniyeli\u011fine \u00e7arpt\u0131rabilir.", 0xcfd8dc);

    gap(col, 4);
    head(col, "Nas\u0131l kullan\u0131l\u0131r?");
    textBlock(col, "1) Yetkililer, M\u00fch\u00fcr At\u00f6lyesi'nden bir e\u015fyay\u0131 m\u00fch\u00fcrler.", 0xb0bec5);
    textBlock(col, "2) E\u015fyay\u0131 kafana tak. Grand Master menzilde ve bak\u0131\u015f a\u00e7\u0131nda oldu\u011funda g\u00f6zleri karar\u0131r, seni g\u00f6remez.", 0xb0bec5);
    textBlock(col, "3) G\u00fc\u00e7 Paneli'nden ya da 'power' tu\u015fuyla Grand Master'\u0131 \u00e7arpt\u0131r: hareket edemez, kazamaz, vuramaz.", 0xb0bec5);
    textBlock(col, "Not: Maske, kalenin ve efsanenin simgesidir. Onu korumak, onu ta\u015f\u0131yanlar\u0131n g\u00f6revidir.", 0x90a4ae, C(0x33, 0x1c1030));
}

function page_set(X, col)
{
    var cf = cfgGet(X.st);
    var i;

    head(col, "Ayarlar (Y\u00f6netici)");

    line(col, "G\u00f6z\u00fcnden kaybolunan ki\u015filer (Grand Master)", 0x90a4ae);

    for (i = 0; i < cf.gms.length; i++)
    {
        entry(col, {t1: cf.gms[i], c1: 0xffc857, t2: onlinePlayerName(X.c, cf.gms[i]) ? "\u00e7evrimi\u00e7i" : "\u00e7evrimd\u0131\u015f\u0131", h: 22,
                    btn: [["Kald\u0131r", "cf.rem." + i, BTN.bad, 52]]});
    }

    var r = col.row(3);

    r.getCurrent().h(16);
    X.cur.push("gmname");
    r.textbox(inp(X, "gmname")).id("in.gmname").h(16).tooltip("Oyuncu ad\u0131").maxLength(24);
    btn(r, "Ekle", "cf.add", BTN.ok, 50, 16);

    line(col, "Gizlenme bi\u00e7imi", 0x90a4ae);
    chips(col, X, "hm", [["blind", "G\u00f6z karar\u0131r"], ["invis", "Maskeli g\u00f6r\u00fcnmez"], ["both", "\u0130kisi birden"], ["off", "Kapal\u0131"]], flt(X, "hm", cf.hideMode));
    line(col, "\u00c7arp\u0131lma sertli\u011fi", 0x90a4ae);
    chips(col, X, "lv", [["2", "Hafif"], ["4", "Orta"], ["6", "Tam hareketsiz"]], flt(X, "lv", String(cf.level)));

    slider(col, X, "n_srange", "Menzil (blok)", 10, 120, cf.range);
    slider(col, X, "n_scone", "G\u00f6r\u00fc\u015f a\u00e7\u0131s\u0131 (derece)", 40, 180, cf.cone);
    slider(col, X, "n_sstun", "\u00c7arpma s\u00fcresi (sn)", 5, 60, cf.stun);
    slider(col, X, "n_scd", "Bekleme (sn)", 10, 600, cf.cd);

    var b = col.row(3);

    b.getCurrent().h(18);
    btn(b, "Ayarlar\u0131 Kaydet", "cf.save", BTN.ok);
    btn(b, "G\u00f6zc\u00fcy\u00fc Yeniden Ba\u015flat", "cf.restart", BTN.neu);
}

function onlinePlayerName(c, name)
{
    return !!c.getServer().getPlayer(String(name));
}

// ---------------------------------------------------------------- islemler
function act_nav(X, a) { X.v.pg = a[1]; }
function act_flt(X, a) { X.v.f[a[1]] = a[2]; X.v.pn[a[1]] = 0; }
function act_pg(X, a) { X.v.pn[a[1]] = Math.max(0, (X.v.pn[a[1]] || 0) + (a[2] === "n" ? 1 : -1)); }

function act_pick(X, a)
{
    if (!X.forger) return res(false, "Bu b\u00f6l\u00fcm yaln\u0131zca yetkililer i\u00e7indir.");

    var inv = X.p.getInventory();
    var slot = X.data.has("pick.slot") ? X.data.getInt("pick.slot") : -1;

    if (slot < 0 || slot >= inv.size()) return res(false, "Envanterindeki bir e\u015fyay\u0131 se\u00e7melisin.");

    var s = inv.getStack(slot);

    if (s.isEmpty()) return res(false, "Bu slot bo\u015f.");

    // istemciden gelen NBT'ye guvenme, esyayi sunucudaki envanterden oku
    X.v.slot = slot;
    X.v.sig = sig(s);
}

function act_mk(X, a)
{
    if (!X.forger) return res(false, "Bu i\u015flem i\u00e7in yetkin yok.");

    var st = X.st;
    var inv = X.p.getInventory();

    if (a[1] === "clear") { X.v.slot = -1; X.v.sig = ""; return; }

    if (a[1] === "sel")
    {
        var sl = parseInt(a[2], 10);
        var ss = inv.getStack(sl);

        if (ss.isEmpty()) return res(false, "Bu slot bo\u015f.");

        X.v.slot = sl;
        X.v.sig = sig(ss);

        return;
    }

    if (X.v.slot < 0 || X.v.slot >= inv.size()) return res(false, "\u00d6nce bir e\u015fya se\u00e7melisin.");

    var s = inv.getStack(X.v.slot);

    if (s.isEmpty() || sig(s) !== X.v.sig)
    {
        X.v.slot = -1;
        X.v.sig = "";

        return res(false, "Se\u00e7ilen e\u015fya de\u011fi\u015fti, l\u00fctfen tekrar se\u00e7.");
    }

    if (a[1] === "unseal")
    {
        if (!isMask(s)) return res(false, "Bu e\u015fya m\u00fch\u00fcrl\u00fc de\u011fil.");

        var copy = s.copy();
        var d = copy.getData();

        d.remove(TAG);
        d.remove(TAG + "By");
        copy.setData(d);
        inv.setStack(X.v.slot, copy);

        if (isMask(inv.getStack(X.v.slot))) return res(false, "M\u00fch\u00fcr kald\u0131r\u0131lamad\u0131.");

        logAdd(st, "unseal", X.name, "", String(copy.getDisplayName()));
        X.v.slot = -1;
        X.v.sig = "";

        return res(true, "M\u00fch\u00fcr kald\u0131r\u0131ld\u0131: g\u00fc\u00e7 sona erdi (ad ve a\u00e7\u0131klama kal\u0131r).");
    }

    if (a[1] === "seal")
    {
        if (isMask(s)) return res(false, "Bu e\u015fya zaten m\u00fch\u00fcrl\u00fc.");

        var nm = trim(inp(X, "mname"));

        if (nm.length < 2) nm = "Grand Master'\u0131n Maskesi";

        var sealed = sealStack(st, s, mappet.style("dark_purple", "bold") + nm, X.name, flt(X, "fg", "1") === "1", flt(X, "fu", "1") === "1");

        if (!isMask(sealed)) return res(false, "M\u00fch\u00fcr uygulanamad\u0131 (bu e\u015fyan\u0131n verisi de\u011fi\u015ftirilemiyor).");

        if (s.getCount() > 1)
        {
            var rest = s.copy();

            rest.setCount(s.getCount() - 1);
            inv.setStack(X.v.slot, rest);
            X.p.giveItem(sealed, true, true);
        }
        else
        {
            inv.setStack(X.v.slot, sealed);

            if (!isMask(inv.getStack(X.v.slot))) return res(false, "E\u015fya envantere yerle\u015ftirilemedi.");
        }

        logAdd(st, "seal", X.name, "", nm);
        X.v.slot = -1;
        X.v.sig = "";

        return res(true, "E\u015fya m\u00fch\u00fcrlendi! Kafana takan Grand Master'dan gizlenir.");
    }
}

function act_pw(X, a)
{
    if (a[1] === "stun") return doStun(X.c, X.p);

    if (a[1] === "cancel")
    {
        if (!X.forger) return res(false, "Bu i\u015flem i\u00e7in yetkin yok.");

        var gms = onlineGMs(X.c, cfgGet(X.st));
        var n = 0;

        for (var i = 0; i < gms.length; i++)
        {
            if (cancelStun(X.c, String(gms[i].getName()))) n++;
        }

        logAdd(X.st, "unseal", X.name, "", "\u00e7arp\u0131lma kald\u0131r\u0131ld\u0131");

        return res(n > 0, n > 0 ? "\u00c7arp\u0131lma etkisi kald\u0131r\u0131ld\u0131." : "Kald\u0131r\u0131lacak etki yok.");
    }
}

function act_cf(X, a)
{
    if (!X.admin) return res(false, "Bu i\u015flem yaln\u0131zca y\u00f6neticiler i\u00e7indir.");

    var st = X.st;
    var o = jget(st, NS + "cfg", {});
    var cf = cfgGet(st);

    if (a[1] === "add")
    {
        var nm = trim(inp(X, "gmname"));

        if (nm.length < 2) return res(false, "Bir oyuncu ad\u0131 yaz.");
        if (isGM(cf, nm)) return res(false, "Bu oyuncu zaten listede.");

        o.gms = cf.gms.concat([nm]);
        jset(st, NS + "cfg", o);
        clearIn(X, ["gmname"]);

        return res(true, nm + " listeye eklendi.");
    }

    if (a[1] === "rem")
    {
        var idx = parseInt(a[2], 10);

        if (cf.gms.length <= 1) return res(false, "En az bir Grand Master kalmal\u0131.");

        var out = [];

        for (var i = 0; i < cf.gms.length; i++)
        {
            if (i !== idx) out.push(cf.gms[i]);
        }

        o.gms = out;
        jset(st, NS + "cfg", o);

        return res(true, "Listeden kald\u0131r\u0131ld\u0131.");
    }

    if (a[1] === "restart")
    {
        mappet.set(NS + "beat", 0);
        ensureGuard(X.c);

        return res(true, "G\u00f6zc\u00fc d\u00f6ng\u00fc yeniden ba\u015flat\u0131ld\u0131.");
    }

    if (a[1] === "save")
    {
        o.hideMode = flt(X, "hm", cf.hideMode);
        o.level = parseInt(flt(X, "lv", String(cf.level)), 10);
        o.range = clamp(Math.round(Number(X.v["in"].n_srange === undefined ? cf.range : X.v["in"].n_srange)), 10, 120);
        o.cone = clamp(Math.round(Number(X.v["in"].n_scone === undefined ? cf.cone : X.v["in"].n_scone)), 40, 180);
        o.stun = clamp(Math.round(Number(X.v["in"].n_sstun === undefined ? cf.stun : X.v["in"].n_sstun)), 5, 60);
        o.cd = clamp(Math.round(Number(X.v["in"].n_scd === undefined ? cf.cd : X.v["in"].n_scd)), 10, 600);
        jset(st, NS + "cfg", o);

        return res(true, "Ayarlar kaydedildi.");
    }
}

// ---------------------------------------------------------------- girisler
function main(c)
{
    var p = c.getPlayer();

    if (!p) return;

    ensureGuard(c);
    render(c, p);
}

function boot(c) { ensureGuard(c); }

// GUI acmadan gucu kullanmak icin (tusa baglanabilir)
function power(c)
{
    var p = c.getPlayer();

    if (!p) return;

    var r = doStun(c, p);

    say(p, r.ok ? "light_purple" : "red", r.text);
    sfx(p, r.ok ? "minecraft:entity.player.levelup" : "minecraft:entity.villager.no", 1.0);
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
            mappet.getLogger().error("MASKE i\u015flem hatas\u0131 (" + X.last + "): " + err);
            r = res(false, "\u0130\u015flem s\u0131ras\u0131nda bir hata olu\u015ftu.");
        }

        if (r === false) redraw = false;
        else if (r && r.text !== undefined) toast(X, r);
    }

    setView(X.name, X.v);

    if (redraw) render(c, p);
}

var PAGE_FN = {forge: page_forge, power: page_power, log: page_log, lore: page_lore, set: page_set};
var ACT = {nav: act_nav, flt: act_flt, pg: act_pg, pick: act_pick, mk: act_mk, pw: act_pw, cf: act_cf};