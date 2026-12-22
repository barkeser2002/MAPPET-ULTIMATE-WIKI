// =====================================================================
//  ATHENA ARENA  -  D\u00fcello, Zar ve Cephe Sistemi (Mappet, server-side)
//  Dosya adi: athena_arena.js
//
//  main(c)  -> Arena'yi acar (tusa / komuta / item'a bagla)
//
//  Neden var? RP'de en cok sorun cikan yer savaslar: "vurdum / vurmadin",
//  Power Gaming tartismalari. Arena bunu adil, sunucu tarafli zarlarla,
//  sira tabanli ve kayitli bir sistemle cozer:
//   - Efsane + seviye (athena_rp.js verileri) -> HP / Guc / Savunma / Hiz
//   - Canli sira tabanli duello (Dostluk / Dereceli / Savas modlari)
//   - RP Zari: karakter ozelliklerine gore zar at, yakindaki oyunculara
//     duyurulur, personel icin denetim gunlugu tutulur
//   - Elo reytingi, siralama, mac gecmisi, canli mac izleme
//   - Savas modunda birlikler arasi "cephe skoru" (fetih kararlarina destek)
//
//  athena_rp.js ile ayni sunucu verisini okur (profil, efsane, birlik,
//  roller). O dosya olmadan da calisir (varsayilan degerlerle).
//
//  Turkce karakterler \u kodlariyla yazilidir, dosya kodlamasi fark etmez.
// =====================================================================

var CFG = {
    owners: [],                  // yonetici oyuncu adlari (athena_rp.js ile ayni liste)
    turnSeconds: 90,             // bir hamle icin beklenen sure (sonra zaman asimi ilan edilebilir)
    challengeSeconds: 180,       // meydan okuma gecerlilik suresi
    voidIdleMinutes: 15,         // bu kadar suredir hamle yoksa mac hukumsuz sayilir
    startRating: 1000,
    kFactor: 24,
    winPts: 15,                  // dereceli / savas maci kazanana RP puani
    losePts: 3,                  // katilim puani
    dailyRpCap: 60,              // oyuncu basina gunluk arena RP puani
    pairDailyCap: 3,             // ayni iki oyuncu arasinda gunluk dereceli mac limiti
    maxHistory: 15,
    diceLogMax: 80,
    perPage: 5
};

var NS = "arena.", ATH = "athena.";
var HOUR = 3600000, DAY = 86400000;

var LOGC = {g: 0x69f0ae, r: 0xff8a80, y: 0xffe082, b: 0x81d4fa, w: 0xcfd8dc, p: 0xce93d8};

var MODES = {
    fr: {n: "Dostluk", c: 0x81c784, d: "Puans\u0131z, sadece e\u011flence"},
    rk: {n: "Dereceli", c: 0xffc857, d: "Reyting + RP puan\u0131"},
    war: {n: "Sava\u015f", c: 0xff5a36, d: "Reyting + RP + cephe skoru"}
};

var ATTR = [["str", "G\u00fc\u00e7"], ["agi", "\u00c7eviklik"], ["con", "Dayan\u0131kl\u0131l\u0131k"], ["mnd", "Zihin"], ["luk", "\u015eans"]];
var ATTRN = {str: "G\u00fc\u00e7", agi: "\u00c7eviklik", con: "Dayan\u0131kl\u0131l\u0131k", mnd: "Zihin", luk: "\u015eans"};

var ROLES = {
    admin: {n: "Y\u00f6netici", c: 0xff5252},
    den: {n: "RP Denetleyici", c: 0xffa726},
    yet: {n: "RP Yetkilisi", c: 0xba68c8},
    bld: {n: "Builder", c: 0x4dd0e1}
};

// ---------------------------------------------------------------- yardimcilar
function C(alpha, rgb) { return (alpha << 24) | rgb; }
function S(c) { return c.getServer().getStates(); }
function nowMs() { return new Date().getTime(); }
function two(n) { return (n < 10 ? "0" : "") + n; }
function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
function rnd(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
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
        .replace(/\u015f/g, "s").replace(/\u00f6/g, "o").replace(/\u00e7/g, "c");
}

function contains(arr, x)
{
    for (var i = 0; i < arr.length; i++)
    {
        if (arr[i] === x) return true;
    }

    return false;
}

function fmtDate(ms)
{
    var d = new Date(ms);

    return two(d.getDate()) + "." + two(d.getMonth() + 1) + " " + two(d.getHours()) + ":" + two(d.getMinutes());
}

