// =====================================================================
//  TITAN POWER  -  Mappet script (server-side)
//  Dosya adi: titan_power.js
//
//  Ne yapar?
//   Titan Power ACIKKEN, yetkili oyuncu (OyuncuAdi) her yumruk attiginda
//       /mp event trigger @p ChosenOneAtesParcala
//   komutu calisir. KAPALIYKEN hicbir sey olmaz, yumruk normaldir.
//
//  Fonksiyonlar:
//   main(c)   -> Titan Power'i ACAR / KAPATIR (bir tusa bagla)
//   ac(c)     -> sadece acar            kapat(c) -> sadece kapatir
//   yumruk(c) -> Mappet'in SALDIRI / HASAR olayina bagla (komutu bu tetikler)
//   panel(c)  -> GUI panelini acar (durum, ayarlar, tani, rehber)
//
//  Kurulum ozeti:
//   1) main'i bir TUSA bagla (ac/kapat)
//   2) yumruk'u Mappet'te oyuncunun saldiri/hasar olayina bagla
//   3) Panel > Olaylar > Kalibrasyon ile bir kez "saldiran kim" ogret
//
//  Turkce karakterler \u kodlariyla yazilidir, dosya kodlamasi fark etmez.
// =====================================================================

var CFG = {
    yetkililer: ["oyuncuadi"],      // Titan Power'i acip kapatabilen / tetikleyebilen isimler
    komut: "mp event trigger @p ChosenOneAtesParcala",   // yumrukta calisacak komut (basinda / olmadan)
    oyuncuOlarak: true,            // true: komut "execute <oyuncu> ~ ~ ~ ..." ile OyuncuAdi'nin konumundan calisir
                                   //       (@p = ona en yakin oyuncu = kendisi). false: komut oldugu gibi calisir
    rol: "subject",                // olayda saldiran kimdir: subject | object | auto (kalibrasyon ogrenir)
    bekleme: 150,                  // ayni yumrugun iki kez tetiklenmesini onleyen bekleme (ms)
    girisKapali: false             // true: sunucu acilinca / oyuncu girince Titan Power kapali baslasin
};

var NS = "titan.";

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

function fmtDate(ms)
{
    var d = new Date(ms);

    return two(d.getDate()) + "." + two(d.getMonth() + 1) + " " + two(d.getHours()) + ":" + two(d.getMinutes()) + ":" + two(d.getSeconds());
}