function ago(t)
{
    var m = Math.floor((nowMs() - t) / 60000);

    if (m < 1) return "az \u00f6nce";
    if (m < 60) return m + " dk \u00f6nce";
    if (m < 1440) return Math.floor(m / 60) + " sa \u00f6nce";

    return Math.floor(m / 1440) + " g\u00fcn \u00f6nce";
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

function nid(st, kind)
{
    var k = NS + "n." + kind;
    var id = Math.floor(st.getNumber(k));

    if (id < 1) id = 1;

    st.setNumber(k, id + 1);

    return id;
}

function scan(st, prefix)
{
    var keys = Java.from(st.keys());
    var out = [];

    for (var i = 0; i < keys.length; i++)
    {
        var k = String(keys[i]);

        if (k.indexOf(prefix) !== 0) continue;

        var o = jget(st, k, null);

        if (o) out.push(o);
    }

    return out;
}

function say(p, color, text)
{
    p.send(mappet.style("gold", "bold") + "[Arena] " + mappet.style("reset") + mappet.style(color) + text);
}

function sfx(p, id, pitch)
{
    var pos = p.getPosition();

    p.playSound(id, pos.x, pos.y, pos.z, 1.0, pitch);
}

function titleTo(p, title, sub)
{
    p.sendTitleDurations(5, 50, 15);
    p.sendTitle(title);
    p.sendSubtitle(sub);
}

function onlinePlayer(c, uid)
{
    var l = c.getServer().getAllPlayers();

    for (var i = 0; i < l.size(); i++)
    {
        if (String(l.get(i).getUniqueId()) === uid) return l.get(i);
    }

    return null;
}

// Arena olayi: oyuncunun acik ekrani otomatik yenilensin diye surum sayaci
function bump(uid) { mappet.set(NS + "ev." + uid, gnum(NS + "ev." + uid) + 1); }

// athena_rp.js bildirim kutusuna yazar (varsa orada gorunur)
function athNotify(c, uid, text, color)
{
    var st = S(c);
    var key = ATH + "in." + uid;
    var arr = jget(st, key, []);

    arr.unshift({t: nowMs(), m: text, r: 0});

    if (arr.length > 40) arr = arr.slice(0, 40);

    jset(st, key, arr);

    var pl = onlinePlayer(c, uid);

    if (pl) say(pl, color || "yellow", text);

    bump(uid);
}

function athLog(st, text)
{
    var arr = jget(st, ATH + "wl", []);

    arr.unshift({t: nowMs(), m: text});

    if (arr.length > 25) arr = arr.slice(0, 25);

    jset(st, ATH + "wl", arr);
}

// ---------------------------------------------------------------- roller / profil
function rolesOf(st, uid, name)
{
    var raw = st.getString(ATH + "r." + uid);
    var arr = (raw === null || raw === undefined || String(raw).length === 0) ? [] : String(raw).split(",");
    var low = String(name).toLowerCase();

    for (var i = 0; i < CFG.owners.length; i++)
    {
        if (String(CFG.owners[i]).toLowerCase() === low && !contains(arr, "admin")) arr.push("admin");
    }

    return arr;
}

function needPts(l) { return 20 * l * (l - 1); }

function levelOf(pts)
{
    var l = 1;

    while (pts >= needPts(l + 1) && l < 50) l++;

    return l;
}

// Karakter / efsane verisinden savas istatistikleri
function fighterOf(st, uid, name)
{
    var pf = jget(st, ATH + "pf." + uid, null);
    var lv = pf ? levelOf(pf.pts) : 1;
    var lg = (pf && pf.lg) ? jget(st, ATH + "lg." + pf.lg, null) : null;
    var tier = lg ? lg.tier : 2;
    var f = {
        uid: uid, n: String(name), cn: (pf && pf.cn) ? pf.cn : String(name),
        lg: lg ? lg.n : "Efsanesiz", lv: lv, tier: tier, fac: pf ? pf.fac : 0,
        mhp: 80 + tier * 12 + lv * 4,
        atk: 8 + tier * 3 + lv,
        def: 4 + tier * 2 + Math.floor(lv / 2),
        spd: 4 + tier + Math.floor(lv / 3)
    };

    f.hp = f.mhp;
    f.en = 60;
    f.sp = 0;
    f.df = 0;
    f.fo = 0;

    return f;
}

function attrVal(f, k)
{
    if (k === "str") return f.atk;
    if (k === "agi") return f.spd;
    if (k === "con") return f.def;
    if (k === "mnd") return 5 + Math.floor(f.lv / 2) + f.tier;

    return 0;
}

function attrMod(f, k) { return k === "luk" ? 0 : Math.floor(attrVal(f, k) / 4); }

function statsGet(st, uid, name)
{
    var s = jget(st, NS + "s." + uid, null);

    if (!s) s = {n: String(name), r: CFG.startRating, w: 0, l: 0, st: 0, bs: 0, v: 0};

    s.n = String(name);

    return s;
}

function statsSet(st, uid, s) { jset(st, NS + "s." + uid, s); }

// ---------------------------------------------------------------- savas mantigi
function blog(B, text, color)
{
    B.log.push({m: text, c: color || "w"});

    if (B.log.length > 40) B.log = B.log.slice(B.log.length - 40);
}

function other(side) { return side === "a" ? "b" : "a"; }

function startTurn(B, side)
{
    var F = B[side];

    F.en = Math.min(100, F.en + 10);

    if (F.sp > 0) F.sp--;

    F.df = 0;
}

function attack(B, side, kind)
{
    var A = B[side], D = B[other(side)];
    var roll = rnd(1, 20);
    var acc = roll + Math.floor(A.atk / 3) + (A.fo ? 3 : 0) + (kind === "pow" ? -2 : 0) + (kind === "spc" ? 4 : 0);
    var dodge = 10 + Math.floor(D.spd / 2) + (D.df ? 2 : 0);
    var label = kind === "spc" ? "\u00d6ZEL G\u00dc\u00c7" : (kind === "pow" ? "G\u00fc\u00e7l\u00fc sald\u0131r\u0131" : "Sald\u0131r\u0131");

    if (kind === "pow") A.en -= 25;

    if (kind === "spc")
    {
        A.en -= 40;
        A.sp = 3;
    }

    var hit = roll !== 1 && (roll === 20 || acc >= dodge);

    if (!hit)
    {
        blog(B, A.cn + " " + label + ": zar " + roll + " (" + acc + ") kar\u015f\u0131 " + dodge + " \u2192 ISKA!", "y");
        A.fo = 0;

        return;
    }

    var base = Math.floor(A.atk / 2) + rnd(1, 8) + (A.fo ? 2 : 0);

    if (kind === "pow") base = Math.round(base * 1.5);
    if (kind === "spc") base = base * 2;

    var crit = roll === 20;

    if (crit) base = Math.round(base * 1.75);

    var effDef = D.def * (D.df ? 1.5 : 1) * (kind === "spc" ? 0.5 : 1);
    var dmg = Math.max(1, Math.round(base - effDef / 3));

    D.hp = Math.max(0, D.hp - dmg);
    A.fo = 0;

    blog(B, A.cn + " " + label + ": zar " + roll + " (" + acc + ") kar\u015f\u0131 " + dodge + " \u2192 " + (crit ? "KR\u0130T\u0130K! " : "\u0130SABET! ") + dmg + " hasar",
         crit ? "p" : (kind === "spc" ? "p" : "r"));
}

function canAct(B, side, act)
{
    var F = B[side];

    if (act === "pow") return F.en >= 25;
    if (act === "spc") return F.en >= 40 && F.sp === 0;

    return true;
}

// Hamleyi uygular; mac bittiyse kazanan tarafi dondurur
function applyAction(B, side, act)
{
    var F = B[side];

    if (act === "atk" || act === "pow" || act === "spc") attack(B, side, act);
    else if (act === "def")
    {
        F.df = 1;
        F.en = Math.min(100, F.en + 20);
        blog(B, F.cn + " savunmaya ge\u00e7ti (+20 enerji, savunma artar).", "b");
    }
    else if (act === "foc")
    {
        F.fo = 1;
        F.en = Math.min(100, F.en + 30);
        blog(B, F.cn + " odakland\u0131 (+30 enerji, sonraki sald\u0131r\u0131 g\u00fc\u00e7lenir).", "b");
    }

    if (B[other(side)].hp <= 0) return side;

    B.turn = other(side);
    startTurn(B, B.turn);

    if (B.turn === B.first)
    {
        B.rd++;
        blog(B, "\u2014 Raunt " + B.rd + " \u2014", "w");
    }

    B.v++;
    B.tl = nowMs();

    return "";
}

function newBattle(st, ch, mode, rated)
{
    var a = fighterOf(st, ch.from.uid, ch.from.n);
    var b = fighterOf(st, ch.to.uid, ch.to.n);
    var ra = rnd(1, 20) + a.spd, rb = rnd(1, 20) + b.spd;

    if (ra === rb) ra += rnd(0, 1) ? 1 : -1;

    var first = ra > rb ? "a" : "b";
    var B = {
        id: nid(st, "b"), mode: mode, rated: rated, a: a, b: b, first: first, turn: first, rd: 1,
        log: [], st: "live", win: "", why: "", t0: nowMs(), tl: nowMs(), v: 1, res: null
    };

    blog(B, "Ba\u015flang\u0131\u00e7 zar\u0131: " + a.cn + " " + ra + " \u2014 " + b.cn + " " + rb, "w");
    blog(B, B[first].cn + " ilk hamleyi yap\u0131yor!", "y");
    startTurn(B, first);
    B[first].en = Math.min(100, B[first].en);

    return B;
}

function dayKey() { return String(Math.floor(nowMs() / DAY)); }

function pairKey(ua, ub) { return NS + "pair." + (ua < ub ? ua + "." + ub : ub + "." + ua); }

function warRel(st, fa, fb)
{
    if (!fa || !fb || fa === fb) return false;

    var r = jget(st, ATH + "d." + Math.min(fa, fb) + "." + Math.max(fa, fb), null);

    return !!(r && r.s === "war");
}

function warKey(fa, fb) { return NS + "ws." + Math.min(fa, fb) + "." + Math.max(fa, fb); }

// Dereceli / savas maclarinin sonucu: reyting, RP puani, cephe skoru
function settle(c, st, B, wside)
{
    var W = B[wside], L = B[other(wside)];
    var out = {rated: false};

    if (!(B.mode === "rk" || B.mode === "war") || !B.rated) return out;

    var sw = statsGet(st, W.uid, W.n), sl = statsGet(st, L.uid, L.n);
    var ea = 1 / (1 + Math.pow(10, (sl.r - sw.r) / 400));
    var d = Math.max(1, Math.round(CFG.kFactor * (1 - ea)));

    sw.r += d;
    sl.r = Math.max(100, sl.r - d);
    sw.w++;
    sl.l++;
    sw.st++;
    sl.st = 0;
    sw.bs = Math.max(sw.bs, sw.st);
    statsSet(st, W.uid, sw);
    statsSet(st, L.uid, sl);

    out.rated = true;
    out.d = d;
    out.rw = sw.r;
    out.rl = sl.r;

    // gunluk RP limiti ile puan ver
    var pw = grantRp(c, st, W, CFG.winPts);
    var pl = grantRp(c, st, L, CFG.losePts);

    out.pw = pw;
    out.pl = pl;

    var pk = pairKey(W.uid, L.uid);
    var pr = jget(st, pk, {d: "", n: 0});

    if (pr.d !== dayKey()) { pr.d = dayKey(); pr.n = 0; }

    pr.n++;
    jset(st, pk, pr);

    if (B.mode === "war" && W.fac && L.fac)
    {
        var wk = warKey(W.fac, L.fac);
        var ws = jget(st, wk, {a: Math.min(W.fac, L.fac), b: Math.max(W.fac, L.fac), sa: 0, sb: 0, n: 0});

        if (W.fac === ws.a) ws.sa++;
        else ws.sb++;

        ws.n++;
        jset(st, wk, ws);

        var fw = jget(st, ATH + "f." + W.fac, null), fl = jget(st, ATH + "f." + L.fac, null);

        if (fw && fl)
        {
            athLog(st, "Muharebe: " + W.cn + " [" + fw.tg + "], " + L.cn + " [" + fl.tg + "] kar\u015f\u0131s\u0131nda zafer kazand\u0131!");
            out.war = "[" + fw.tg + "] " + (W.fac === ws.a ? ws.sa : ws.sb) + " - " + (W.fac === ws.a ? ws.sb : ws.sa) + " [" + fl.tg + "]";
        }
    }

    return out;
}

function grantRp(c, st, F, pts)
{
    var pk = ATH + "pf." + F.uid;
    var pf = jget(st, pk, null);

    if (!pf) return 0;

    var dk = NS + "dr." + F.uid;
    var dr = jget(st, dk, {d: "", p: 0});

    if (dr.d !== dayKey()) { dr.d = dayKey(); dr.p = 0; }

    var give = Math.max(0, Math.min(pts, CFG.dailyRpCap - dr.p));

    if (give <= 0) return 0;

    var oldLv = levelOf(pf.pts);

    pf.pts += give;
    dr.p += give;
    jset(st, pk, pf);
    jset(st, dk, dr);

    if (levelOf(pf.pts) > oldLv) athNotify(c, F.uid, "Arena sayesinde seviye atlad\u0131n! Yeni seviyen: " + levelOf(pf.pts), "light_purple");

    return give;
}

function pushHistory(st, uid, entry)
{
    var key = NS + "h." + uid;
    var arr = jget(st, key, []);

    arr.unshift(entry);

    if (arr.length > CFG.maxHistory) arr = arr.slice(0, CFG.maxHistory);

    jset(st, key, arr);
}

// Maci bitirir. wside: "a" | "b" | "" (hukumsuz)
function finish(c, B, wside, why)
{
    var st = S(c);
    var ids = [B.a.uid, B.b.uid];
    var i;

    B.st = "done";
    B.win = wside;
    B.why = why;
    B.v++;

    if (wside)
    {
        B.res = settle(c, st, B, wside);

        var W = B[wside], L = B[other(wside)];

        blog(B, W.cn + " ma\u00e7\u0131 kazand\u0131! (" + why + ")", "g");

        if (B.res.rated)
        {
            blog(B, "Reyting: " + W.cn + " +" + B.res.d + " (" + B.res.rw + ")  \u2022  " + L.cn + " -" + B.res.d + " (" + B.res.rl + ")", "y");
            blog(B, "RP puan\u0131: " + W.cn + " +" + B.res.pw + "  \u2022  " + L.cn + " +" + B.res.pl, "y");

            if (B.res.war) blog(B, "Cephe skoru: " + B.res.war, "r");
        }
        else if (B.mode !== "fr") blog(B, "Bu ma\u00e7 puan vermedi (g\u00fcnl\u00fck e\u015fle\u015fme limiti).", "w");

        for (i = 0; i < 2; i++)
        {
            var side = i === 0 ? "a" : "b";
            var me = B[side], op = B[other(side)];

            pushHistory(st, me.uid, {id: B.id, op: op.cn, w: side === wside ? 1 : 0, rd: B.rd, m: B.mode, t: nowMs(), d: B.res.rated ? (side === wside ? B.res.d : -B.res.d) : 0, y: why});
        }
    }
    else
    {
        blog(B, "Ma\u00e7 h\u00fck\u00fcms\u00fcz say\u0131ld\u0131 (" + why + ").", "w");
    }

    jset(st, NS + "b." + B.id, B);

    for (i = 0; i < 2; i++)
    {
        var pl = onlinePlayer(c, ids[i]);

        if (pl)
        {
            var won = wside && B[wside].uid === ids[i];

            titleTo(pl, wside ? (won ? "ZAFER!" : "YEN\u0130LG\u0130") : "Ma\u00e7 \u0130ptal", clip(why, 40));
            sfx(pl, won ? "minecraft:entity.player.levelup" : "minecraft:entity.villager.no", 1.0);
        }

        bump(ids[i]);
    }
}

// ---------------------------------------------------------------- meydan okuma / mac sorgulari
function curBattleId(st, uid) { return Math.floor(st.getNumber(NS + "cur." + uid)); }

function curBattle(st, uid)
{
    var id = curBattleId(st, uid);

    if (id < 1) return null;

    var B = jget(st, NS + "b." + id, null);

    if (!B) { st.reset(NS + "cur." + uid); return null; }

    return B;
}

function liveBattle(st, uid)
{
    var B = curBattle(st, uid);

    return (B && B.st === "live") ? B : null;
}

function challengesAll(st, now)
{
    var all = scan(st, NS + "c.");
    var out = [];

    for (var i = 0; i < all.length; i++)
    {
        if (now - all[i].t > CFG.challengeSeconds * 1000) st.reset(NS + "c." + all[i].id);
        else out.push(all[i]);
    }

    return out;
}

function sideOf(B, uid)
{
    if (B.a.uid === uid) return "a";
    if (B.b.uid === uid) return "b";

    return "";
}

function timeoutEligible(B, uid, now)
{
    var s = sideOf(B, uid);

    return B.st === "live" && s !== "" && B.turn !== s && now - B.tl > CFG.turnSeconds * 1000;
}

// zamani gecmis / terk edilmis maclari temizler
function sweep(c)
{
    var st = S(c);
    var now = nowMs();
    var bs = scan(st, NS + "b.");

    challengesAll(st, now);

    for (var i = 0; i < bs.length; i++)
    {
        var B = bs[i];

        if (B.st === "live" && now - B.tl > CFG.voidIdleMinutes * 60000)
        {
            finish(c, B, "", "uzun s\u00fcre hamle yap\u0131lmad\u0131");
        }
        else if (B.st === "done" && now - B.tl > 30 * 60000)
        {
            var ids = [B.a.uid, B.b.uid];

            for (var k = 0; k < 2; k++)
            {
                if (curBattleId(st, ids[k]) === B.id) st.reset(NS + "cur." + ids[k]);
            }

            st.reset(NS + "b." + B.id);
        }
    }
}

// ---------------------------------------------------------------- RP zari
function rollDice(c, p, attr, dc, extra, note, radius)
{
    var st = S(c);
    var uid = String(p.getUniqueId());
    var f = fighterOf(st, uid, String(p.getName()));
    var mod = attrMod(f, attr);
    var roll = rnd(1, 20);
    var total = roll + mod + extra;
    var code = 0;

    if (dc > 0)
    {
        if (roll === 20) code = 3;
        else if (roll === 1) code = 4;
        else code = total >= dc ? 1 : 2;
    }

    var names = {1: "BA\u015eARILI", 2: "BA\u015eARISIZ", 3: "KR\u0130T\u0130K BA\u015eARI", 4: "KR\u0130T\u0130K BA\u015eARISIZLIK"};
    var cols = {1: "green", 2: "red", 3: "gold", 4: "dark_red"};
    var line = mappet.style("gold", "bold") + "[ZAR] " + mappet.style("reset") + mappet.style("white") + f.cn +
        mappet.style("gray") + " (" + f.lg + ") " + mappet.style("yellow") + ATTRN[attr] + mappet.style("gray") +
        ": zar " + mappet.style("white") + roll + mappet.style("gray") + (mod ? " +" + mod : "") + (extra ? (extra > 0 ? " +" : " ") + extra : "") +
        " = " + mappet.style("aqua", "bold") + total + (dc > 0 ? mappet.style("gray") + " (hedef " + dc + ")" : "") +
        (code ? " " + mappet.style(cols[code], "bold") + names[code] : "") +
        (note ? mappet.style("gray") + "  \u2014 " + clip(note, 50) : "");

    var sent = {};
    var pl = c.getServer().getPlayer(String(p.getName()));

    p.send(line);
    sent[String(p.getName())] = true;

    if (radius > 0)
    {
        var pos = p.getPosition();
        var ents = p.getWorld().getEntities(pos.x, pos.y, pos.z, Math.min(50, radius));

        for (var i = 0; i < ents.size(); i++)
        {
            var e = ents.get(i);

            if (!e.isPlayer() || sent[String(e.getName())]) continue;

            var tp = c.getServer().getPlayer(String(e.getName()));

            if (tp)
            {
                tp.send(line);
                sent[String(e.getName())] = true;
            }
        }
    }

    var log = jget(st, NS + "dl", []);

    log.unshift({t: nowMs(), n: String(p.getName()), cn: f.cn, a: attr, r: roll, m: mod, x: extra, tot: total, dc: dc, k: code, note: clip(note, 60), rd: radius, seen: Object.keys(sent).length});

    if (log.length > CFG.diceLogMax) log = log.slice(0, CFG.diceLogMax);

    jset(st, NS + "dl", log);

    return {roll: roll, mod: mod, extra: extra, total: total, code: code, dc: dc, text: names[code] || ""};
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


BTN.blue = 0xc2491d;
BTN.gold = 0xa8741a;

// ---------------------------------------------------------------- ekran durumu
function getView(name)
{
    var v = {pg: "arena", sub: {}, pn: {}, f: {}, sel: {}, "in": {}, cur: [], msg: "", mok: 1,
             on: false, seenEv: 0, seenV: 0, seenTO: false, bid: 0, spec: 0, last: null};
    var raw = mappet.get("ar.v." + name);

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

function setView(name, v) { mappet.set("ar.v." + name, JSON.stringify(v)); }

function makeX(c, p)
{
    var st = S(c);
    var uid = String(p.getUniqueId());
    var name = String(p.getName());
    var X = {c: c, p: p, st: st, uid: uid, name: name, now: nowMs(), cur: []};

    X.roles = rolesOf(st, uid, name);
    X.admin = contains(X.roles, "admin");
    X.staff = X.roles.length > 0;
    X.v = getView(name);

    return X;
}

function sub(X, key, def) { return X.v.sub[key] || def; }
function flt(X, key, def) { return X.v.f[key] || def; }
function inp(X, id) { var s = X.v["in"][id]; return (s === undefined || s === null) ? "" : String(s); }
function clearIn(X, ids) { for (var i = 0; i < ids.length; i++) delete X.v["in"][ids[i]]; }

function toast(X, r)
{
    X.v.msg = r.text;
    X.v.mok = r.ok ? 1 : 0;

    if (r.ok) sfx(X.p, "minecraft:entity.player.levelup", 1.4);
    else sfx(X.p, "minecraft:entity.villager.no", 1.0);
}

// ---------------------------------------------------------------- sayfa kaydi
var PAGES = [
    {id: "arena", n: "Arena"},
    {id: "chal", n: "Meydan Okuma"},
    {id: "live", n: "Canl\u0131 Ma\u00e7lar"},
    {id: "dice", n: "RP Zar\u0131"},
    {id: "rank", n: "S\u0131ralama & Cephe"},
    {id: "hist", n: "Ge\u00e7mi\u015fim"},
    {id: "guide", n: "Rehber"},
    {id: "dlog", n: "Zar G\u00fcnl\u00fc\u011f\u00fc", need: "staff", group: "PERSONEL"}
];

function pageVisible(X, id)
{
    for (var i = 0; i < PAGES.length; i++)
    {
        if (PAGES[i].id !== id) continue;

        return PAGES[i].need === "staff" ? X.staff : true;
    }

    return false;
}

function battleForView(X)
{
    if (X.v.spec) return jget(X.st, NS + "b." + X.v.bid, null);

    return curBattle(X.st, X.uid);
}

// ---------------------------------------------------------------- ana cizim
function render(c, p)
{
    var X = makeX(c, p);
    var v = X.v;

    v.on = true;
    v.seenEv = gnum(NS + "ev." + X.uid);

    if (v.pg === "battle")
    {
        var B = battleForView(X);

        if (B)
        {
            v.seenV = B.v;
            v.seenTO = timeoutEligible(B, X.uid, X.now);
            renderBattle(c, p, X, B);

            return;
        }

        v.pg = "arena";
        v.spec = 0;
    }

    if (!pageVisible(X, v.pg)) v.pg = "arena";

    var PW = 540, PH = 312;
    var ui = mappet.createUI(c, "handler").background();
    var s = statsGet(X.st, X.uid, X.name);
    var incoming = 0;
    var chs = challengesAll(X.st, X.now);
    var i;

    for (i = 0; i < chs.length; i++)
    {
        if (chs[i].to.uid === X.uid) incoming++;
    }

    var g = ui.graphics().rxy(0.5, 0.5).wh(PW, PH).anchor(0.5);

    g.shadow(4, 4, PW - 8, PH - 8, C(0xaa, 0x000000), C(0x00, 0x000000), 12);
    g.rect(0, 0, PW, PH, C(0xf6, 0x0d0a10));
    g.gradient(0, 0, PW, 32, C(0xff, 0x4a1a12), C(0xf6, 0x0d0a10));
    g.rect(0, 32, PW, 1, C(0xff, 0xff5a36));
    g.rect(0, 33, PW, 1, C(0x40, 0xff5a36));
    g.rect(0, 0, 3, PH, C(0xff, 0xff5a36));
    g.rect(PW - 3, 0, 3, PH, C(0x60, 0xff5a36));
    g.rect(6, 40, 120, PH - 66, C(0x50, 0x000000));
    g.rect(130, 40, 1, PH - 66, C(0x30, 0xffffff));
    g.rect(12, PH - 24, PW - 24, 1, C(0x30, 0xffffff));
    g.text("\u2694 ATHENA", 14, 12, 0xff7a4d);
    g.text("ARENA  \u2022  D\u00dcELLO & ZAR", 82, 12, 0xffffff);
    g.text(X.name + "  \u2022  Reyting " + s.r, PW - 14, 12, 0xffc857, 1, 0);
    g.text("Adil zar, net sonu\u00e7, kay\u0131tl\u0131 sava\u015flar.", PW / 2, PH - 15, 0x5a4a50, 0.5, 0);

    var nav = ui.column(2, 3);

    nav.getCurrent().scroll().rx(0.5, -PW / 2 + 8).ry(0.5, -PH / 2 + 41).wh(116, PH - 68);

    var lastGroup = "";
    var myLive = liveBattle(X.st, X.uid);

    for (i = 0; i < PAGES.length; i++)
    {
        var pg = PAGES[i];

        if (!pageVisible(X, pg.id)) continue;

        if (pg.group && pg.group !== lastGroup)
        {
            lastGroup = pg.group;
            nav.label(pg.group).h(11).color(0x806a70);
        }

        var tag = "";

        if (pg.id === "arena" && (incoming > 0 || myLive)) tag = " (!)";

        nav.button(pg.n + tag).id("nav." + pg.id).h(16).background(v.pg === pg.id ? BTN.blue : 0x261c22);
    }

    if (myLive) nav.button("\u25B6 Ma\u00e7a D\u00f6n").id("go.battle").h(18).background(BTN.bad);

    var col = ui.column(3, 4);

    col.getCurrent().scroll().rx(0.5, -PW / 2 + 136).ry(0.5, -PH / 2 + 41).wh(PW - 144, PH - 68);

    try
    {
        PAGE_FN[v.pg](X, col);
    }
    catch (err)
    {
        mappet.getLogger().error("ARENA sayfa hatas\u0131 (" + v.pg + "): " + err);
        line(col, "Bu sayfa y\u00fcklenirken bir hata olu\u015ftu: " + err, 0xff8a80);
    }

    if (v.msg && String(v.msg).length > 0)
    {
        ui.label(v.msg).rx(0.5).ry(0.5, PH / 2 - 21).wh(PW - 24, 16).anchor(0.5, 0)
          .color(v.mok ? 0x69f0ae : 0xff8a80)
          .background(v.mok ? C(0xf0, 0x0b3d2b) : C(0xf0, 0x5a1414))
          .labelAnchor(0.5, 0.5);
    }

    ui.label("").id("mk").rx(0.5).ry(0.5, PH / 2 - 2).wh(1, 1);

    v.msg = "";
    v.cur = X.cur;

    setView(X.name, v);
    p.openUI(ui);
    ensureWatch(c, p);
}

// ---------------------------------------------------------------- savas ekrani
function hpColor(pct)
{
    if (pct > 0.5) return 0x4caf50;
    if (pct > 0.25) return 0xffa000;

    return 0xe53935;
}

function drawFighter(g, F, x, y, active, mine)
{
    var w = 240, h = 80;

    g.rect(x, y, w, h, C(0xb0, 0x1c1218));

    if (active)
    {
        g.rect(x, y, w, 2, C(0xff, 0xffc857));
        g.rect(x, y + h - 2, w, 2, C(0xff, 0xffc857));
        g.rect(x, y, 2, h, C(0xff, 0xffc857));
        g.rect(x + w - 2, y, 2, h, C(0xff, 0xffc857));
    }
    else g.rect(x, y, w, 1, C(0x40, 0xffffff));

    g.text(clip(F.cn, 22) + (mine ? "  (sen)" : ""), x + 8, y + 6, 0xffffff);
    g.text(clip(F.lg, 16) + "  \u2022  Sv." + F.lv + "  \u2022  G\u00fc\u00e7 " + F.tier + "/5", x + 8, y + 17, 0xffc857);

    var hp = clamp(F.hp / F.mhp, 0, 1);

    g.rect(x + 8, y + 31, 224, 10, C(0xa0, 0x000000));
    g.rect(x + 8, y + 31, Math.round(224 * hp), 10, C(0xff, hpColor(hp)));
    g.text("HP " + F.hp + " / " + F.mhp, x + 120, y + 32, 0xffffff, 0.5, 0);

    var en = clamp(F.en / 100, 0, 1);

    g.rect(x + 8, y + 45, 224, 6, C(0xa0, 0x000000));
    g.rect(x + 8, y + 45, Math.round(224 * en), 6, C(0xff, 0x29b6f6));

    var st = [];

    st.push("Enerji " + F.en);

    if (F.df) st.push("KORUMA");
    if (F.fo) st.push("ODAK");
    if (F.sp > 0) st.push("\u00d6zel: " + F.sp + " tur");

    g.text(st.join("  \u2022  "), x + 8, y + 56, 0x90a4ae);
    g.text("G\u00fc\u00e7 " + F.atk + "  Sav " + F.def + "  H\u0131z " + F.spd, x + 8, y + 67, 0x6d7a88);
}

function renderBattle(c, p, X, B)
{
    var PW = 540, PH = 312;
    var side = sideOf(B, X.uid);
    var ls = side || "a";
    var L = B[ls], R = B[other(ls)];
    var live = B.st === "live";
    var myTurn = live && side !== "" && B.turn === side;
    var ui = mappet.createUI(c, "handler").background();
    var g = ui.graphics().rxy(0.5, 0.5).wh(PW, PH).anchor(0.5);
    var i;

    g.shadow(4, 4, PW - 8, PH - 8, C(0xaa, 0x000000), C(0x00, 0x000000), 12);
    g.rect(0, 0, PW, PH, C(0xf6, 0x0d0a10));
    g.gradient(0, 0, PW, 30, C(0xff, 0x4a1a12), C(0xf6, 0x0d0a10));
    g.rect(0, 30, PW, 1, C(0xff, MODES[B.mode].c));
    g.rect(0, 0, 3, PH, C(0xff, MODES[B.mode].c));
    g.text("\u2694 ATHENA ARENA", 14, 11, 0xff7a4d);
    g.text(MODES[B.mode].n + " D\u00fcellosu" + (B.mode !== "fr" && !B.rated ? " (puans\u0131z)" : "") + "  \u2022  Raunt " + B.rd, 110, 11, MODES[B.mode].c);

    var status = !live ? "MA\u00c7 B\u0130TT\u0130" : (side === "" ? "\u0130ZLEY\u0130C\u0130" : (myTurn ? "SEN\u0130N SIRAN" : "RAK\u0130P D\u00dc\u015e\u00dcN\u00dcYOR"));

    g.text(status, PW - 14, 11, myTurn ? 0xffc857 : 0x90a4ae, 1, 0);

    drawFighter(g, L, 12, 38, live && B.turn === ls, side !== "");
    drawFighter(g, R, 288, 38, live && B.turn !== ls, false);
    g.text("VS", 270, 68, 0xffc857, 0.5, 0);
    g.text(live ? (B.turn === ls ? "\u25C0" : "\u25B6") : "\u2694", 270, 84, 0xffffff, 0.5, 0);

    // kayit alani
    g.rect(12, 124, 516, 104, C(0x90, 0x000000));
    g.rect(12, 124, 516, 1, C(0x40, 0xffffff));

    var from = Math.max(0, B.log.length - 8);

    for (i = from; i < B.log.length; i++)
    {
        g.text(clip(B.log[i].m, 92), 18, 129 + (i - from) * 12, LOGC[B.log[i].c] || 0xcfd8dc);
    }

    if (!live)
    {
        var banner = B.win === "" ? "MA\u00c7 H\u00dcK\u00dcMS\u00dcZ" : (side === "" ? B[B.win].cn + " KAZANDI" : (B.win === side ? "ZAFER!" : "YEN\u0130LG\u0130"));
        var bc = B.win === "" ? 0x90a4ae : (side === "" || B.win === side ? 0x69f0ae : 0xff8a80);

        g.rect(150, 156, 240, 28, C(0xdd, 0x000000));
        g.rect(150, 156, 240, 2, C(0xff, bc));
        g.rect(150, 182, 240, 2, C(0xff, bc));
        g.text(banner, 270, 164, bc, 0.5, 0);
    }

    // aksiyon butonlari
    if (live && side !== "")
    {
        var F = B[side];
        var row = ui.row(3);

        row.getCurrent().rx(0.5).ry(0.5, 234 - PH / 2).wh(PW - 24, 24).anchor(0.5, 0);

        var acts = [
            ["atk", "Sald\u0131r", 0xb23a2b, true],
            ["pow", "G\u00fc\u00e7l\u00fc (25)", 0xc2751b, canAct(B, side, "pow")],
            ["def", "Savun (+20)", 0x2b6cb2, true],
            ["spc", F.sp > 0 ? "\u00d6zel (" + F.sp + " tur)" : "\u00d6zel (40)", 0x7b3fb8, canAct(B, side, "spc")],
            ["foc", "Odaklan (+30)", 0x1f8a8a, true],
            ["sur", "Teslim Ol", 0x444b55, true]
        ];

        for (i = 0; i < acts.length; i++)
        {
            var on = myTurn && acts[i][3] || (acts[i][0] === "sur");

            row.button(acts[i][1]).id("bt." + acts[i][0]).h(24).background(on ? acts[i][2] : 0x2a2a33).enabled(on);
        }
    }

    var row2 = ui.row(3);

    row2.getCurrent().rx(0.5).ry(0.5, 266 - PH / 2).wh(PW - 24, 20).anchor(0.5, 0);
    btn(row2, "Yenile", "bt.refresh", BTN.neu, 70, 20);

    if (!live) btn(row2, "Ma\u00e7\u0131 Kapat", "bt.leave", BTN.ok, 90, 20);

    btn(row2, "Men\u00fcye D\u00f6n", "bt.exit", BTN.neu, 90, 20);

    if (timeoutEligible(B, X.uid, X.now)) btn(row2, "Zaman A\u015f\u0131m\u0131 \u0130lan Et", "bt.to", BTN.gold, 140, 20);

    var hint = !live ? "Ma\u00e7 kaydedildi." : (side === "" ? "Canl\u0131 izliyorsun, ekran otomatik g\u00fcncellenir." :
        (myTurn ? "Bir hamle se\u00e7. Zarlar sunucuda at\u0131l\u0131r." : "Rakibin hamlesi bekleniyor, ekran otomatik g\u00fcncellenir."));

    g.text(hint, 14, PH - 20, 0x7a6a70);
    g.text("Hamle s\u00fcresi: " + CFG.turnSeconds + " sn  \u2022  Zar 20 = kritik, 1 = \u0131ska", PW - 14, PH - 20, 0x5a4a50, 1, 0);

    ui.label("").id("mk").rx(0.5).ry(0.5, PH / 2 - 2).wh(1, 1);

    X.v.cur = [];
    X.v.msg = "";
    setView(X.name, X.v);
    p.openUI(ui);
    ensureWatch(c, p);
}

// ---------------------------------------------------------------- canli yenileme
function ensureWatch(c, p)
{
    var name = String(p.getName());
    var now = p.getWorld().getTotalTime();

    if (now - gnum(NS + "wbeat." + name) > 60)
    {
        c.setValue("arName", name);
        mappet.set(NS + "wbeat." + name, now);
        c.scheduleScript("watch", 20);
    }
}

function watch(c)
{
    var name = c.getValue("arName");
    var p = c.getServer().getPlayer(name);

    if (!p) return;

    name = String(name);

    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed() || !ctx.get("mk")) return;

    var v = getView(name);

    if (!v.on) return;

    var st = S(c);
    var uid = String(p.getUniqueId());
    var again = false;

    mappet.set(NS + "wbeat." + name, p.getWorld().getTotalTime());

    try
    {
        if (v.pg === "battle")
        {
            var B = v.spec ? jget(st, NS + "b." + v.bid, null) : curBattle(st, uid);

            if (!B || B.v !== v.seenV || timeoutEligible(B, uid, nowMs()) !== v.seenTO) again = true;
        }
        else if (gnum(NS + "ev." + uid) !== v.seenEv) again = true;

        if (again) render(c, p);
    }
    catch (err)
    {
        mappet.getLogger().error("ARENA watch hatas\u0131: " + err);

        return;
    }

    c.scheduleScript("watch", 20);
}

// ---------------------------------------------------------------- girisler
function main(c)
{
    var p = c.getPlayer();

    if (!p) return;

    sweep(c);

    var X = makeX(c, p);
    var B = liveBattle(X.st, X.uid);

    if (B)
    {
        X.v.pg = "battle";
        X.v.spec = 0;
    }
    else if (X.v.pg === "battle") X.v.pg = "arena";

    setView(X.name, X.v);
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

    if (!ctx) return;

    if (ctx.isClosed())
    {
        var cv = getView(String(p.getName()));

        cv.on = false;
        setView(String(p.getName()), cv);

        return;
    }

    var X = makeX(c, p);

    X.ctx = ctx;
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
            mappet.getLogger().error("ARENA i\u015flem hatas\u0131 (" + X.last + "): " + err);
            r = res(false, "\u0130\u015flem s\u0131ras\u0131nda bir hata olu\u015ftu.");
        }

        if (r === false) redraw = false;
        else if (r && r.text !== undefined) toast(X, r);
    }

    setView(X.name, X.v);

    if (redraw) render(c, p);
}

function act_nav(X, a) { X.v.pg = a[1]; X.v.sel = {}; X.v.spec = 0; }
function act_flt(X, a) { X.v.f[a[1]] = a[2]; X.v.pn[a[1]] = 0; }
function act_sub(X, a) { X.v.sub[a[1]] = a[2]; X.v.pn[a[1]] = 0; }
function act_pg(X, a) { X.v.pn[a[1]] = Math.max(0, (X.v.pn[a[1]] || 0) + (a[2] === "n" ? 1 : -1)); }

function act_go(X, a)
{
    X.v.pg = a[1];
    X.v.spec = 0;
    X.v.sel = {};
}

// ---------------------------------------------------------------- sayfalar
function textBlock(col, text, color, bg)
{
    return col.text(text).h(Math.max(16, 12 * Math.ceil(text.length / 62) + 4)).color(color, false).background(bg === undefined ? C(0x44, 0x1c1218) : bg);
}

function medalColor(i) { return i === 0 ? 0xffd740 : (i === 1 ? 0xcfd8dc : (i === 2 ? 0xcd7f32 : 0xffffff)); }

function rankedStats(st)
{
    var all = scan(st, NS + "s.");

    all.sort(function (a, b) { return b.r - a.r; });

    return all;
}

function page_arena(X, col)
{
    var st = X.st;
    var f = fighterOf(st, X.uid, X.name);
    var s = statsGet(st, X.uid, X.name);
    var i;

    head(col, "Arena  \u2022  " + f.cn);

    card(col, [
        ["Efsane: " + f.lg + "   \u2022   Seviye " + f.lv + "   \u2022   G\u00fc\u00e7 " + f.tier + "/5", 0xffc857],
        ["HP " + f.mhp + "  \u2022  Sald\u0131r\u0131 " + f.atk + "  \u2022  Savunma " + f.def + "  \u2022  H\u0131z " + f.spd, 0xb0bec5],
        ["Bu de\u011ferler efsane g\u00fcc\u00fcnden ve RP seviyenden hesaplan\u0131r.", 0x78909c]
    ]);

    var rk = rankedStats(st);
    var pos = 0;

    for (i = 0; i < rk.length; i++)
    {
        if (rk[i].n === X.name) pos = i + 1;
    }

    stats(col, [
        ["Reyting", s.r, 0xffc857],
        ["Galibiyet", s.w, 0x69f0ae],
        ["Yenilgi", s.l, 0xff8a80],
        ["Seri", s.st + " (" + s.bs + ")", 0xce93d8]
    ]);

    var dr = jget(st, NS + "dr." + X.uid, {d: "", p: 0});
    var used = dr.d === dayKey() ? dr.p : 0;

    line(col, (pos ? "S\u0131ralamadaki yerin: #" + pos + " / " + rk.length + "   \u2022   " : "") + "Bug\u00fcnk\u00fc Arena RP puan\u0131n: " + used + " / " + CFG.dailyRpCap, 0x90a4ae, 11);

    var B = curBattle(st, X.uid);

    if (B)
    {
        head(col, "Ma\u00e7\u0131n");

        entry(col, {
            t1: B.a.cn + "  vs  " + B.b.cn, c1: 0xffffff,
            t2: MODES[B.mode].n + "  \u2022  Raunt " + B.rd + "  \u2022  " + (B.st === "live" ? "devam ediyor" : "bitti"),
            r1: B.st === "live" ? "CANLI" : "B\u0130TT\u0130", rc: B.st === "live" ? 0xff5252 : 0x90a4ae, rw: 56,
            btn: [["Ma\u00e7a D\u00f6n", "go.battle", BTN.bad, 64]]
        });
    }

    var chs = challengesAll(st, X.now);
    var shown = 0;

    for (i = 0; i < chs.length; i++)
    {
        var ch = chs[i];
        var m = MODES[ch.mode];

        if (ch.to.uid === X.uid)
        {
            if (!shown) head(col, "Meydan Okumalar");

            shown++;

            entry(col, {
                t1: ch.from.n + " sana meydan okuyor!", c1: 0xffffff,
                t2: m.n + "  \u2022  " + m.d + "  \u2022  " + Math.max(0, CFG.challengeSeconds - Math.floor((X.now - ch.t) / 1000)) + " sn",
                c2: m.c, bg: C(0x66, 0x4a2a10),
                btn: [["Kabul", "ch.acc." + ch.id, BTN.ok, 50], ["Red", "ch.rej." + ch.id, BTN.bad, 40]]
            });
        }
        else if (ch.from.uid === X.uid)
        {
            if (!shown) head(col, "Meydan Okumalar");

            shown++;

            entry(col, {
                t1: ch.to.n + " yan\u0131t bekleniyor...", c1: 0xb0bec5,
                t2: m.n + "  \u2022  " + Math.max(0, CFG.challengeSeconds - Math.floor((X.now - ch.t) / 1000)) + " sn kald\u0131", c2: m.c,
                btn: [["\u0130ptal", "ch.cancel." + ch.id, BTN.neu, 44]]
            });
        }
    }

    gap(col, 2);

    var r = col.row(3);

    r.getCurrent().h(18);
    btn(r, "Meydan Oku", "go.chal", BTN.blue);
    btn(r, "RP Zar\u0131 At", "go.dice", BTN.gold);
    btn(r, "Rehber", "go.guide", BTN.neu);
}