function ago(t)
{
    var s = Math.floor((nowMs() - t) / 1000);

    if (s < 5) return "az \u00f6nce";
    if (s < 60) return s + " sn \u00f6nce";
    if (s < 3600) return Math.floor(s / 60) + " dk \u00f6nce";
    if (s < 86400) return Math.floor(s / 3600) + " sa \u00f6nce";

    return Math.floor(s / 86400) + " g\u00fcn \u00f6nce";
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

function sfx(p, id, vol, pitch)
{
    try
    {
        var pos = p.getPosition();

        p.playSound(id, pos.x, pos.y, pos.z, vol, pitch);
    }
    catch (e) {}
}

// ---------------------------------------------------------------- ayarlar / durum
function cfgGet(st)
{
    var o = jget(st, NS + "cfg", {});

    return {
        auth: o.auth || CFG.yetkililer,
        komut: (o.komut !== undefined && String(o.komut).length > 0) ? o.komut : CFG.komut,
        runAs: o.runAs === undefined ? CFG.oyuncuOlarak : !!o.runAs,
        rol: o.rol || CFG.rol,
        bekleme: o.bekleme === undefined ? CFG.bekleme : o.bekleme
    };
}

function isAuth(cf, name)
{
    var n = norm(name);

    for (var i = 0; i < cf.auth.length; i++)
    {
        if (norm(cf.auth[i]) === n) return true;
    }

    return false;
}

function isOn(st)
{
    var v = st.getNumber(NS + "on");

    if (v === 0 && !st.has(NS + "on")) return !CFG.girisKapali;

    return v === 1;
}

function setOn(st, on) { st.setNumber(NS + "on", on ? 1 : 0); }

function logAdd(st, kind, a, b, info)
{
    var arr = jget(st, NS + "log", []);

    arr.unshift({t: nowMs(), k: kind, a: a, b: b, i: info});

    if (arr.length > 20) arr = arr.slice(0, 20);

    jset(st, NS + "log", arr);
}

function entName(e)
{
    if (e === null || e === undefined) return "-";

    try { return String(e.getName()) + (e.isPlayer() ? " (oyuncu)" : " (varl\u0131k)"); }
    catch (err) { return "?"; }
}

function runCmd(c, cf, name, target)
{
    var cmd = String(cf.komut).replace(/^\s*\/+/, "");

    cmd = cmd.split("{oyuncu}").join(name).split("{hedef}").join(target);

    if (cf.runAs) cmd = "execute " + name + " ~ ~ ~ " + cmd;

    var r = 0;

    try { r = c.executeCommand(cmd); }
    catch (e) { r = -1; }

    return {r: r, cmd: cmd};
}

// ---------------------------------------------------------------- ac / kapat
function yetkiKontrol(c, p)
{
    var cf = cfgGet(S(c));

    if (isAuth(cf, String(p.getName()))) return true;

    p.send("\u00a7c[HATA] Titan Power'\u0131 kullanma yetkin yok! (Ad\u0131n: " + p.getName() + ")");

    return false;
}

function toggleTo(c, p, on)
{
    var st = S(c);

    setOn(st, on);
    logAdd(st, "toggle", String(p.getName()), "", on ? "A\u00c7ILDI" : "KAPATILDI");

    try
    {
        p.sendTitleDurations(5, 30, 10);
        p.sendTitle(on ? "\u00a76\u00a7lTITAN POWER" : "\u00a77\u00a7lTITAN POWER");
        p.sendSubtitle(on ? "\u00a7aA\u00c7IK  \u2022  yumruklar alevlenir" : "\u00a7cKAPALI  \u2022  yumruk normal");
    }
    catch (e) {}

    sfx(p, on ? "minecraft:entity.wither.spawn" : "minecraft:block.fire.extinguish", on ? 0.35 : 0.6, on ? 1.4 : 1.0);

    if (on)
    {
        try
        {
            var pos = p.getPosition();

            p.getWorld().spawnParticles(mappet.getParticleType("flame"), true, pos.x, pos.y + 1, pos.z, 40, 0.5, 0.8, 0.5, 0.05);
        }
        catch (e2) {}
    }
}

function main(c)
{
    var p = c.getSubject();

    if (!yetkiKontrol(c, p)) return;

    toggleTo(c, p, !isOn(S(c)));
}

function ac(c)
{
    var p = c.getSubject();

    if (yetkiKontrol(c, p)) toggleTo(c, p, true);
}

function kapat(c)
{
    var p = c.getSubject();

    if (yetkiKontrol(c, p)) toggleTo(c, p, false);
}

// ---------------------------------------------------------------- yumruk olayi
// Mappet'in saldiri / hasar olayina baglanir. Olayda iki varlik gelir:
// subject (birincil) ve object (ikincil). Hangisinin saldiran oldugu "rol" ayariyla belirlenir.
function yumruk(c)
{
    var st = S(c);
    var cf = cfgGet(st);
    var s = c.getSubject();
    var o = c.getObject();
    var sn = entName(s), on = entName(o);
    var sAuth = !!(s && s.isPlayer() && isAuth(cf, String(s.getName())));
    var oAuth = !!(o && o.isPlayer() && isAuth(cf, String(o.getName())));
    var now = nowMs();

    // kalibrasyon: OyuncuAdi'nin bir MOB'a vurdugu olay rolu ogretir
    var calib = jget(st, NS + "calib", null);

    if (calib && now < calib.until && (sAuth !== oAuth))
    {
        var other = sAuth ? o : s;

        if (other && !other.isPlayer())
        {
            var o2 = jget(st, NS + "cfg", {});

            o2.rol = sAuth ? "subject" : "object";
            jset(st, NS + "cfg", o2);
            st.reset(NS + "calib");
            logAdd(st, "calib", sn, on, "sald\u0131ran = " + o2.rol);

            return;
        }
    }

    var att = null, vic = null;

    if (cf.rol === "object") { att = o; vic = s; }
    else if (cf.rol === "auto") { att = sAuth ? s : (oAuth ? o : null); vic = sAuth ? o : s; }
    else { att = s; vic = o; }

    if (!att || !att.isPlayer() || !isAuth(cf, String(att.getName())))
    {
        // yetkili degil ya da yetkili sadece hasar alan taraf: gurultu yapma, sadece yetkili ilgili olaylari kaydet
        if (sAuth || oAuth) logAdd(st, "skip", sn, on, "sald\u0131ran yetkili de\u011fil");

        return;
    }

    if (!isOn(st)) { logAdd(st, "off", sn, on, "Titan Power kapal\u0131"); return; }

    if (now - gnum(NS + "last") < cf.bekleme) return;

    mappet.set(NS + "last", now);

    var name = String(att.getName());
    var tn = vic ? String(vic.getName()) : "";
    var r = runCmd(c, cf, name, tn);

    st.setNumber(NS + "cnt", st.getNumber(NS + "cnt") + 1);
    jset(st, NS + "lastrun", {t: now, r: r.r, cmd: r.cmd, tg: tn});
    logAdd(st, r.r >= 1 ? "fire" : "fail", sn, on, "komut sonucu: " + r.r);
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


CW = 444;
BTN.blue = 0xc2410c;
BTN.gold = 0xa8741a;
BTN.neu = 0x2e2420;
BTN.ok = 0x2e8b57;

// ---------------------------------------------------------------- ekran durumu
function getView(name)
{
    var v = {pg: "power", f: {}, pn: {}, "in": {}, cur: [], msg: "", mok: 1};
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
    var X = {c: c, p: p, st: st, name: String(p.getName()), cur: []};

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

    sfx(X.p, r.ok ? "minecraft:entity.player.levelup" : "minecraft:entity.villager.no", 1.0, r.ok ? 1.3 : 1.0);
}

// ---------------------------------------------------------------- yumruk (piksel sanati)
var ART = [
    "...XXXXXXX..",
    "..XXXXXXXXX.",
    ".XXXXXXXXXXX",
    ".XXXXXXXXXXX",
    ".XXSXXSXXSXX",
    ".XXXXXXXXXXX",
    "..XXXXXXXXXX",
    "...XXXXXXXX.",
    "....XXXXXX..",
    "....XXXXXX.."
];

function drawFist(g, x, y, s, a, on)
{
    for (var r = 0; r < ART.length; r++)
    {
        for (var k = 0; k < ART[r].length; k++)
        {
            var ch = ART[r].charAt(k);

            if (ch === ".") continue;

            var col = ch === "S" ? (on ? 0xb23a10 : 0x4a3a34) : (r < 3 ? (on ? 0xffb347 : 0x9a8a80) : (on ? 0xff7a1a : 0x7a6a60));

            g.rect(x + k * s, y + r * s, s, s, C(a, col));
        }
    }
}

var TABS = [
    {id: "power", n: "G\u00fc\u00e7"},
    {id: "set", n: "Ayarlar"},
    {id: "log", n: "Olaylar & Kalibrasyon"},
    {id: "guide", n: "Rehber"}
];

// ---------------------------------------------------------------- cizim
function render(c, p)
{
    var X = makeX(c, p);
    var v = X.v;
    var on = isOn(X.st);
    var PW = 480, PH = 292;
    var ui = mappet.createUI(c, "handler").background();
    var g = ui.graphics().rxy(0.5, 0.5).wh(PW, PH).anchor(0.5);
    var accent = on ? 0xff7a1a : 0x6a5a54;

    g.shadow(4, 4, PW - 8, PH - 8, C(0xaa, 0x000000), C(0x00, 0x000000), 12);
    g.rect(0, 0, PW, PH, C(0xf6, 0x0f0a08));
    g.gradient(0, 0, PW, 34, C(0xff, on ? 0x6a2308 : 0x2a2320), C(0xf6, 0x0f0a08));
    g.rect(0, 34, PW, 1, C(0xff, accent));
    g.rect(0, 35, PW, 1, C(0x40, accent));
    g.rect(0, 0, 3, PH, C(0xff, accent));
    g.rect(PW - 3, 0, 3, PH, C(0x70, accent));
    drawFist(g, PW - 190, 84, 12, on ? 0x16 : 0x0c, on);
    drawFist(g, 12, 7, 2, 0xff, on);
    g.text("TITAN POWER", 42, 8, 0xffffff);
    g.text("Se\u00e7ilmi\u015f olan\u0131n yumru\u011fu", 42, 20, on ? 0xffb347 : 0x8a7a70);
    g.text(on ? "\u25CF A\u00c7IK" : "\u25CF KAPALI", PW - 14, 14, on ? 0x69f0ae : 0xff8a80, 1, 0);
    g.rect(12, PH - 24, PW - 24, 1, C(0x30, 0xffffff));
    g.text("Yumruk atan Titan'd\u0131r.", PW / 2, PH - 15, 0x5a4a44, 0.5, 0);

    var tabs = ui.row(3);

    tabs.getCurrent().rx(0.5).ry(0.5, -PH / 2 + 40).wh(PW - 24, 18).anchor(0.5, 0);

    for (var i = 0; i < TABS.length; i++)
    {
        tabs.button(TABS[i].n).id("nav." + TABS[i].id).h(18).background(v.pg === TABS[i].id ? BTN.blue : 0x2a201c);
    }

    var col = ui.column(3, 4);

    col.getCurrent().scroll().rx(0.5).ry(0.5, -PH / 2 + 64).wh(PW - 24, PH - 92).anchor(0.5, 0);

    try
    {
        PAGE_FN[v.pg](X, col);
    }
    catch (err)
    {
        mappet.getLogger().error("TITAN sayfa hatas\u0131 (" + v.pg + "): " + err);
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
    return col.text(text).h(Math.max(16, 12 * Math.ceil(text.length / 72) + 4)).color(color, false).background(bg === undefined ? C(0x44, 0x24, 0x18) : bg);
}

// ---------------------------------------------------------------- sayfalar
function page_power(X, col)
{
    var st = X.st;
    var on = isOn(st);
    var last = jget(st, NS + "lastrun", null);
    var log = jget(st, NS + "log", []);
    var seen = false;

    for (var i = 0; i < log.length; i++)
    {
        if (log[i].k !== "toggle") seen = true;
    }

    head(col, "Titan Power");

    card(col, [
        ["DURUM:  " + (on ? "A\u00c7IK" : "KAPALI"), on ? 0x69f0ae : 0xff8a80],
        [on ? "Yumruk att\u0131\u011f\u0131nda komut \u00e7al\u0131\u015f\u0131r." : "Yumruk normal. Hi\u00e7bir \u015fey olmaz.", 0xb0a098]
    ], on ? C(0x66, 0x6a2308) : C(0x55, 0x2a2320));

    var r = col.row(3);

    r.getCurrent().h(30);
    r.button(on ? "TITAN POWER'I KAPAT" : "TITAN POWER'I A\u00c7").id("tt.toggle").h(30).background(on ? 0x9b2a1c : 0xd9650b);

    stats(col, [
        ["Tetiklenme", Math.floor(st.getNumber(NS + "cnt")), 0xffb347],
        ["Son tetik", last ? ago(last.t) : "-", 0x81d4fa],
        ["Son sonu\u00e7", last ? (last.r >= 1 ? "BA\u015eARILI" : "HATA") : "-", last ? (last.r >= 1 ? 0x69f0ae : 0xff8a80) : 0x90a4ae],
        ["Sald\u0131ran rol\u00fc", X.cf.rol, 0xce93d8]
    ]);

    line(col, "Komut: /" + clip(X.cf.komut, 56), 0xb0a098, 11);

    var t = col.row(3);

    t.getCurrent().h(18);
    btn(t, "Komutu \u015eimdi Dene", "tt.test", BTN.gold);
    btn(t, "Olaylar\u0131 G\u00f6r", "nav.log", BTN.neu);

    if (!seen)
    {
        textBlock(col, "Hen\u00fcz hi\u00e7 yumruk olay\u0131 gelmedi. 'yumruk' fonksiyonunu Mappet'in sald\u0131r\u0131/hasar olay\u0131na ba\u011flad\u0131\u011f\u0131ndan emin ol (Rehber sekmesine bak).", 0xffcc80, C(0x66, 0x4a2a10));
    }
}

function page_set(X, col)
{
    var cf = X.cf;
    var i;

    head(col, "Ayarlar");

    if (X.v["in"].komut === undefined) X.v["in"].komut = cf.komut;

    line(col, "Yumrukta \u00e7al\u0131\u015facak komut (ba\u015f\u0131nda / olmadan)", 0x90a4ae);
    input(col, X, "komut", "\u00d6rn: mp event trigger @p ChosenOneAtesParcala", 150);
    line(col, "{oyuncu} = yumruk atan, {hedef} = vurulan yaz\u0131labilir.", 0x78909c, 11);

    chips(col, X, "runas", [["1", "Komut oyuncunun konumundan \u00e7al\u0131\u015fs\u0131n"], ["0", "Komut oldu\u011fu gibi \u00e7al\u0131\u015fs\u0131n"]], flt(X, "runas", cf.runAs ? "1" : "0"));
    line(col, "Sald\u0131ran kim? (olayda hangi taraf)", 0x90a4ae);
    chips(col, X, "rol", [["subject", "Subject"], ["object", "Object"], ["auto", "Otomatik"]], flt(X, "rol", cf.rol));
    slider(col, X, "n_bekleme", "Bekleme (ms)", 0, 2000, cf.bekleme);

    var b = col.row(3);

    b.getCurrent().h(18);
    btn(b, "Ayarlar\u0131 Kaydet", "cf.save", BTN.ok);
    btn(b, "Komutu Varsay\u0131lana D\u00f6nd\u00fcr", "cf.reset", BTN.neu);

    head(col, "Yetkililer");

    for (i = 0; i < cf.auth.length; i++)
    {
        entry(col, {t1: cf.auth[i], c1: 0xffb347, t2: X.c.getServer().getPlayer(String(cf.auth[i])) ? "\u00e7evrimi\u00e7i" : "\u00e7evrimd\u0131\u015f\u0131", h: 22,
                    btn: [["Kald\u0131r", "cf.del." + i, BTN.bad, 52]]});
    }

    var r = col.row(3);

    r.getCurrent().h(16);
    X.cur.push("aname");
    r.textbox(inp(X, "aname")).id("in.aname").h(16).tooltip("Yetki verilecek oyuncu ad\u0131").maxLength(24);
    btn(r, "Ekle", "cf.add", BTN.ok, 50, 16);
}

function page_log(X, col)
{
    var st = X.st;
    var calib = jget(st, NS + "calib", null);
    var left = calib ? Math.max(0, Math.ceil((calib.until - nowMs()) / 1000)) : 0;
    var log = jget(st, NS + "log", []);
    var names = {toggle: "A\u00c7/KAPAT", fire: "TET\u0130KLEND\u0130", fail: "KOMUT HATASI", off: "KAPALI", skip: "ATLANDI", calib: "KAL\u0130BRASYON"};
    var cols = {toggle: 0x81d4fa, fire: 0x69f0ae, fail: 0xff8a80, off: 0x90a4ae, skip: 0xffcc80, calib: 0xce93d8};

    head(col, "Kalibrasyon");
    textBlock(col, "Olayda 'sald\u0131ran' hangi taraf, hangisi vurulan Mappet'e g\u00f6re de\u011fi\u015febilir. Kalibrasyonu ba\u015flat, ard\u0131ndan 60 sn i\u00e7inde bir MOB'a (zombi, inek...) yumruk at: script sald\u0131ran\u0131 kendisi \u00f6\u011frenir.", 0xcfd8dc);

    var r = col.row(3);

    r.getCurrent().h(18);
    btn(r, left > 0 ? "Kalibrasyon bekleniyor (" + left + " sn)" : "Kalibrasyonu Ba\u015flat (60 sn)", "tt.calib", left > 0 ? BTN.gold : BTN.blue);
    btn(r, "Yenile", "tt.refresh", BTN.neu, 70, 18);

    line(col, "\u015eu anki sald\u0131ran rol\u00fc: " + X.cf.rol, 0xce93d8, 11);

    head(col, "Son Olaylar");

    if (log.length === 0) line(col, "Hen\u00fcz olay yok.", 0x78909c);

    var rg = prange(X, "log", log.length, 6);

    for (var i = rg.from; i < rg.to; i++)
    {
        var o = log[i];

        entry(col, {
            t1: o.a + (o.b ? "  \u2192  " + o.b : ""), c1: 0xffffff,
            t2: fmtDate(o.t) + "  \u2022  " + o.i, h: 24,
            r1: names[o.k], rc: cols[o.k], rw: 92
        });
    }

    pager(col, "log", rg);
}

function page_guide(X, col)
{
    head(col, "Rehber");

    textBlock(col, "Titan Power a\u00e7\u0131kken OyuncuAdi her yumruk att\u0131\u011f\u0131nda /mp event trigger @p ChosenOneAtesParcala komutu \u00e7al\u0131\u015f\u0131r. Kapal\u0131yken yumruk normaldir.", 0xffe0b2, C(0x55, 0x6a2308));

    head(col, "Kurulum");
    textBlock(col, "1) 'main' fonksiyonunu bir TU\u015eA ba\u011fla: her bas\u0131\u015fta Titan Power a\u00e7\u0131l\u0131r / kapan\u0131r. \u0130stersen 'ac' ve 'kapat' fonksiyonlar\u0131n\u0131 ayr\u0131 tu\u015flara ba\u011flayabilirsin.", 0xcfd8dc);
    textBlock(col, "2) 'yumruk' fonksiyonunu Mappet'te oyuncunun sald\u0131r\u0131 / hasar olay\u0131na ba\u011fla. Komut bu olayla tetiklenir.", 0xcfd8dc);
    textBlock(col, "3) Olaylar sekmesinden Kalibrasyonu ba\u015flat, 60 sn i\u00e7inde bir mob'a yumruk at. Script sald\u0131ran taraf\u0131 kendisi \u00f6\u011frenir.", 0xcfd8dc);

    head(col, "Komut nas\u0131l \u00e7al\u0131\u015f\u0131r?");
    textBlock(col, "Varsay\u0131lan olarak komut 'execute OyuncuAdi ~ ~ ~ ...' ile OyuncuAdi'nin konumundan \u00e7al\u0131\u015f\u0131r; b\u00f6ylece @p (en yak\u0131n oyuncu) OyuncuAdi'nin kendisi olur. Ayarlar'dan kapatabilir ya da komutu de\u011fi\u015ftirebilirsin.", 0xcfd8dc);

    head(col, "Sorun giderme");
    textBlock(col, "Hi\u00e7 olay gelmiyorsa 'yumruk' do\u011fru olaya ba\u011fl\u0131 de\u011fildir. Olaylar sekmesi bo\u015fsa Mappet olay\u0131 script'e g\u00f6ndermiyor demektir.", 0xcfd8dc);
    textBlock(col, "'KOMUT HATASI' g\u00f6r\u00fcyorsan komut yaz\u0131m\u0131n\u0131 ya da yetkini kontrol et; 'Komutu \u015eimdi Dene' ile hatay\u0131 hemen g\u00f6rebilirsin.", 0xcfd8dc);
    textBlock(col, "Titan Power'\u0131 sadece Ayarlar > Yetkililer listesindeki oyuncular a\u00e7\u0131p kapatabilir. Yetki hatas\u0131nda ad\u0131n mesajda yazar.", 0xcfd8dc);
}

// ---------------------------------------------------------------- islemler
function act_nav(X, a) { X.v.pg = a[1]; }
function act_flt(X, a) { X.v.f[a[1]] = a[2]; X.v.pn[a[1]] = 0; }
function act_pg(X, a) { X.v.pn[a[1]] = Math.max(0, (X.v.pn[a[1]] || 0) + (a[2] === "n" ? 1 : -1)); }

function act_tt(X, a)
{
    if (!isAuth(X.cf, X.name)) return res(false, "Bu i\u015flem i\u00e7in yetkin yok.");

    if (a[1] === "toggle")
    {
        var on = !isOn(X.st);

        toggleTo(X.c, X.p, on);

        return res(true, "Titan Power " + (on ? "A\u00c7ILDI" : "KAPATILDI") + ".");
    }

    if (a[1] === "refresh") return;

    if (a[1] === "calib")
    {
        jset(X.st, NS + "calib", {until: nowMs() + 60000});

        return res(true, "Kalibrasyon ba\u015flad\u0131: 60 sn i\u00e7inde bir mob'a yumruk at.");
    }

    if (a[1] === "test")
    {
        var r = runCmd(X.c, X.cf, X.name, "");

        logAdd(X.st, r.r >= 1 ? "fire" : "fail", X.name, "(test)", "komut sonucu: " + r.r);

        return res(r.r >= 1, r.r >= 1 ? "Komut \u00e7al\u0131\u015ft\u0131 (sonu\u00e7 " + r.r + ")." : "Komut hata verdi (sonu\u00e7 " + r.r + "). Komutu kontrol et.");
    }
}

function act_cf(X, a)
{
    if (!isAuth(X.cf, X.name)) return res(false, "Bu i\u015flem i\u00e7in yetkin yok.");

    var st = X.st;
    var o = jget(st, NS + "cfg", {});
    var i;

    if (a[1] === "reset")
    {
        delete o.komut;
        jset(st, NS + "cfg", o);
        X.v["in"].komut = CFG.komut;

        return res(true, "Komut varsay\u0131lana d\u00f6nd\u00fc.");
    }

    if (a[1] === "add")
    {
        var nm = trim(inp(X, "aname"));

        if (nm.length < 2) return res(false, "Bir oyuncu ad\u0131 yaz.");
        if (isAuth(X.cf, nm)) return res(false, "Bu oyuncu zaten yetkili.");

        o.auth = X.cf.auth.concat([nm]);
        jset(st, NS + "cfg", o);
        clearIn(X, ["aname"]);

        return res(true, nm + " yetkili yap\u0131ld\u0131.");
    }

    if (a[1] === "del")
    {
        var idx = parseInt(a[2], 10);

        if (X.cf.auth.length <= 1) return res(false, "En az bir yetkili kalmal\u0131.");
        if (norm(X.cf.auth[idx]) === norm(X.name)) return res(false, "Kendi yetkini kald\u0131ramazs\u0131n.");

        var out = [];

        for (i = 0; i < X.cf.auth.length; i++)
        {
            if (i !== idx) out.push(X.cf.auth[i]);
        }

        o.auth = out;
        jset(st, NS + "cfg", o);

        return res(true, "Yetkili kald\u0131r\u0131ld\u0131.");
    }

    if (a[1] === "save")
    {
        var k = trim(inp(X, "komut")).replace(/^\s*\/+/, "");

        if (k.length < 2) return res(false, "Komut bo\u015f olamaz.");

        o.komut = k;
        o.runAs = flt(X, "runas", X.cf.runAs ? "1" : "0") === "1";
        o.rol = flt(X, "rol", X.cf.rol);
        o.bekleme = clamp(Math.round(Number(X.v["in"].n_bekleme === undefined ? X.cf.bekleme : X.v["in"].n_bekleme)), 0, 2000);
        jset(st, NS + "cfg", o);

        return res(true, "Ayarlar kaydedildi.");
    }
}

// ---------------------------------------------------------------- panel
function panel(c)
{
    var p = c.getSubject();

    if (!yetkiKontrol(c, p)) return;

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
            mappet.getLogger().error("TITAN i\u015flem hatas\u0131 (" + X.last + "): " + err);
            r = res(false, "\u0130\u015flem s\u0131ras\u0131nda bir hata olu\u015ftu.");
        }

        if (r === false) redraw = false;
        else if (r && r.text !== undefined) toast(X, r);
    }

    setView(X.name, X.v);

    if (redraw) render(c, p);
}

var PAGE_FN = {power: page_power, set: page_set, log: page_log, guide: page_guide};
var ACT = {nav: act_nav, flt: act_flt, pg: act_pg, tt: act_tt, cf: act_cf};