function page_chal(X, col)
{
    var st = X.st;
    var me = fighterOf(st, X.uid, X.name);

    head(col, "Meydan Okuma");

    for (var k in MODES) line(col, MODES[k].n + ": " + MODES[k].d, MODES[k].c, 11);

    gap(col, 2);

    if (liveBattle(st, X.uid))
    {
        line(col, "Zaten devam eden bir ma\u00e7\u0131n var. \u00d6nce onu bitirmelisin.", 0xffab91);

        return;
    }

    var online = X.c.getServer().getAllPlayers();
    var chs = challengesAll(st, X.now);
    var rows = [];
    var i, j;

    for (i = 0; i < online.size(); i++)
    {
        var pl = online.get(i);
        var uid = String(pl.getUniqueId());

        if (uid === X.uid) continue;

        var f = fighterOf(st, uid, String(pl.getName()));
        var s = statsGet(st, uid, String(pl.getName()));
        var busy = !!liveBattle(st, uid);

        for (j = 0; j < chs.length; j++)
        {
            if (chs[j].from.uid === uid || chs[j].to.uid === uid) busy = true;
        }

        rows.push({uid: uid, n: String(pl.getName()), f: f, s: s, busy: busy, war: warRel(st, me.fac, f.fac)});
    }

    if (rows.length === 0)
    {
        line(col, "\u00c7evrimi\u00e7i ba\u015fka oyuncu yok.", 0x78909c);

        return;
    }

    rows.sort(function (a, b) { return b.s.r - a.s.r; });

    var rg = prange(X, "chal", rows.length, 5);

    for (i = rg.from; i < rg.to; i++)
    {
        var o = rows[i];

        entry(col, {
            t1: o.f.cn + (o.f.cn !== o.n ? "  (" + o.n + ")" : ""), c1: 0xffffff,
            t2: o.f.lg + "  \u2022  Sv." + o.f.lv + "  \u2022  HP " + o.f.mhp + "  \u2022  G\u00fc\u00e7 " + o.f.atk,
            r1: o.s.r, r2: o.busy ? "me\u015fgul" : (o.war ? "SAVA\u015eTA" : ""), rc: 0xffc857, rc2: o.busy ? 0x90a4ae : 0xff5252, rw: 54,
            btn: [
                ["Dostluk", "ch.send." + o.uid + ".fr", BTN.ok, 52, o.busy],
                ["Dereceli", "ch.send." + o.uid + ".rk", BTN.gold, 58, o.busy],
                ["Sava\u015f", "ch.send." + o.uid + ".war", BTN.bad, 44, o.busy || !o.war]
            ]
        });
    }

    pager(col, "chal", rg);
    line(col, "Sava\u015f ma\u00e7\u0131 i\u00e7in iki oyuncunun birlikleri sava\u015fta olmal\u0131.", 0x607d8b, 11);
}

function page_live(X, col)
{
    var bs = scan(X.st, NS + "b.");
    var live = [];
    var i;

    for (i = 0; i < bs.length; i++)
    {
        if (bs[i].st === "live") live.push(bs[i]);
    }

    head(col, "Canl\u0131 Ma\u00e7lar");

    if (live.length === 0)
    {
        line(col, "\u015eu anda devam eden ma\u00e7 yok.", 0x78909c);

        return;
    }

    live.sort(function (a, b) { return b.t0 - a.t0; });

    var rg = prange(X, "live", live.length, 5);

    for (i = rg.from; i < rg.to; i++)
    {
        var B = live[i];
        var mine = sideOf(B, X.uid) !== "";
        var btns = [[mine ? "Ma\u00e7a D\u00f6n" : "\u0130zle", "ls.watch." + B.id, mine ? BTN.bad : BTN.blue, 56]];

        if (X.staff) btns.push(["\u0130ptal", "ls.void." + B.id, BTN.neu, 40]);

        entry(col, {
            t1: B.a.cn + "  vs  " + B.b.cn, c1: 0xffffff,
            t2: MODES[B.mode].n + "  \u2022  Raunt " + B.rd + "  \u2022  HP " + B.a.hp + " - " + B.b.hp + "  \u2022  " + ago(B.t0), c2: MODES[B.mode].c,
            r1: "CANLI", rc: 0xff5252, rw: 46, btn: btns
        });
    }

    pager(col, "live", rg);
}

function page_dice(X, col)
{
    var st = X.st;
    var f = fighterOf(st, X.uid, X.name);
    var attr = flt(X, "dattr", "str");
    var rad = flt(X, "drad", "30");
    var i;

    head(col, "RP Zar\u0131");
    line(col, "Eylemin sonucunu adil bir zarla belirle. Sonu\u00e7 yak\u0131ndaki oyunculara duyurulur ve kaydedilir.", 0x78909c, 11);

    var items = [];

    for (i = 0; i < ATTR.length; i++)
    {
        var m = attrMod(f, ATTR[i][0]);

        items.push([ATTR[i][1], (m >= 0 ? "+" : "") + m, 0xffc857]);
    }

    stats(col, items);

    line(col, "\u00d6zellik", 0x90a4ae);
    chips(col, X, "dattr", ATTR, attr);
    line(col, "Duyuru mesafesi", 0x90a4ae);
    chips(col, X, "drad", [["0", "Sadece ben"], ["15", "Yak\u0131n (15)"], ["30", "Orta (30)"], ["50", "Geni\u015f (50)"]], rad);
    slider(col, X, "n_ddc", "Hedef zar (0 = yok)", 0, 30, 0);
    slider(col, X, "n_dx", "Ekstra bonus", -5, 5, 0);
    line(col, "Ne denedi\u011fini yaz (iste\u011fe ba\u011fl\u0131)", 0x90a4ae);
    input(col, X, "dnote", "\u00d6rn: duvar\u0131 t\u0131rman\u0131yorum", 60);

    var b = col.row(3);

    b.getCurrent().h(20);
    btn(b, "Zar At", "dc.roll", BTN.blue, 0, 20);

    var l = X.v.last;

    if (l)
    {
        var cols = {0: 0x4fc3f7, 1: 0x69f0ae, 2: 0xff8a80, 3: 0xffd740, 4: 0xff5252};

        head(col, "Son Zar");
        card(col, [
            [ATTRN[l.attr] + ":  zar " + l.roll + (l.mod ? "  +" + l.mod : "") + (l.extra ? (l.extra > 0 ? "  +" : "  ") + l.extra : "") + "  =  " + l.total + (l.dc ? "   (hedef " + l.dc + ")" : ""), 0xffffff],
            [l.text || "Hedef belirtilmedi", cols[l.code]]
        ], C(0x66, 0x14202c));
    }

    var log = jget(st, NS + "dl", []);
    var mine = [];

    for (i = 0; i < log.length; i++)
    {
        if (log[i].n === X.name) mine.push(log[i]);
    }

    if (mine.length > 0)
    {
        head(col, "Son Zarlar\u0131m");

        for (i = 0; i < Math.min(5, mine.length); i++)
        {
            var o = mine[i];

            entry(col, {
                t1: ATTRN[o.a] + "  \u2192  " + o.r + (o.m ? " +" + o.m : "") + (o.x ? " " + o.x : "") + " = " + o.tot,
                c1: o.k === 3 ? 0xffd740 : (o.k === 4 ? 0xff5252 : 0xffffff),
                t2: (o.note ? clip(o.note, 36) + "  \u2022  " : "") + ago(o.t), h: 24,
                r1: o.dc ? (o.k === 1 || o.k === 3 ? "BA\u015eARILI" : "BA\u015eARISIZ") : "", rc: (o.k === 1 || o.k === 3) ? 0x69f0ae : 0xff8a80, rw: 64
            });
        }
    }
}

function page_rank(X, col)
{
    var st = X.st;
    var mode = flt(X, "rk", "rt");
    var i;

    head(col, "S\u0131ralama ve Cephe");
    chips(col, X, "rk", [["rt", "Arena Reytingi"], ["wr", "Cephe Durumu"]], mode);
    gap(col, 2);

    if (mode === "wr")
    {
        var rel = scan(st, ATH + "d.");
        var wars = [];

        for (i = 0; i < rel.length; i++)
        {
            if (rel[i].s === "war") wars.push(rel[i]);
        }

        if (wars.length === 0)
        {
            line(col, "\u015eu anda aktif bir sava\u015f yok.", 0x78909c);

            return;
        }

        for (i = 0; i < wars.length; i++)
        {
            var fa = jget(st, ATH + "f." + wars[i].a, null);
            var fb = jget(st, ATH + "f." + wars[i].b, null);

            if (!fa || !fb) continue;

            var ws = jget(st, warKey(wars[i].a, wars[i].b), {sa: 0, sb: 0, n: 0});

            entry(col, {
                t1: "[" + fa.tg + "] " + fa.n + "  vs  [" + fb.tg + "] " + fb.n, c1: 0xffffff,
                t2: ws.n + " muharebe  \u2022  sava\u015f " + ago(wars[i].t) + " ba\u015flad\u0131",
                r1: ws.sa + " - " + ws.sb, rc: 0xff8a65, rw: 56, h: 26
            });
        }

        line(col, "Cephe skoru, Sava\u015f modundaki d\u00fcello galibiyetlerinden olu\u015fur. RP yetkilileri fetih kararlar\u0131nda bunu dikkate alabilir.", 0x607d8b, 11);

        return;
    }

    var rk = rankedStats(st);

    if (rk.length === 0) line(col, "Hen\u00fcz dereceli ma\u00e7 oynanmad\u0131.", 0x78909c);

    for (i = 0; i < Math.min(10, rk.length); i++)
    {
        entry(col, {
            t1: "#" + (i + 1) + "  " + rk[i].n, c1: medalColor(i),
            t2: rk[i].w + " galibiyet  \u2022  " + rk[i].l + " yenilgi  \u2022  seri " + rk[i].st,
            r1: rk[i].r, rc: 0xffc857, rw: 52, h: 24,
            bg: rk[i].n === X.name ? C(0x77, 0x4a2a10) : C(0x55, 0x1c1218)
        });
    }
}

function page_hist(X, col)
{
    var arr = jget(X.st, NS + "h." + X.uid, []);

    head(col, "Ge\u00e7mi\u015fim");

    if (arr.length === 0)
    {
        line(col, "Hen\u00fcz tamamlanm\u0131\u015f bir ma\u00e7\u0131n yok.", 0x78909c);

        return;
    }

    var rg = prange(X, "hist", arr.length, 6);

    for (var i = rg.from; i < rg.to; i++)
    {
        var o = arr[i];

        entry(col, {
            t1: (o.w ? "ZAFER" : "YEN\u0130LG\u0130") + "  vs  " + o.op, c1: o.w ? 0x69f0ae : 0xff8a80,
            t2: MODES[o.m].n + "  \u2022  " + o.rd + " raunt  \u2022  " + clip(o.y, 24) + "  \u2022  " + ago(o.t), c2: MODES[o.m].c,
            r1: o.d ? (o.d > 0 ? "+" : "") + o.d : "-", rc: o.d > 0 ? 0x69f0ae : (o.d < 0 ? 0xff8a80 : 0x90a4ae), rw: 40, h: 24
        });
    }

    pager(col, "hist", rg);
}

function page_guide(X, col)
{
    var sections = [
        ["Nas\u0131l \u00e7al\u0131\u015f\u0131r?", "Ma\u00e7lar s\u0131ra tabanl\u0131d\u0131r. \u0130kiniz de zar atars\u0131n\u0131z, sunucu sonucu hesaplar; kimse kimseyi 'vurdum' diyerek yenemez. \u0130lk hamleyi H\u0131z + zar belirler."],
        ["De\u011ferlerin", "HP, Sald\u0131r\u0131, Savunma ve H\u0131z; efsanenin g\u00fcc\u00fcnden (1-5) ve RP seviyenden hesaplan\u0131r. Yani Athena'da seviye atlad\u0131k\u00e7a Arena'da da g\u00fc\u00e7lenirsin."],
        ["Hamleler", "Sald\u0131r: bedava. G\u00fc\u00e7l\u00fc Sald\u0131r\u0131: 25 enerji, daha \u00e7ok hasar ama daha zor isabet. \u00d6zel: 40 enerji, \u00e7ift hasar, savunman\u0131n yar\u0131s\u0131n\u0131 yok sayar, 3 tur bekleme. Savun: +20 enerji ve savunma artar. Odaklan: +30 enerji, sonraki sald\u0131r\u0131 g\u00fc\u00e7lenir. Teslim Ol: ma\u00e7\u0131 b\u0131rak\u0131r."],
        ["Zar kural\u0131", "Her sald\u0131r\u0131da 20 y\u00fczl\u00fc zar at\u0131l\u0131r: 20 = kritik vuru\u015f, 1 = \u0131ska. Di\u011fer de\u011ferlerde Sald\u0131r\u0131 bonusu rakibin ka\u00e7\u0131nma de\u011ferini ge\u00e7erse isabet olur."],
        ["Modlar", "Dostluk puan vermez. Dereceli reyting ve RP puan\u0131 verir. Sava\u015f modu, sava\u015fta olan birliklerin \u00fcyeleri aras\u0131nda oynan\u0131r; ek olarak cephe skoruna yaz\u0131l\u0131r."],
        ["Adalet", "Ayn\u0131 rakiple g\u00fcnde " + CFG.pairDailyCap + " dereceli ma\u00e7a kadar puan al\u0131n\u0131r, g\u00fcnl\u00fck Arena RP limiti " + CFG.dailyRpCap + "'tir. Rakibin " + CFG.turnSeconds + " sn boyunca hamle yapmazsa zaman a\u015f\u0131m\u0131 ilan edebilirsin."],
        ["RP Zar\u0131", "Sava\u015f d\u0131\u015f\u0131nda da (t\u0131rmanma, ikna, ka\u00e7\u0131\u015f...) bir \u00f6zellik se\u00e7ip zar atabilirsin. Sonu\u00e7 yak\u0131ndaki oyunculara duyurulur, personel denetim g\u00fcnl\u00fc\u011f\u00fcnden g\u00f6rebilir."]
    ];

    head(col, "Arena Rehberi");

    for (var i = 0; i < sections.length; i++)
    {
        line(col, sections[i][0], 0xffc857, 13);
        textBlock(col, sections[i][1], 0xcfd8dc);
        gap(col, 2);
    }
}

function page_dlog(X, col)
{
    var log = jget(X.st, NS + "dl", []);
    var q = norm(inp(X, "dq"));
    var rows = [];
    var i;

    head(col, "Zar Denetim G\u00fcnl\u00fc\u011f\u00fc");

    var r = col.row(3);

    r.getCurrent().h(16);
    X.cur.push("dq");
    r.textbox(inp(X, "dq")).id("in.dq").h(16).tooltip("Oyuncu ad\u0131na g\u00f6re filtrele").maxLength(24);
    btn(r, "Ara", "dl.search", BTN.blue, 40, 16);
    btn(r, "S\u0131f\u0131rla", "dl.clear", BTN.neu, 50, 16);

    for (i = 0; i < log.length; i++)
    {
        if (q.length === 0 || norm(log[i].n).indexOf(q) >= 0 || norm(log[i].cn).indexOf(q) >= 0) rows.push(log[i]);
    }

    if (q.length > 0 && rows.length > 0)
    {
        var sum = 0, n20 = 0, n1 = 0;

        for (i = 0; i < rows.length; i++)
        {
            sum += rows[i].r;

            if (rows[i].r === 20) n20++;
            if (rows[i].r === 1) n1++;
        }

        stats(col, [
            ["Zar say\u0131s\u0131", rows.length, 0xffc857],
            ["Ortalama", (Math.round(sum / rows.length * 10) / 10) + " (10.5)", 0x81d4fa],
            ["Kritik (20)", n20, 0xffd740],
            ["Iska (1)", n1, 0xff8a80]
        ]);
    }

    if (rows.length === 0)
    {
        line(col, "Kay\u0131t bulunamad\u0131.", 0x78909c);

        return;
    }

    var rg = prange(X, "dlog", rows.length, 6);

    for (i = rg.from; i < rg.to; i++)
    {
        var o = rows[i];

        entry(col, {
            t1: o.n + (o.cn !== o.n ? " (" + o.cn + ")" : "") + "  \u2022  " + ATTRN[o.a], c1: 0xffffff,
            t2: "zar " + o.r + (o.m ? " +" + o.m : "") + (o.x ? " " + o.x : "") + " = " + o.tot + (o.dc ? "  (hedef " + o.dc + ")" : "") + (o.note ? "  \u2022  " + clip(o.note, 24) : "") + "  \u2022  " + ago(o.t),
            r1: o.r === 20 ? "KR\u0130T\u0130K" : (o.r === 1 ? "ISKA" : ""), rc: o.r === 20 ? 0xffd740 : 0xff5252, rw: 50, h: 24
        });
    }

    pager(col, "dlog", rg);
}

// ---------------------------------------------------------------- islemler
function act_dl(X, a)
{
    if (!X.staff) return res(false, "Bu i\u015flem i\u00e7in yetkin yok.");

    if (a[1] === "clear") delete X.v["in"].dq;

    X.v.pn.dlog = 0;
}

function act_ch(X, a)
{
    var st = X.st;
    var verb = a[1];
    var now = X.now;

    if (verb === "cancel" || verb === "rej")
    {
        var c0 = jget(st, NS + "c." + a[2], null);

        if (!c0) return res(false, "Bu meydan okuma art\u0131k yok.");

        if (verb === "cancel" && c0.from.uid !== X.uid) return res(false, "Bu meydan okuma sana ait de\u011fil.");
        if (verb === "rej" && c0.to.uid !== X.uid) return res(false, "Bu meydan okuma sana y\u00f6neltilmemi\u015f.");

        st.reset(NS + "c." + c0.id);

        if (verb === "rej") athNotify(X.c, c0.from.uid, X.name + " meydan okuman\u0131 reddetti.", "red");

        bump(c0.from.uid);
        bump(c0.to.uid);

        return res(true, verb === "rej" ? "Meydan okuma reddedildi." : "Meydan okuma iptal edildi.");
    }

    if (verb === "send")
    {
        var tuid = a[2];
        var mode = a[3];

        if (!MODES[mode]) return res(false, "Ge\u00e7ersiz mod.");
        if (tuid === X.uid) return res(false, "Kendine meydan okuyamazs\u0131n.");

        var target = onlinePlayer(X.c, tuid);

        if (!target) return res(false, "Oyuncu \u00e7evrimd\u0131\u015f\u0131.");
        if (liveBattle(st, X.uid)) return res(false, "Zaten devam eden bir ma\u00e7\u0131n var.");
        if (liveBattle(st, tuid)) return res(false, "Rakip \u015fu anda bir ma\u00e7ta.");

        var chs = challengesAll(st, now);

        for (var i = 0; i < chs.length; i++)
        {
            if (chs[i].from.uid === X.uid) return res(false, "Zaten bekleyen bir meydan okuman var.");
            if (chs[i].from.uid === tuid || chs[i].to.uid === tuid) return res(false, "Rakip ba\u015fka bir meydan okumayla me\u015fgul.");
        }

        var fa = fighterOf(st, X.uid, X.name), fb = fighterOf(st, tuid, String(target.getName()));

        if (mode === "war" && !warRel(st, fa.fac, fb.fac)) return res(false, "Sava\u015f ma\u00e7\u0131 i\u00e7in birlikleriniz sava\u015fta olmal\u0131.");

        var id = nid(st, "c");

        jset(st, NS + "c." + id, {id: id, from: {uid: X.uid, n: X.name}, to: {uid: tuid, n: String(target.getName())}, mode: mode, t: now});

        athNotify(X.c, tuid, X.name + " sana " + MODES[mode].n + " d\u00fcellosu i\u00e7in meydan okudu! Arena'y\u0131 a\u00e7\u0131p kabul edebilirsin.", "gold");
        titleTo(target, "MEYDAN OKUMA", X.name + " - " + MODES[mode].n);
        sfx(target, "minecraft:block.note.pling", 1.5);
        bump(tuid);

        return res(true, String(target.getName()) + " oyuncusuna meydan okudun. Yan\u0131t bekleniyor.");
    }

    if (verb === "acc")
    {
        var ch = jget(st, NS + "c." + a[2], null);

        if (!ch || now - ch.t > CFG.challengeSeconds * 1000) return res(false, "Bu meydan okuman\u0131n s\u00fcresi dolmu\u015f.");
        if (ch.to.uid !== X.uid) return res(false, "Bu meydan okuma sana y\u00f6neltilmemi\u015f.");
        if (liveBattle(st, ch.from.uid) || liveBattle(st, X.uid)) return res(false, "Oyunculardan biri zaten bir ma\u00e7ta.");

        var rated = ch.mode !== "fr";

        if (rated)
        {
            var pr = jget(st, pairKey(ch.from.uid, ch.to.uid), {d: "", n: 0});

            if (pr.d === dayKey() && pr.n >= CFG.pairDailyCap) rated = false;
        }

        if (ch.mode === "war")
        {
            var wa = fighterOf(st, ch.from.uid, ch.from.n), wb = fighterOf(st, ch.to.uid, ch.to.n);

            if (!warRel(st, wa.fac, wb.fac)) return res(false, "Birlikleriniz art\u0131k sava\u015fta de\u011fil.");
        }

        var B = newBattle(st, ch, ch.mode, rated);

        if (ch.mode !== "fr" && !rated) blog(B, "G\u00fcnl\u00fck e\u015fle\u015fme limiti dolu: bu ma\u00e7 puan vermeyecek.", "w");

        jset(st, NS + "b." + B.id, B);
        st.setNumber(NS + "cur." + ch.from.uid, B.id);
        st.setNumber(NS + "cur." + ch.to.uid, B.id);
        st.reset(NS + "c." + ch.id);

        // meydan okuyanin ekranini savas ekranina al
        var fv = getView(ch.from.n);

        fv.pg = "battle";
        fv.spec = 0;
        setView(ch.from.n, fv);

        athNotify(X.c, ch.from.uid, X.name + " meydan okuman\u0131 kabul etti! D\u00fcello ba\u015fl\u0131yor.", "green");
        bump(ch.from.uid);

        X.v.pg = "battle";
        X.v.spec = 0;

        return;
    }
}

function act_bt(X, a)
{
    var st = X.st;
    var act = a[1];

    if (act === "refresh") return;

    if (act === "exit")
    {
        X.v.pg = "arena";
        X.v.spec = 0;

        return;
    }

    var B = battleForView(X);

    if (!B) { X.v.pg = "arena"; return res(false, "Ma\u00e7 bulunamad\u0131."); }

    var side = sideOf(B, X.uid);

    if (act === "leave")
    {
        if (B.st === "live") return res(false, "Ma\u00e7 hen\u00fcz bitmedi.");

        if (side) st.reset(NS + "cur." + X.uid);

        X.v.pg = "arena";
        X.v.spec = 0;

        return;
    }

    if (side === "") return res(false, "\u0130zleyiciler hamle yapamaz.");
    if (B.st !== "live") return res(false, "Ma\u00e7 bitti.");

    if (act === "sur")
    {
        blog(B, B[side].cn + " teslim oldu.", "y");
        finish(X.c, B, other(side), B[side].cn + " teslim oldu");

        return;
    }

    if (act === "to")
    {
        if (!timeoutEligible(B, X.uid, X.now)) return res(false, "Zaman a\u015f\u0131m\u0131 hen\u00fcz ilan edilemez.");

        blog(B, B[other(side)].cn + " " + CFG.turnSeconds + " sn boyunca hamle yapmad\u0131.", "y");
        finish(X.c, B, side, "rakip zaman a\u015f\u0131m\u0131na u\u011frad\u0131");

        return;
    }

    if (B.turn !== side) return res(false, "S\u0131ra sende de\u011fil.");
    if (!contains(["atk", "pow", "def", "spc", "foc"], act)) return false;
    if (!canAct(B, side, act)) return res(false, act === "spc" && B[side].sp > 0 ? "\u00d6zel g\u00fc\u00e7 hen\u00fcz haz\u0131r de\u011fil." : "Yeterli enerjin yok.");

    var w = applyAction(B, side, act);

    if (w) finish(X.c, B, w, B[other(w)].cn + " yenildi");
    else
    {
        jset(st, NS + "b." + B.id, B);
        bump(B[other(side)].uid);
    }
}

function act_ls(X, a)
{
    var B = jget(X.st, NS + "b." + a[2], null);

    if (!B) return res(false, "Ma\u00e7 art\u0131k yok.");

    if (a[1] === "watch")
    {
        X.v.bid = B.id;
        X.v.spec = sideOf(B, X.uid) ? 0 : 1;
        X.v.pg = "battle";

        return;
    }

    if (a[1] === "void")
    {
        if (!X.staff) return res(false, "Bu i\u015flem i\u00e7in yetkin yok.");
        if (B.st !== "live") return res(false, "Ma\u00e7 zaten bitti.");

        finish(X.c, B, "", X.name + " ma\u00e7\u0131 iptal etti");

        return res(true, "Ma\u00e7 h\u00fck\u00fcms\u00fcz say\u0131ld\u0131.");
    }
}

function act_dc(X, a)
{
    var key = NS + "dt." + X.uid;
    var last = gnum(key);

    if (X.now - last < 1500) return res(false, "\u00c7ok h\u0131zl\u0131! Biraz bekle.");

    mappet.set(key, X.now);

    var attr = flt(X, "dattr", "str");
    var rad = parseInt(flt(X, "drad", "30"), 10);
    var dc = clamp(Math.round(Number(X.v["in"].n_ddc || 0)), 0, 30);
    var ex = clamp(Math.round(Number(X.v["in"].n_dx || 0)), -5, 5);
    var note = trim(inp(X, "dnote"));
    var r = rollDice(X.c, X.p, attr, dc, ex, note, rad);

    r.attr = attr;
    X.v.last = r;
    clearIn(X, ["dnote"]);

    return res(true, ATTRN[attr] + ": zar " + r.roll + " \u2192 " + r.total + (r.text ? "  (" + r.text + ")" : ""));
}

// ---------------------------------------------------------------- tablolar
var PAGE_FN = {
    arena: page_arena, chal: page_chal, live: page_live, dice: page_dice,
    rank: page_rank, hist: page_hist, guide: page_guide, dlog: page_dlog
};

var ACT = {
    nav: act_nav, flt: act_flt, sub: act_sub, pg: act_pg, go: act_go,
    ch: act_ch, bt: act_bt, ls: act_ls, dc: act_dc, dl: act_dl
};