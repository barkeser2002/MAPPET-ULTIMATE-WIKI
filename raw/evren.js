// =====================================================================
//  STRATEJİ MASASI - EVREN HARİTASI  (Mappet script)
//  Athena Roleplay için: birlik kur, bölge fethet, diplomasi yap, savaş ver.
//
//  KURULUM:
//   1) Mappet panelinde "evren_haritasi" adıyla bir script oluştur
//      (sonuna .js yazma) ve bu dosyanın tamamını yapıştır.
//   2) Aşağıdaki CFG.ADMINS listesine yönetim yetkisi olacak oyuncu adlarını yaz.
//   3) "main" fonksiyonunu bir item / komut / tuşa bağla. Harita açılır.
//
//  Tüm veriler Mappet sunucu state'lerinde tutulur (sunucu kapansa da kalır).
//  Türkçe karakterler \u kodlarıyla yazıldı, dosya kodlaması fark etmez.
// =====================================================================

var CFG = {
    SERVER_NAME: "ATHENA ROLEPLAY",

    // Yönetim yetkisi olanlar (büyük/küçük harf önemsiz). BURAYI DOLDUR!
    ADMINS: [],

    SEED: 20260,              // Harita tohumu. Değiştirirsen harita değişir (veriyi sıfırla!)
    MAP_W: 12,
    MAP_H: 8,

    START_GP: 150,            // Yeni kurulan birliğin başlangıç hazinesi (Güç Puanı)
    CLAIM_COST: 40,           // Boş bölge toplama bedeli
    CLAIM_COOLDOWN_MIN: 10,   // İki bölge toplama arası bekleme (dk)
    RECRUIT_COST: 30,         // +10 asker bedeli
    RECRUIT_AMOUNT: 10,
    MAX_TROOPS: 100,          // Bölge başına en fazla asker
    FORT_COST: [60, 120, 200],// Tahkimat 1, 2, 3. seviye bedelleri
    ATTACK_MIN: 10,           // Bir saldırıda en az gönderilecek asker
    RP_WINDOW_MIN: 10,        // Saldırıdan sonra bu süre sadece RP savaşı; sonra otomatik çözüm açılır
    INCOME_CAP_HOURS: 48,     // Çevrimdışıyken en fazla bu kadar saatlik gelir birikir
    MAX_FACTIONS: 16,
    MAX_MEMBERS: 20,
    SOUNDS: true
};

var VERSION = "1.0";
// ---------------------------------------------------------------------
//  YARDIMCILAR
// ---------------------------------------------------------------------
var SS = "\u00a7";

function C(alpha, rgb) { return (alpha << 24) | rgb; }

function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

function lc(s) { return String(s).toLowerCase(); }

function nk(name) { return lc(name).replace(/[^a-z0-9_]/g, "_"); }

function now() { return new Date().getTime(); }

function pad2(n) { return ("0" + Math.floor(n)).slice(-2); }

function fmtDate(ts)
{
    var d = new Date(Number(ts));

    return pad2(d.getDate()) + "." + pad2(d.getMonth() + 1) + " " + pad2(d.getHours()) + ":" + pad2(d.getMinutes());
}

function ago(ts)
{
    var s = Math.floor((now() - Number(ts)) / 1000);

    if (s < 45) return "az \u00f6nce";
    if (s < 3600) return Math.max(1, Math.floor(s / 60)) + " dk \u00f6nce";
    if (s < 86400) return Math.floor(s / 3600) + " sa \u00f6nce";

    return Math.floor(s / 86400) + " g\u00fcn \u00f6nce";
}

function clean(s, max)
{
    if (s === null || s === undefined) return "";

    var t = String(s).replace(/[\u00a7\r\n\t]/g, " ").replace(/\s+/g, " ").replace(/^\s+|\s+$/g, "");

    return max ? t.substring(0, max) : t;
}

function trunc(s, n)
{
    s = String(s);

    return s.length > n ? s.substring(0, Math.max(0, n - 1)) + "\u2026" : s;
}

function wrap(text, maxChars, maxLines)
{
    var words = String(text).split(" ");
    var lines = [];
    var cur = "";

    for (var i = 0; i < words.length; i++)
    {
        var w = words[i];

        if (w === "") continue;

        while (w.length > maxChars)
        {
            if (cur !== "") { lines.push(cur); cur = ""; }

            lines.push(w.substring(0, maxChars));
            w = w.substring(maxChars);
        }

        if (cur === "") cur = w;
        else if ((cur + " " + w).length <= maxChars) cur += " " + w;
        else { lines.push(cur); cur = w; }
    }

    if (cur !== "") lines.push(cur);

    if (maxLines && lines.length > maxLines)
    {
        lines = lines.slice(0, maxLines);
        lines[maxLines - 1] = trunc(lines[maxLines - 1] + "...", maxChars);
    }

    return lines;
}

function jparse(raw, def)
{
    if (raw === null || raw === undefined) return def;

    try { return JSON.parse(String(raw)); }
    catch (e) { return def; }
}

function mix(a, b, t)
{
    var ar = (a >> 16) & 255, ag = (a >> 8) & 255, ab = a & 255;
    var br = (b >> 16) & 255, bg = (b >> 8) & 255, bb = b & 255;

    return (Math.round(ar + (br - ar) * t) << 16) | (Math.round(ag + (bg - ag) * t) << 8) | Math.round(ab + (bb - ab) * t);
}

function sfx(p, id, vol, pitch)
{
    if (!CFG.SOUNDS) return;

    try
    {
        var pos = p.getPosition();

        p.playSound(id, pos.x, pos.y, pos.z, vol, pitch);
    }
    catch (e) { }
}

// ---------------------------------------------------------------------
//  ARAZİ VE HARİTA ÜRETİMİ (tohumdan, herkes için aynı)
// ---------------------------------------------------------------------
var TERRAIN = {
    deniz: { name: "Deniz", top: 0x2f78bd, bot: 0x1c5390, inc: 0, def: 1.0, land: false },
    ova: { name: "Ova", top: 0x74b35a, bot: 0x4f8c3e, inc: 14, def: 1.0, land: true },
    orman: { name: "Orman", top: 0x4d9247, bot: 0x2e6a2d, inc: 10, def: 1.1, land: true },
    dag: { name: "Da\u011f", top: 0x9aa0ae, bot: 0x6a7080, inc: 8, def: 1.35, land: true },
    col: { name: "\u00c7\u00f6l", top: 0xe0c477, bot: 0xb9984f, inc: 6, def: 0.95, land: true },
    kar: { name: "Kar", top: 0xe8f1f9, bot: 0xbccfe0, inc: 7, def: 1.1, land: true }
};

var NAME_A = [
    "K\u0131z\u0131l", "G\u00f6lge", "Alt\u0131n", "Demir", "Y\u0131ld\u0131z", "Ejder", "Kara", "Mavi", "Buz", "Ate\u015f",
    "G\u00fcm\u00fc\u015f", "Kadim", "F\u0131rt\u0131na", "Ay", "G\u00fcne\u015f", "Z\u00fcmr\u00fct", "Kuzey", "G\u00fcney", "Do\u011fu", "Bat\u0131"
];

var NAME_B = {
    ova: ["Ova", "Vadi", "\u00c7ay\u0131r", "Yayla"],
    orman: ["Orman", "Koru", "Ormanl\u0131k", "\u00c7al\u0131l\u0131k"],
    dag: ["Da\u011f", "Zirve", "Kayal\u0131k", "Ge\u00e7it"],
    col: ["\u00c7\u00f6l", "Kumul", "Vaha", "Mesa"],
    kar: ["Buzul", "Tundra", "Karl\u0131k", "Doruk"],
    deniz: ["Denizi", "K\u00f6rfez", "Okyanus", "Bo\u011faz"]
};

function rng(seed)
{
    var s = seed >>> 0;

    return function ()
    {
        s = (s * 1664525 + 1013904223) >>> 0;

        return s / 4294967296;
    };
}

function percentile(arr, q)
{
    var a = arr.slice().sort(function (x, y) { return x - y; });

    return a[clamp(Math.floor(q * a.length), 0, a.length - 1)];
}

function genMap()
{
    var W = CFG.MAP_W, H = CFG.MAP_H, r = rng(CFG.SEED), x, y, dx, dy;

    function grid()
    {
        var g = [];

        for (y = 0; y < H; y++) { g[y] = []; for (x = 0; x < W; x++) g[y][x] = r(); }

        return g;
    }

    function blur(g)
    {
        var o = [];

        for (y = 0; y < H; y++)
        {
            o[y] = [];

            for (x = 0; x < W; x++)
            {
                var s = 0, n = 0;

                for (dy = -1; dy <= 1; dy++)
                {
                    for (dx = -1; dx <= 1; dx++)
                    {
                        var yy = y + dy, xx = x + dx;

                        if (yy < 0 || yy >= H || xx < 0 || xx >= W) continue;

                        s += g[yy][xx];
                        n++;
                    }
                }

                o[y][x] = s / n;
            }
        }

        return o;
    }

    var hgt = blur(blur(grid()));
    var mst = blur(blur(grid()));
    var all = [], i;

    // kenarlara doğru deniz eğilimi
    for (y = 0; y < H; y++)
    {
        for (x = 0; x < W; x++)
        {
            var edge = Math.min(x, W - 1 - x, y, H - 1 - y);

            hgt[y][x] -= Math.max(0, 2 - edge) * 0.05;
            all.push(hgt[y][x]);
        }
    }

    var sea = percentile(all, 0.2);
    var landH = [], landM = [];

    for (y = 0; y < H; y++)
    {
        for (x = 0; x < W; x++)
        {
            if (hgt[y][x] >= sea) { landH.push(hgt[y][x]); landM.push(mst[y][x]); }
        }
    }

    var mtn = percentile(landH, 0.8);
    var dry = percentile(landM, 0.14);
    var wet = percentile(landM, 0.6);
    var used = {};
    var tiles = [];

    function pick(t)
    {
        var base, tries = 0, nm;

        do
        {
            base = NAME_A[Math.floor(r() * NAME_A.length)] + " " + NAME_B[t][Math.floor(r() * NAME_B[t].length)];
            nm = tries > 8 ? base + " " + (tries - 7) : base;
            tries++;
        } while (used[nm]);

        used[nm] = true;

        return nm;
    }

    for (y = 0; y < H; y++)
    {
        for (x = 0; x < W; x++)
        {
            var t;

            if (hgt[y][x] < sea) t = "deniz";
            else if (hgt[y][x] >= mtn) t = "dag";
            else if (y <= 1) t = "kar";
            else if (mst[y][x] <= dry) t = "col";
            else if (mst[y][x] >= wet) t = "orman";
            else t = "ova";

            tiles.push({ i: y * W + x, x: x, y: y, t: t, n: pick(t) });
        }
    }

    return { w: W, h: H, tiles: tiles };
}

var _MD = null;

function MD()
{
    if (_MD === null) _MD = genMap();

    return _MD;
}

function neighbors(i)
{
    var W = CFG.MAP_W, H = CFG.MAP_H, x = i % W, y = Math.floor(i / W), out = [];

    if (y > 0) out.push(i - W);
    if (x < W - 1) out.push(i + 1);
    if (y < H - 1) out.push(i + W);
    if (x > 0) out.push(i - 1);

    return out;
}

function isLand(i) { return TERRAIN[MD().tiles[i].t].land; }

// ---------------------------------------------------------------------
//  VERİ KATMANI (Mappet sunucu state'leri)
// ---------------------------------------------------------------------
function ST(c) { return c.getServer().getStates(); }

function dget(c, key, def)
{
    var st = ST(c);

    return st.has(key) ? jparse(st.getString(key), def) : def;
}

function dset(c, key, obj) { ST(c).setString(key, JSON.stringify(obj)); }

function ddel(c, key)
{
    var st = ST(c);

    if (st.has(key)) st.reset(key);
}

function nextId(c, name)
{
    var st = ST(c);

    st.add("ev.seq." + name, 1);

    return Math.floor(st.getNumber("ev.seq." + name));
}

function isAdmin(name)
{
    var n = lc(name);

    for (var i = 0; i < CFG.ADMINS.length; i++) if (lc(CFG.ADMINS[i]) === n) return true;

    return false;
}

function findOnline(c, name)
{
    var list = c.getServer().getAllPlayers();
    var n = lc(name);

    for (var i = 0; i < list.size(); i++)
    {
        var p = list.get(i);

        if (p && lc(p.getName()) === n) return p;
    }

    return null;
}

// oyuncuya mesaj: çevrimiçiyse sohbete, değilse bir sonraki girişte iletilir
function tell(c, name, text)
{
    var pl = findOnline(c, name);

    if (pl)
    {
        try { pl.send(SS + "6[EVREN] " + SS + "f" + text); sfx(pl, "minecraft:entity.experience_orb.pickup", 0.6, 1.2); }
        catch (e) { }

        return;
    }

    var key = "ev.msg." + nk(name);
    var list = dget(c, key, []);

    list.push({ ts: now(), t: clean(text, 140) });

    if (list.length > 20) list = list.slice(list.length - 20);

    dset(c, key, list);
}

function tellFaction(c, f, text, except)
{
    if (!f) return;

    for (var i = 0; i < f.mb.length; i++)
    {
        if (except && lc(f.mb[i]) === lc(except)) continue;

        tell(c, f.mb[i], text);
    }
}

// tarih defteri
function hist(c, kind, text)
{
    var list = dget(c, "ev.hist", []);

    list.push({ ts: now(), k: kind, t: clean(text, 120) });

    if (list.length > 200) list = list.slice(list.length - 200);

    dset(c, "ev.hist", list);
}

// ---------------------------------------------------------------------
//  BİRLİKLER, HARİTA DURUMU, İLİŞKİLER
// ---------------------------------------------------------------------
var COLORS = [0xe74c3c, 0xe67e22, 0xf1c40f, 0x2ecc71, 0x1abc9c, 0x3498db, 0x9b59b6, 0xe84393, 0xecf0f1, 0x95a5a6, 0x8d6e63, 0x00e5ff];
var EMBLEMS = ["\u2605", "\u2666", "\u2663", "\u2660", "\u2665", "\u2600", "\u263d", "\u2726", "\u273f", "\u265b", "\u2691", "\u2620"];

function facIdx(c) { return dget(c, "ev.f.idx", []); }

function facGet(c, id) { return id ? dget(c, "ev.f." + id, null) : null; }

function facPut(c, f) { dset(c, "ev.f." + f.id, f); }

function facList(c)
{
    var idx = facIdx(c), out = [];

    for (var i = 0; i < idx.length; i++)
    {
        var f = facGet(c, idx[i]);

        if (f) out.push(f);
    }

    return out;
}

function facOf(c, name)
{
    var st = ST(c), key = "ev.pm." + nk(name);

    if (!st.has(key)) return null;

    return facGet(c, Math.floor(st.getNumber(key)));
}

function setFacOf(c, name, id)
{
    var st = ST(c), key = "ev.pm." + nk(name);

    if (id > 0) st.setNumber(key, id);
    else if (st.has(key)) st.reset(key);
}

function mapState(c) { return dget(c, "ev.map", {}); }

function mapPut(c, m) { dset(c, "ev.map", m); }

function facName(c, id)
{
    var f = facGet(c, id);

    return f ? f.n : "Sahipsiz";
}

function incomeOf(f, map)
{
    var inc = 0, k;

    for (k in map)
    {
        if (!map.hasOwnProperty(k) || map[k].o !== f.id) continue;

        inc += TERRAIN[MD().tiles[Number(k)].t].inc + (map[k].cp ? 10 : 0) + map[k].fo * 2;
    }

    return inc;
}

function troopsOf(f, map)
{
    var n = 0, k;

    for (k in map) if (map.hasOwnProperty(k) && map[k].o === f.id) n += map[k].tr;

    return n;
}

function provCount(f, map)
{
    var n = 0, k;

    for (k in map) if (map.hasOwnProperty(k) && map[k].o === f.id) n++;

    return n;
}

// birikmiş geliri hazineye ekler (haritayı dışarıdan alabilir)
function accrue(c, f, map)
{
    var t = now();
    var hours = Math.min(CFG.INCOME_CAP_HOURS, (t - f.t) / 3600000);

    if (hours > 0.001)
    {
        f.gp += incomeOf(f, map || mapState(c)) * hours;
        f.t = t;
        facPut(c, f);
    }

    return f;
}

function relKey(a, b) { return Math.min(a, b) + "-" + Math.max(a, b); }

function getRel(c, a, b)
{
    if (a === b) return "self";

    var r = dget(c, "ev.rel", {})[relKey(a, b)];

    return r ? r : "neutral";
}

function setRel(c, a, b, rel)
{
    var all = dget(c, "ev.rel", {});

    if (rel === "neutral") delete all[relKey(a, b)];
    else all[relKey(a, b)] = rel;

    dset(c, "ev.rel", all);
}

function isLeader(f, name) { return !!f && lc(f.ld) === lc(name); }

// ---------------------------------------------------------------------
//  OYUN EYLEMLERİ  (hepsi {ok, msg} döner)
// ---------------------------------------------------------------------
function res(ok, msg) { return { ok: ok, msg: msg }; }

function createFaction(c, name, fname, colorIdx, emblemIdx)
{
    fname = clean(fname, 16);

    if (facOf(c, name)) return res(false, "Zaten bir birli\u011fin var.");
    if (fname.length < 3) return res(false, "Birlik ad\u0131 en az 3 karakter olmal\u0131.");

    var list = facList(c), i;

    if (list.length >= CFG.MAX_FACTIONS) return res(false, "Birlik s\u0131n\u0131r\u0131na ula\u015f\u0131ld\u0131.");

    for (i = 0; i < list.length; i++)
    {
        if (lc(list[i].n) === lc(fname)) return res(false, "Bu isimde bir birlik var.");
        if (list[i].col === COLORS[colorIdx]) return res(false, "Bu renk ba\u015fka bir birlikte.");
    }

    var f = {
        id: nextId(c, "fac"), n: fname, col: COLORS[colorIdx], em: EMBLEMS[emblemIdx],
        ld: String(name), mb: [String(name)], rq: [], gp: CFG.START_GP, t: now(), ts: now(), cl: 0
    };

    facPut(c, f);

    var idx = facIdx(c);

    idx.push(f.id);
    dset(c, "ev.f.idx", idx);
    setFacOf(c, name, f.id);
    hist(c, "kur", fname + " birli\u011fi " + name + " taraf\u0131ndan kuruldu.");

    return res(true, fname + " birli\u011fi kuruldu!");
}

function disbandFaction(c, f, byName)
{
    var map = mapState(c), k;

    for (k in map) if (map.hasOwnProperty(k) && map[k].o === f.id) delete map[k];

    mapPut(c, map);

    for (var i = 0; i < f.mb.length; i++)
    {
        setFacOf(c, f.mb[i], 0);
        tell(c, f.mb[i], f.n + " birli\u011fi da\u011f\u0131t\u0131ld\u0131.");
    }

    var idx = facIdx(c), out = [];

    for (i = 0; i < idx.length; i++) if (idx[i] !== f.id) out.push(idx[i]);

    dset(c, "ev.f.idx", out);
    ddel(c, "ev.f." + f.id);

    // ilişkiler, teklifler ve savaşlar temizlenir
    var rel = dget(c, "ev.rel", {}), key;

    for (key in rel) if (rel.hasOwnProperty(key) && (key.split("-")[0] === String(f.id) || key.split("-")[1] === String(f.id))) delete rel[key];

    dset(c, "ev.rel", rel);

    var pr = dget(c, "ev.prop", []), np = [];

    for (i = 0; i < pr.length; i++) if (pr[i].from !== f.id && pr[i].to !== f.id) np.push(pr[i]);

    dset(c, "ev.prop", np);
    hist(c, "da\u011f\u0131l", f.n + " birli\u011fi da\u011f\u0131t\u0131ld\u0131" + (byName ? " (" + byName + ")" : "") + ".");
}

function canClaim(c, f, idx, map)
{
    if (!isLand(idx)) return res(false, "Denize bölge kurulamaz.");
    if (map[idx]) return res(false, "Bu b\u00f6lge sahipli.");

    var n = provCount(f, map);

    if (n === 0) return res(true, "Ba\u015fkent olarak kurulur (\u00fccretsiz).");

    var adj = neighbors(idx), near = false, i;

    for (i = 0; i < adj.length; i++) if (map[adj[i]] && map[adj[i]].o === f.id) near = true;

    if (!near) return res(false, "Sadece kendi s\u0131n\u0131r\u0131na biti\u015fik b\u00f6lge toplanabilir.");

    var wait = f.cl + CFG.CLAIM_COOLDOWN_MIN * 60000 - now();

    if (wait > 0) return res(false, Math.ceil(wait / 60000) + " dk bekle.");
    if (f.gp < CFG.CLAIM_COST) return res(false, "Hazine yetersiz (" + CFG.CLAIM_COST + " GP).");

    return res(true, CFG.CLAIM_COST + " GP");
}

function claimProvince(c, f, idx)
{
    var map = mapState(c);
    var chk = canClaim(c, f, idx, map);

    if (!chk.ok) return chk;

    var first = provCount(f, map) === 0;

    if (!first)
    {
        f.gp -= CFG.CLAIM_COST;
        f.cl = now(); // başkent kurmak bekleme süresi başlatmaz
    }

    map[idx] = { o: f.id, tr: first ? 20 : 0, fo: 0, cp: first ? 1 : 0 };
    mapPut(c, map);
    facPut(c, f);
    hist(c, "topla", f.n + ", " + MD().tiles[idx].n + (first ? " b\u00f6lgesini ba\u015fkent yapt\u0131." : " b\u00f6lgesini ele ge\u00e7irdi."));

    return res(true, MD().tiles[idx].n + (first ? " ba\u015fkent oldu!" : " bayra\u011f\u0131n\u0131 ta\u015f\u0131yor!"));
}

function recruitTroops(c, f, idx)
{
    var map = mapState(c), e = map[idx];

    if (!e || e.o !== f.id) return res(false, "Bu b\u00f6lge senin de\u011fil.");
    if (e.tr + CFG.RECRUIT_AMOUNT > CFG.MAX_TROOPS) return res(false, "B\u00f6lge asker kapasitesi dolu.");
    if (f.gp < CFG.RECRUIT_COST) return res(false, "Hazine yetersiz (" + CFG.RECRUIT_COST + " GP).");

    f.gp -= CFG.RECRUIT_COST;
    e.tr += CFG.RECRUIT_AMOUNT;
    mapPut(c, map);
    facPut(c, f);

    return res(true, "+" + CFG.RECRUIT_AMOUNT + " asker toplad\u0131n.");
}

function fortify(c, f, idx)
{
    var map = mapState(c), e = map[idx];

    if (!e || e.o !== f.id) return res(false, "Bu b\u00f6lge senin de\u011fil.");
    if (e.fo >= 3) return res(false, "Tahkimat en \u00fcst seviyede.");

    var cost = CFG.FORT_COST[e.fo];

    if (f.gp < cost) return res(false, "Hazine yetersiz (" + cost + " GP).");

    f.gp -= cost;
    e.fo++;
    mapPut(c, map);
    facPut(c, f);

    return res(true, "Tahkimat seviye " + e.fo + " oldu.");
}

// hedefe bitişik, en çok askerli kendi bölgen
function bestSource(map, f, target)
{
    var adj = neighbors(target), best = -1, i;

    for (i = 0; i < adj.length; i++)
    {
        var e = map[adj[i]];

        if (e && e.o === f.id && (best < 0 || e.tr > map[best].tr)) best = adj[i];
    }

    return best;
}

function setWar(c, a, b, byName)
{
    var fa = facGet(c, a), fb = facGet(c, b);

    if (!fa || !fb) return res(false, "Birlik bulunamad\u0131.");
    if (getRel(c, a, b) === "war") return res(false, "Zaten sava\u015ftas\u0131n\u0131z.");

    setRel(c, a, b, "war");
    hist(c, "sava\u015f", fa.n + ", " + fb.n + " birli\u011fine SAVA\u015e \u0130LAN ETT\u0130!");
    tellFaction(c, fb, SS + "c" + fa.n + " size sava\u015f ilan etti!");
    tellFaction(c, fa, SS + "eSava\u015f ilan edildi: " + fb.n, byName);

    return res(true, fb.n + " birli\u011fine sava\u015f ilan ettin.");
}

function startBattle(c, f, target, pct)
{
    var map = mapState(c), D = map[target];

    if (!D || D.o === f.id) return res(false, "Ge\u00e7erli bir hedef de\u011fil.");
    if (getRel(c, f.id, D.o) !== "war") return res(false, "Bu birlikle sava\u015fta de\u011filsin.");

    var src = bestSource(map, f, target);

    if (src < 0) return res(false, "Hedefe biti\u015fik b\u00f6lgen yok.");

    var avail = map[src].tr - 1;
    var send = Math.floor(avail * pct / 100);

    if (send < CFG.ATTACK_MIN) return res(false, "En az " + CFG.ATTACK_MIN + " asker g\u00f6nderilmeli (kaynak: " + MD().tiles[src].n + ", " + map[src].tr + " asker).");

    var wars = dget(c, "ev.war", []);

    for (var i = 0; i < wars.length; i++)
    {
        if (wars[i].st === "bekliyor" && wars[i].to === target) return res(false, "Bu b\u00f6lge zaten sald\u0131r\u0131 alt\u0131nda.");
    }

    map[src].tr -= send;
    mapPut(c, map);

    var df = facGet(c, D.o);
    var b = { id: nextId(c, "war"), from: src, to: target, af: f.id, df: D.o, tr: send, ts: now(), st: "bekliyor", win: "", res: "" };

    wars.push(b);

    if (wars.length > 60) wars = wars.slice(wars.length - 60);

    dset(c, "ev.war", wars);
    hist(c, "sald\u0131r\u0131", f.n + ", " + MD().tiles[target].n + " b\u00f6lgesine " + send + " askerle sald\u0131rd\u0131.");
    tellFaction(c, df, SS + "c" + f.n + " " + MD().tiles[target].n + " b\u00f6lgene " + send + " askerle sald\u0131r\u0131yor! RP sava\u015f\u0131n\u0131 ba\u015flat\u0131n.");

    return res(true, "Sald\u0131r\u0131 ba\u015flad\u0131: " + send + " asker yola \u00e7\u0131kt\u0131.");
}

// forced: "a" | "d" | null (otomatik). Savaşı çözer ve haritayı günceller.
function resolveBattle(c, b, forced, byName)
{
    var map = mapState(c), T = MD().tiles[b.to], D = map[b.to];

    // savunmacı bölgeyi zaten kaybettiyse saldırıyı iptal et, askerler geri döner
    if (!D || D.o !== b.df)
    {
        if (map[b.from] && map[b.from].o === b.af) map[b.from].tr += b.tr;

        mapPut(c, map);
        b.st = "bitti";
        b.win = "";
        b.res = "B\u00f6lgenin sahibi de\u011fi\u015fti\u011fi i\u00e7in iptal.";
        saveBattle(c, b);

        return res(true, b.res);
    }

    var atk = b.tr * (0.85 + Math.random() * 0.3);
    var def = (D.tr * (1 + 0.25 * D.fo) * TERRAIN[T.t].def + 8) * (0.85 + Math.random() * 0.3);
    var aWins = forced ? (forced === "a") : (atk > def);
    var fa = facGet(c, b.af), fd = facGet(c, b.df);
    var text;

    if (aWins)
    {
        var lossA = clamp(def / Math.max(atk, 1) * 0.8, 0.1, 0.8);
        var surv = Math.max(1, Math.round(b.tr * (1 - lossA)));
        var wasCap = D.cp;

        map[b.to] = { o: b.af, tr: surv, fo: Math.max(0, D.fo - 1), cp: 0 };
        text = (fa ? fa.n : "?") + " " + T.n + " b\u00f6lgesini fethetti (" + surv + " asker kald\u0131)" + (wasCap ? " \u2014 BA\u015eKENT D\u00dc\u015eT\u00dc!" : ".");
    }
    else
    {
        var lossD = clamp(atk / Math.max(def, 1) * 0.8, 0.1, 0.8);

        D.tr = Math.max(0, Math.round(D.tr * (1 - lossD)));
        text = (fd ? fd.n : "?") + " " + T.n + " b\u00f6lgesini savundu; sald\u0131ran ordu da\u011f\u0131ld\u0131.";
    }

    mapPut(c, map);
    b.st = "bitti";
    b.win = aWins ? "a" : "d";
    b.res = text;
    b.by = byName || "otomatik";
    saveBattle(c, b);
    hist(c, "sava\u015f", text);
    tellFaction(c, fa, SS + (aWins ? "a" : "c") + text);
    tellFaction(c, fd, SS + (aWins ? "c" : "a") + text);

    return res(true, text);
}

function saveBattle(c, b)
{
    var wars = dget(c, "ev.war", []);

    for (var i = 0; i < wars.length; i++) if (wars[i].id === b.id) wars[i] = b;

    dset(c, "ev.war", wars);
}

// diplomasi teklifleri
function propose(c, kind, from, to)
{
    var fa = facGet(c, from), fb = facGet(c, to);

    if (!fa || !fb) return res(false, "Birlik bulunamad\u0131.");

    var rel = getRel(c, from, to);

    if (kind === "ally" && rel === "ally") return res(false, "Zaten m\u00fcttefiksiniz.");
    if (kind === "ally" && rel === "war") return res(false, "Sava\u015f s\u0131ras\u0131nda ittifak olmaz; \u00f6nce bar\u0131\u015f.");
    if (kind === "peace" && rel !== "war") return res(false, "Sava\u015fta de\u011filsiniz.");

    var pr = dget(c, "ev.prop", []);

    for (var i = 0; i < pr.length; i++)
    {
        if (pr[i].k === kind && ((pr[i].from === from && pr[i].to === to) || (pr[i].from === to && pr[i].to === from)))
        {
            return res(false, "Bekleyen bir teklif zaten var.");
        }
    }

    pr.push({ id: nextId(c, "prop"), k: kind, from: from, to: to, ts: now() });
    dset(c, "ev.prop", pr);
    tell(c, fb.ld, SS + "e" + fa.n + SS + "f birli\u011finden " + (kind === "ally" ? "ittifak" : "bar\u0131\u015f") + " teklifi geldi (Diplomasi sekmesi).");

    return res(true, (kind === "ally" ? "\u0130ttifak" : "Bar\u0131\u015f") + " teklifi g\u00f6nderildi.");
}

function answerProposal(c, id, accept)
{
    var pr = dget(c, "ev.prop", []), p = null, np = [], i;

    for (i = 0; i < pr.length; i++)
    {
        if (pr[i].id === id) p = pr[i];
        else np.push(pr[i]);
    }

    if (!p) return res(false, "Teklif bulunamad\u0131.");

    dset(c, "ev.prop", np);

    var fa = facGet(c, p.from), fb = facGet(c, p.to);

    if (!fa || !fb) return res(false, "Birlik art\u0131k yok.");

    if (!accept)
    {
        tell(c, fa.ld, SS + "c" + fb.n + " teklifinizi reddetti.");

        return res(true, "Teklif reddedildi.");
    }

    if (p.k === "ally")
    {
        setRel(c, p.from, p.to, "ally");
        hist(c, "ittifak", fa.n + " ve " + fb.n + " m\u00fcttefik oldu!");
        tellFaction(c, fa, SS + "a" + fb.n + " ile m\u00fcttefik oldunuz!");
        tellFaction(c, fb, SS + "a" + fa.n + " ile m\u00fcttefik oldunuz!");
    }
    else
    {
        setRel(c, p.from, p.to, "neutral");
        hist(c, "bar\u0131\u015f", fa.n + " ve " + fb.n + " bar\u0131\u015f yapt\u0131.");
        tellFaction(c, fa, SS + "a" + fb.n + " ile bar\u0131\u015f yap\u0131ld\u0131.");
        tellFaction(c, fb, SS + "a" + fa.n + " ile bar\u0131\u015f yap\u0131ld\u0131.");
    }

    return res(true, "Teklif kabul edildi.");
}

function breakAlliance(c, a, b)
{
    var fa = facGet(c, a), fb = facGet(c, b);

    if (getRel(c, a, b) !== "ally") return res(false, "M\u00fcttefik de\u011filsiniz.");

    setRel(c, a, b, "neutral");
    hist(c, "ittifak", fa.n + ", " + fb.n + " ittifak\u0131n\u0131 bozdu.");
    tellFaction(c, fb, SS + "c" + fa.n + " ittifak\u0131 bozdu.");

    return res(true, "\u0130ttifak bozuldu.");
}
// ---------------------------------------------------------------------
//  ARAYÜZ KİTİ
// ---------------------------------------------------------------------
var W = 520, H = 312;           // panel boyutu
var CY = 64;                    // içerik alanı başlangıcı (sekmelerin altı)

var TH = {
    bg: 0x090c15, panel: 0x10152a, card: 0x171d36, card2: 0x1f2748, border: 0x2b3560,
    gold: 0xf5c451, violet: 0x9b8cff, cyan: 0x4dd0e1, green: 0x5ee6a8, red: 0xff6b6b, orange: 0xffa94d,
    text: 0xe8ecf8, dim: 0x8f9bb8, faint: 0x5b6585
};

var BTN = {
    primary: { top: 0xffd966, bot: 0xd9a02b, fg: 0x1a1200 },
    secondary: { top: 0x3d4a80, bot: 0x2a3260, fg: 0xe8ecf8 },
    danger: { top: 0xe55c5c, bot: 0xa83232, fg: 0xffffff },
    success: { top: 0x4fd197, bot: 0x2f9a6a, fg: 0x06150e },
    ghost: { top: 0x1f2748, bot: 0x171d36, fg: 0xaab4d4 },
    disabled: { top: 0x20263e, bot: 0x1a2035, fg: 0x5b6585 }
};

var SCREENS = {};
var ROUTES = {};

var TABS = [
    { id: "map", label: "Harita", key: 2 },
    { id: "faction", label: "Birlik", key: 3 },
    { id: "diplo", label: "Diplomasi", key: 4 },
    { id: "war", label: "Sava\u015flar", key: 5 },
    { id: "hist", label: "Tarih", key: 6 },
    { id: "admin", label: "Y\u00f6netim", key: 7, admin: true }
];

function tw(s) { return Math.round(String(s).length * 5.5); }

// ---------------------------------------------------------------------
//  KALEM: bir graphics bileşenine çizen yardımcı (ekran ve canlı katmanlar için)
// ---------------------------------------------------------------------
function Pen(g) { this.g = g; }

Pen.prototype.rect = function (x, y, w, h, rgb, a)
{
    this.g.rect(x, y, w, h, C(a === undefined ? 0xff : a, rgb));
};

Pen.prototype.grad = function (x, y, w, h, top, bot, a)
{
    var al = a === undefined ? 0xff : a;

    this.g.gradient(x, y, w, h, C(al, top), C(al, bot));
};

// ax: 0 sol, 0.5 orta, 1 sağ
Pen.prototype.text = function (str, x, y, rgb, ax)
{
    this.g.text(String(str), x, y, rgb === undefined ? TH.text : rgb, ax === undefined ? 0 : ax, 0);
};

Pen.prototype.card = function (x, y, w, h, accent)
{
    this.rect(x - 1, y - 1, w + 2, h + 2, TH.border);
    this.grad(x, y, w, h, TH.card2, TH.card);

    if (accent !== undefined) this.rect(x, y, 3, h, accent);
};

Pen.prototype.pill = function (x, y, label, rgb, ax)
{
    var w = tw(label) + 10;
    var px = ax === 1 ? x - w : x;

    this.rect(px, y, w, 11, rgb, 0x44);
    this.rect(px, y, w, 1, rgb, 0xaa);
    this.text(label, px + w / 2, y + 2, rgb, 0.5);

    return w;
};

Pen.prototype.bar = function (x, y, w, h, frac, rgb)
{
    this.rect(x, y, w, h, 0x0b0f1d);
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

// ---------------------------------------------------------------------
//  KABUK
// ---------------------------------------------------------------------
function Shell(c, p, nav)
{
    this.c = c;
    this.p = p;
    this.nav = nav;
    this.ui = mappet.createUI(c, "handler").background();
    this.ui.paused(false);
    this.bg = new Pen(this.ui.graphics().id("bg").rxy(0.5, 0.5).wh(W, H).anchor(0.5));
    this.g = this.ui.graphics().id("ct").rxy(0.5, 0.5).wh(W, H).anchor(0.5);
    this.root = this.ui.getCurrent();
    this.fields = [];
}

Shell.prototype = Object.create(Pen.prototype);
Shell.prototype.constructor = Shell;

// yeni bir canlı katman (id ile sonradan ctx.get(id) ile güncellenebilir)
Shell.prototype.layer = function (id)
{
    return this.ui.graphics().id(id).rxy(0.5, 0.5).wh(W, H).anchor(0.5);
};

Shell.prototype.key = function (code, id, label)
{
    this.root.keybind(code, id, label);
};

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

Shell.prototype.field = function (id, label, maxLen, x, y, w)
{
    this.text(label, x, y, TH.dim);
    this.input(id, maxLen, x, y + 10, w, 18);
};

Shell.prototype.pager = function (page, total, x, y, w)
{
    if (total <= 1) return;

    var mid = x + w / 2;

    this.button(page > 0 ? "pg:" + (page - 1) : "", "\u25c0", mid - 50, y, 30, 16, "secondary", "\u00d6nceki sayfa", page <= 0);
    this.text((page + 1) + " / " + total, mid, y + 4, TH.dim, 0.5);
    this.button(page < total - 1 ? "pg:" + (page + 1) : "", "\u25b6", mid + 20, y, 30, 16, "secondary", "Sonraki sayfa", page >= total - 1);
};

Shell.prototype.empty = function (msg, y, cx)
{
    var x = cx === undefined ? W / 2 : cx;

    this.text("\u2726", x, y || 130, TH.faint, 0.5);
    this.text(msg, x, (y || 130) + 14, TH.faint, 0.5);
};

// ---------------------------------------------------------------------
//  ÇERÇEVE: başlık, sekmeler, alt çubuk
// ---------------------------------------------------------------------
function myFaction(c, p) { return facOf(c, String(p.getName())); }

function drawChrome(S, c, p, nav)
{
    var g = S.bg;
    var name = String(p.getName());
    var f = facOf(c, name);

    g.rect(0, 0, W, H, TH.bg, 0xfa);
    g.rect(0, 58, W, H - 58, TH.panel);
    g.grad(0, 0, W, 36, 0x1d2550, 0x0f1430);
    g.grad(0, 36, W / 2, 2, TH.gold, TH.violet);
    g.grad(W / 2, 36, W / 2, 2, TH.violet, TH.cyan);

    g.text("\u2726 EVREN HAR\u0130TASI", 12, 8, TH.gold, 0);
    g.text("STRATEJ\u0130 MASASI", 12, 21, TH.dim, 0);

    g.text(name, W - 12, 8, TH.text, 1);

    if (f)
    {
        var fc = f.col;
        var ft = f.em + " " + f.n;

        g.rect(W - 12 - tw(ft) - 10, 20, tw(ft) + 10, 12, fc, 0x44);
        g.rect(W - 12 - tw(ft) - 10, 20, tw(ft) + 10, 1, fc, 0xaa);
        g.text(ft, W - 12 - tw(ft) / 2 - 5, 22, fc, 0.5);
    }
    else
    {
        g.text("Birliksiz", W - 12, 21, TH.dim, 1);
    }

    // sekmeler
    var x = 10, i;

    for (i = 0; i < TABS.length; i++)
    {
        var t = TABS[i];

        if (t.admin && !isAdmin(name)) continue;

        var on = (nav.scr === t.id);
        var w = tw(t.label) + 30;

        g.rect(x, 40, w, 18, on ? TH.card2 : 0x0d1124);
        g.rect(x, 40, w, 1, on ? TH.gold : TH.border);

        if (on) g.rect(x, 57, w, 1, TH.gold);

        g.text(String(t.key - 1), x + 7, 45, on ? TH.gold : TH.faint, 0);
        g.text(t.label, x + 18, 45, on ? TH.gold : TH.dim, 0);

        S.click("tab:" + t.id, x, 40, w, 18, "K\u0131sayol: " + (t.key - 1));
        S.key(t.key, "tab:" + t.id, t.label);

        x += w + 3;
    }

    // alt çubuk
    g.rect(0, H - 20, W, 20, 0x0c1022);
    g.rect(0, H - 20, W, 1, TH.border);
    g.text("\u2726 " + CFG.SERVER_NAME + "  \u2022  v" + VERSION, W - 12, H - 14, TH.faint, 1);

    var tt = nav.toast;

    if (tt && now() - tt.ts < 8000) g.text(tt.t, 10, H - 14, tt.c === undefined ? TH.green : tt.c, 0);
    else g.text("ESC ile kapat", 10, H - 14, TH.faint, 0);
}

function toast(nav, text, color)
{
    nav.toast = { t: text, c: color === undefined ? TH.green : color, ts: now() };
}

// ---------------------------------------------------------------------
//  GEZİNME DURUMU
// ---------------------------------------------------------------------
function getNav(p)
{
    var nav = jparse(mappet.get("ev.nav." + nk(p.getName())), null);

    if (!nav || typeof nav !== "object") nav = { scr: "map", sel: -1, fr: 75, page: 0, d: {}, a: {}, fields: [] };

    if (!nav.d) nav.d = {};
    if (!nav.a) nav.a = {};
    if (!nav.fields) nav.fields = [];

    return nav;
}

function saveNav(p, nav)
{
    mappet.set("ev.nav." + nk(p.getName()), JSON.stringify(nav));
}

function go(nav, scr)
{
    nav.scr = scr;
    nav.page = 0;
    nav.d = {};
}

function show(c, p, nav)
{
    var S = new Shell(c, p, nav);

    drawChrome(S, c, p, nav);

    var fn = SCREENS[nav.scr];

    if (!fn)
    {
        nav.scr = "map";
        fn = SCREENS.map;
    }

    fn(S, c, p, nav);

    nav.fields = S.fields;
    saveNav(p, nav);

    p.openUI(S.ui);
}
// ---------------------------------------------------------------------
//  HARİTA EKRANI
//  Arazi katmanı bir kez gönderilir. Seçim, sahiplik, sağ panel ve hazine
//  çubuğu ayrı katmanlardır ve tıklayınca EKRAN YENİLENMEDEN güncellenir.
// ---------------------------------------------------------------------
var TS = 24;                       // karo boyutu
var MX = 12, MY = 66;              // harita başlangıcı
var PX = 312, PW2 = 198;           // sağ panel
var ACT_Y = 154;                   // eylem düğmeleri başlangıcı

function tx(i) { return MX + (i % CFG.MAP_W) * TS; }

function ty(i) { return MY + Math.floor(i / CFG.MAP_W) * TS; }

function facMap(c)
{
    var m = {}, list = facList(c);

    for (var i = 0; i < list.length; i++) m[list[i].id] = list[i];

    return m;
}

// ---- piksel sprite'lar: satırlar + renk paleti
var SPR = {
    dag: { rows: ["....W....", "...WLD...", "..LLLDD..", ".LLLLDDD.", "LLLLLDDDD"], pal: { W: 0xffffff, L: 0x7d8497, D: 0x474d5f }, s: 2 },
    orman: { rows: ["..G...G..", ".GGG.GGG.", "GGGGGGGGG", "..T...T.."], pal: { G: 0x1e5a24, T: 0x5a3b1e }, s: 2 },
    ova: { rows: ["....g....", "g...g..g.", ".g.....g.", "...g.g..."], pal: { g: 0x3d7a2c }, s: 2 },
    col: { rows: ["...s.....", "s....s...", "..s....s.", ".....s..."], pal: { s: 0xa07c34 }, s: 2 },
    kar: { rows: ["..w...w..", "w.....w.w", "..w.w....", ".w.....w."], pal: { w: 0xffffff }, s: 2 },
    deniz: { rows: ["w..w.....", "..ww..w..", ".....ww.w"], pal: { w: 0x6fb0e6 }, s: 2 }
};

function sprite(pen, key, x, y, a)
{
    var sp = SPR[key];
    var s = sp.s;
    var ox = x + Math.floor((TS - sp.rows[0].length * s) / 2);
    var oy = y + Math.floor((TS - sp.rows.length * s) / 2) + 1;

    for (var r = 0; r < sp.rows.length; r++)
    {
        var row = sp.rows[r];
        var c0 = 0;

        while (c0 < row.length)
        {
            var ch = row.charAt(c0);

            if (ch === ".") { c0++; continue; }

            var run = 1;

            while (c0 + run < row.length && row.charAt(c0 + run) === ch) run++;

            pen.rect(ox + c0 * s, oy + r * s, run * s, s, sp.pal[ch], a);
            c0 += run;
        }
    }
}

function shadowText(pen, str, x, y, rgb, ax)
{
    pen.text(str, x + 1, y + 1, 0x000000, ax);
    pen.text(str, x, y, rgb, ax);
}

// ---- katman 1: arazi (statik)
function drawTerrain(pen)
{
    var tiles = MD().tiles, i;
    var mw = CFG.MAP_W * TS, mh = CFG.MAP_H * TS;

    pen.rect(MX - 3, MY - 3, mw + 6, mh + 6, TH.gold, 0x88);
    pen.rect(MX - 2, MY - 2, mw + 4, mh + 4, 0x0a0d18);

    for (i = 0; i < tiles.length; i++)
    {
        var t = tiles[i], tr = TERRAIN[t.t];
        var x = tx(i), y = ty(i);

        pen.grad(x, y, TS, TS, tr.top, tr.bot);
        sprite(pen, t.t, x, y, t.t === "deniz" ? 0x90 : 0xc0);

        // karo kenar çizgisi
        pen.rect(x, y, TS, 1, 0x000000, 0x40);
        pen.rect(x, y, 1, TS, 0x000000, 0x40);
    }
}

// ---- katman 2: sahiplik, sınırlar, başkent, asker, tahkimat
function drawOwn(pen, map, facs)
{
    var W = CFG.MAP_W, H = CFG.MAP_H, i;

    for (i = 0; i < W * H; i++)
    {
        var e = map[i];

        if (!e || !facs[e.o]) continue;

        var f = facs[e.o];
        var x = tx(i), y = ty(i);
        var cx = i % W, cy = Math.floor(i / W);

        pen.rect(x, y, TS, TS, f.col, 0x58);

        // farklı sahipli komşu kenarlarına renkli sınır
        var up = cy > 0 ? map[i - W] : null, dn = cy < H - 1 ? map[i + W] : null;
        var lf = cx > 0 ? map[i - 1] : null, rt = cx < W - 1 ? map[i + 1] : null;

        if (!up || up.o !== e.o) pen.rect(x, y, TS, 2, f.col);
        if (!dn || dn.o !== e.o) pen.rect(x, y + TS - 2, TS, 2, f.col);
        if (!lf || lf.o !== e.o) pen.rect(x, y, 2, TS, f.col);
        if (!rt || rt.o !== e.o) pen.rect(x + TS - 2, y, 2, TS, f.col);

        if (e.cp) shadowText(pen, "\u2605", x + 3, y + 3, TH.gold, 0);

        if (e.tr > 0) shadowText(pen, String(e.tr), x + TS - 3, y + TS - 10, 0xffffff, 1);

        for (var k = 0; k < e.fo; k++) pen.rect(x + 3 + k * 5, y + TS - 6, 4, 3, 0xffffff, 0xf0);
    }
}

// ---- katman 3: seçim çerçevesi
function drawSel(pen, nav)
{
    if (nav.sel < 0) return;

    var x = tx(nav.sel), y = ty(nav.sel);

    pen.rect(x, y, TS, TS, 0xffffff, 0x22);
    pen.rect(x - 1, y - 1, TS + 2, 2, TH.gold);
    pen.rect(x - 1, y + TS - 1, TS + 2, 2, TH.gold);
    pen.rect(x - 1, y - 1, 2, TS + 2, TH.gold);
    pen.rect(x + TS - 1, y - 1, 2, TS + 2, TH.gold);
}

// ---- katman 4: sağ panel
function relPill(pen, xRight, y, rel)
{
    if (rel === "self") return pen.pill(xRight, y, "SEN\u0130N", TH.green, 1);
    if (rel === "ally") return pen.pill(xRight, y, "M\u00dcTTEF\u0130K", TH.cyan, 1);
    if (rel === "war") return pen.pill(xRight, y, "SAVA\u015eTA", TH.red, 1);

    return pen.pill(xRight, y, "TARAFSIZ", TH.dim, 1);
}

function drawPanel(pen, c, p, nav, facs, map)
{
    var name = String(p.getName());
    var f = facOf(c, name);

    if (nav.sel < 0)
    {
        pen.card(PX, MY, PW2, 84, TH.violet);
        pen.text("B\u00f6lge se\u00e7", PX + 12, MY + 10, TH.text);
        pen.text("Haritadan bir karoya t\u0131kla", PX + 12, MY + 26, TH.dim);
        pen.text("ya da ok tu\u015flar\u0131n\u0131 kullan.", PX + 12, MY + 37, TH.dim);
        pen.text("\u2605 ba\u015fkent  \u2022  say\u0131: asker", PX + 12, MY + 54, TH.faint);
        pen.text("beyaz \u00e7ubuk: tahkimat", PX + 12, MY + 65, TH.faint);

        return;
    }

    var T = MD().tiles[nav.sel], tr = TERRAIN[T.t], E = map[nav.sel];
    var owner = E ? facs[E.o] : null;

    pen.card(PX, MY, PW2, 84, owner ? owner.col : tr.top);
    pen.text(SS + "l" + trunc(T.n, 24), PX + 12, MY + 7, TH.text);

    var pw = pen.pill(PX + 12, MY + 20, tr.name, tr.top);

    pen.text("(" + (T.x + 1) + ", " + (T.y + 1) + ")", PX + 18 + pw, MY + 22, TH.faint);

    if (!tr.land)
    {
        pen.text("Denize b\u00f6lge kurulamaz.", PX + 12, MY + 40, TH.dim);

        return;
    }

    if (!owner)
    {
        pen.text("Sahipsiz topraklar", PX + 12, MY + 38, TH.dim);
        pen.text("Gelir: +" + tr.inc + " GP/sa", PX + 12, MY + 52, TH.green);
        pen.text("Savunma \u00e7arpan\u0131: x" + tr.def, PX + 12, MY + 63, TH.dim);

        return;
    }

    var rel = f ? getRel(c, f.id, owner.id) : "neutral";

    pen.text(owner.em + " " + trunc(owner.n, 14), PX + 12, MY + 36, owner.col);
    relPill(pen, PX + PW2 - 8, MY + 35, rel);

    pen.text("Asker", PX + 12, MY + 51, TH.dim);
    pen.bar(PX + 52, MY + 50, 90, 9, E.tr / CFG.MAX_TROOPS, TH.orange);
    pen.text(String(E.tr), PX + 148, MY + 51, TH.text);

    pen.text("Tahkimat", PX + 12, MY + 65, TH.dim);

    for (var k = 0; k < 3; k++) pen.rect(PX + 60 + k * 14, MY + 65, 11, 7, k < E.fo ? TH.gold : 0x0b0f1d);

    var inc = tr.inc + (E.cp ? 10 : 0) + E.fo * 2;

    pen.text("+" + inc + "/sa", PX + PW2 - 8, MY + 65, TH.green, 1);

    if (E.cp) pen.text("\u2605 BA\u015eKENT", PX + PW2 - 8, MY + 8, TH.gold, 1);
}

// eylem listesi (panel düğmeleri ve tıklamalar için aynı hesap)
function provActions(c, p, nav)
{
    var out = [], i = nav.sel;

    if (i < 0) return out;

    var name = String(p.getName());
    var f = facOf(c, name), map = mapState(c), T = MD().tiles[i], E = map[i];

    if (!TERRAIN[T.t].land) return out;

    if (f) accrue(c, f, map);

    var leader = isLeader(f, name);

    if (!E)
    {
        if (!f) out.push({ k: "x", label: "\u00d6nce bir birli\u011fe kat\u0131l", style: "ghost", ok: false, tip: "Birlik sekmesinden birlik kur / kat\u0131l" });
        else
        {
            var chk = canClaim(c, f, i, map);
            var first = provCount(f, map) === 0;

            out.push({
                k: "claim", label: first ? "Ba\u015fkent Kur (\u00fccretsiz)" : "B\u00f6lgeyi Topla (" + CFG.CLAIM_COST + " GP)",
                style: "primary", ok: leader && chk.ok, tip: leader ? chk.msg : "Sadece birlik lideri yapabilir"
            });
        }
    }
    else if (f && E.o === f.id)
    {
        out.push({
            k: "recruit", label: "Asker Topla (+" + CFG.RECRUIT_AMOUNT + " \u2022 " + CFG.RECRUIT_COST + " GP)", style: "success",
            ok: leader && f.gp >= CFG.RECRUIT_COST && E.tr + CFG.RECRUIT_AMOUNT <= CFG.MAX_TROOPS, tip: leader ? "Bu b\u00f6lgeye asker ekle" : "Sadece birlik lideri"
        });

        var fc = E.fo >= 3 ? 0 : CFG.FORT_COST[E.fo];

        out.push({
            k: "fort", label: E.fo >= 3 ? "Tahkimat Maksimum" : "Tahkim Et (" + fc + " GP)", style: "secondary",
            ok: leader && E.fo < 3 && f.gp >= fc, tip: leader ? "Savunmay\u0131 g\u00fc\u00e7lendir" : "Sadece birlik lideri"
        });
    }
    else if (E && f)
    {
        var rel = getRel(c, f.id, E.o);

        if (rel === "war")
        {
            var src = bestSource(map, f, i);
            var send = src >= 0 ? Math.floor((map[src].tr - 1) * nav.fr / 100) : 0;
            var okA = leader && src >= 0 && send >= CFG.ATTACK_MIN;

            out.push({
                k: "attack", label: "Sald\u0131r (" + send + " asker)", style: "danger", ok: okA,
                tip: !leader ? "Sadece birlik lideri" : (src < 0 ? "Hedefe biti\u015fik b\u00f6lgen yok" : (send < CFG.ATTACK_MIN ? "En az " + CFG.ATTACK_MIN + " asker gerekir" : "Kaynak: " + MD().tiles[src].n))
            });
        }
        else if (rel === "ally") out.push({ k: "x", label: "M\u00fcttefik b\u00f6lge", style: "ghost", ok: false, tip: "M\u00fcttefike sald\u0131r\u0131lamaz" });
        else out.push({ k: "war", label: "Sava\u015f \u0130lan Et", style: "danger", ok: leader, tip: leader ? "Bu birlikle sava\u015fa gir" : "Sadece birlik lideri" });
    }
    else if (E && !f)
    {
        out.push({ k: "x", label: "Birli\u011fin yok", style: "ghost", ok: false, tip: "" });
    }

    if (isAdmin(name) && E)
    {
        out.push({ k: "adm_troops", label: "[Y\u00f6netim] +50 Asker", style: "ghost", ok: true, tip: "" });
        out.push({ k: "adm_free", label: "[Y\u00f6netim] Sahipsiz Yap", style: "ghost", ok: true, tip: "" });
    }

    return out.slice(0, 4);
}

function drawActions(pen, acts)
{
    for (var k = 0; k < acts.length; k++)
    {
        pen.face(acts[k].label, PX, ACT_Y + k * 20, PW2, 18, acts[k].style, !acts[k].ok);
    }
}

// saldırı oranı seçici (sadece sald\u0131r\u0131 eylemi varken)
function drawChips(pen, c, p, nav, acts)
{
    var has = false, k;

    for (k = 0; k < acts.length; k++) if (acts[k].k === "attack") has = true;

    if (!has) return;

    var y = ACT_Y + 4 * 20 - 2, opts = [50, 75, 100], cw = Math.floor((PW2 - 8) / 3);

    pen.text("G\u00f6nderilecek asker oran\u0131", PX, y - 11, TH.dim);

    for (k = 0; k < 3; k++)
    {
        var on = nav.fr === opts[k], cx = PX + k * (cw + 4);

        pen.rect(cx - 1, y - 1, cw + 2, 18, on ? TH.gold : TH.border);
        pen.grad(cx, y, cw, 16, on ? 0x8a6a20 : TH.card2, on ? 0x5a4410 : TH.card);
        pen.text("%" + opts[k], cx + cw / 2, y + 4, on ? 0xffffff : TH.dim, 0.5);
    }
}

// ---- katman 5: alt şerit (hazine)
function drawStrip(pen, c, p, nav)
{
    var name = String(p.getName());
    var f = facOf(c, name);
    var y = MY + CFG.MAP_H * TS + 8;

    pen.rect(MX - 3, y - 3, CFG.MAP_W * TS + 6, 28, TH.card, 0xff);
    pen.rect(MX - 3, y - 3, CFG.MAP_W * TS + 6, 1, TH.border);

    if (!f)
    {
        pen.text("Birli\u011fin yok \u2014 Birlik sekmesinden kur ya da kat\u0131l.", MX + 6, y + 5, TH.dim);

        return;
    }

    accrue(c, f);

    var map = mapState(c);

    pen.text(f.em + " " + trunc(f.n, 14), MX + 6, y + 1, f.col);
    pen.text("Hazine: " + SS + "e" + Math.floor(f.gp) + " GP" + SS + "a  (+" + incomeOf(f, map) + "/sa)", MX + 6, y + 12, TH.text);
    pen.text("B\u00f6lge: " + provCount(f, map) + "   Asker: " + troopsOf(f, map), MX + 190, y + 1, TH.dim);

    if (nav.toast && now() - nav.toast.ts < 8000) pen.text(trunc(nav.toast.t, 40), MX + 190, y + 12, nav.toast.c === undefined ? TH.green : nav.toast.c);
}

// ---------------------------------------------------------------------
//  EKRAN
// ---------------------------------------------------------------------
SCREENS.map = function (S, c, p, nav)
{
    var map = mapState(c), facs = facMap(c), i;
    var acts = provActions(c, p, nav);

    drawTerrain(new Pen(S.layer("terrain")));
    drawOwn(new Pen(S.layer("own")), map, facs);
    drawSel(new Pen(S.layer("sel")), nav);

    var pan = new Pen(S.layer("pan"));

    drawPanel(pan, c, p, nav, facs, map);
    drawActions(pan, acts);
    drawChips(pan, c, p, nav, acts);

    drawStrip(new Pen(S.layer("strip")), c, p, nav);

    // tıklama bölgeleri (sabit): 96 karo, 4 eylem, 3 oran
    var tiles = MD().tiles;

    for (i = 0; i < tiles.length; i++)
    {
        var e = map[i], tip = tiles[i].n + " \u2022 " + TERRAIN[tiles[i].t].name;

        if (e && facs[e.o]) tip += " \u2022 " + facs[e.o].n;

        S.click("tile:" + i, tx(i), ty(i), TS, TS, tip);
    }

    for (i = 0; i < 4; i++) S.click("a:" + i, PX, ACT_Y + i * 20, PW2, 18);

    var cw = Math.floor((PW2 - 8) / 3);

    for (i = 0; i < 3; i++) S.click("f:" + [50, 75, 100][i], PX + i * (cw + 4), ACT_Y + 4 * 20 - 2, cw, 16);

    S.key(203, "k:left", "Sol");
    S.key(205, "k:right", "Sa\u011f");
    S.key(200, "k:up", "Yukar\u0131");
    S.key(208, "k:down", "A\u015fa\u011f\u0131");
    S.key(30, "k:left", "Sol");
    S.key(32, "k:right", "Sa\u011f");
    S.key(17, "k:up", "Yukar\u0131");
    S.key(31, "k:down", "A\u015fa\u011f\u0131");
};

// ---- canlı güncelleme: seçili katmanları ctx üzerinden yeniden çiz
function layerPen(ctx, id)
{
    var g = ctx.get(id);

    if (!g) return null;

    g.removeAll();

    return new Pen(g);
}

function redrawMap(c, p, ctx, nav, which)
{
    var map = mapState(c), facs = facMap(c), pen;
    var acts = provActions(c, p, nav);
    var w = which || { own: 1, sel: 1, pan: 1, strip: 1 };

    if (w.own && (pen = layerPen(ctx, "own"))) drawOwn(pen, map, facs);
    if (w.sel && (pen = layerPen(ctx, "sel"))) drawSel(pen, nav);

    if (w.pan && (pen = layerPen(ctx, "pan")))
    {
        drawPanel(pen, c, p, nav, facs, map);
        drawActions(pen, acts);
        drawChips(pen, c, p, nav, acts);
    }

    if (w.strip && (pen = layerPen(ctx, "strip"))) drawStrip(pen, c, p, nav);
}

function doAction(c, p, nav, act)
{
    var name = String(p.getName());
    var f = facOf(c, name), r = res(false, "Bilinmeyen eylem."), map;

    if (f) accrue(c, f);

    switch (act.k)
    {
        case "claim": r = claimProvince(c, f, nav.sel); break;
        case "recruit": r = recruitTroops(c, f, nav.sel); break;
        case "fort": r = fortify(c, f, nav.sel); break;
        case "attack": r = startBattle(c, f, nav.sel, nav.fr); break;

        case "war":
            map = mapState(c);
            r = map[nav.sel] ? setWar(c, f.id, map[nav.sel].o, name) : res(false, "Hedef yok.");
            break;

        case "adm_troops":
            map = mapState(c);

            if (map[nav.sel]) { map[nav.sel].tr = Math.min(CFG.MAX_TROOPS, map[nav.sel].tr + 50); mapPut(c, map); r = res(true, "+50 asker (y\u00f6netim)."); }

            break;

        case "adm_free":
            map = mapState(c);

            if (map[nav.sel]) { delete map[nav.sel]; mapPut(c, map); hist(c, "y\u00f6netim", MD().tiles[nav.sel].n + " sahipsiz b\u0131rak\u0131ld\u0131 (" + name + ")."); r = res(true, "B\u00f6lge sahipsiz yap\u0131ld\u0131."); }

            break;
    }

    return r;
}

// harita üstü etkileşimler: ekran yenilenmez, katmanlar güncellenir
function mapInteract(c, p, ctx, nav, id)
{
    var parts = id.split(":");
    var W = CFG.MAP_W, H = CFG.MAP_H;

    if (parts[0] === "tile")
    {
        nav.sel = Number(parts[1]);
        redrawMap(c, p, ctx, nav, { sel: 1, pan: 1 });
    }
    else if (parts[0] === "k")
    {
        var cur = nav.sel < 0 ? Math.floor(H / 2) * W + Math.floor(W / 2) : nav.sel;
        var x = cur % W, y = Math.floor(cur / W);

        if (parts[1] === "left") x = Math.max(0, x - 1);
        else if (parts[1] === "right") x = Math.min(W - 1, x + 1);
        else if (parts[1] === "up") y = Math.max(0, y - 1);
        else y = Math.min(H - 1, y + 1);

        nav.sel = y * W + x;
        redrawMap(c, p, ctx, nav, { sel: 1, pan: 1 });
    }
    else if (parts[0] === "f")
    {
        nav.fr = Number(parts[1]);
        redrawMap(c, p, ctx, nav, { pan: 1 });
    }
    else if (parts[0] === "a")
    {
        var acts = provActions(c, p, nav);
        var act = acts[Number(parts[1])];

        if (!act || act.k === "x") return;

        if (!act.ok)
        {
            toast(nav, act.tip || "\u015eu an yap\u0131lamaz.", TH.orange);
            redrawMap(c, p, ctx, nav, { strip: 1 });

            return;
        }

        var r = doAction(c, p, nav, act);

        toast(nav, r.msg, r.ok ? TH.green : TH.red);
        sfx(p, r.ok ? "minecraft:block.note.pling" : "minecraft:block.note.bass", 0.7, r.ok ? 1.4 : 0.8);
        redrawMap(c, p, ctx, nav);
    }
}
// ---------------------------------------------------------------------
//  SEKMELER: Birlik, Diplomasi, Savaşlar, Tarih, Yönetim
// ---------------------------------------------------------------------
var LX = 10, LW = 244;          // sol sütun
var RX = 264, RW = 246;         // sağ sütun

function powerOf(f, map) { return provCount(f, map) * 100 + troopsOf(f, map) + Math.floor(f.gp / 10); }

// ---------------------------------------------------------------------
//  BİRLİK
// ---------------------------------------------------------------------
SCREENS.faction = function (S, c, p, nav)
{
    var name = String(p.getName());
    var f = facOf(c, name);

    if (f) memberView(S, c, p, nav, f);
    else noFactionView(S, c, p, nav);
};

function noFactionView(S, c, p, nav)
{
    var facs = facList(c), map = mapState(c), i, k;
    var taken = {};

    for (i = 0; i < facs.length; i++) taken[facs[i].col] = true;

    var colI = nav.d.col === undefined ? -1 : Number(nav.d.col);
    var emI = nav.d.em === undefined ? 0 : Number(nav.d.em);

    // --- sol: birlik kur
    S.card(LX, CY + 2, LW, 222, TH.gold);
    S.text(SS + "lB\u0130RL\u0130K KUR", LX + 12, CY + 9, TH.gold);
    S.field("in.name", "Birlik ad\u0131 (3-16 karakter)", 16, LX + 12, CY + 24, LW - 24);

    S.text("Renk", LX + 12, CY + 58, TH.dim);

    for (i = 0; i < COLORS.length; i++)
    {
        var cx = LX + 12 + (i % 6) * 38, cy = CY + 70 + Math.floor(i / 6) * 20;
        var used = !!taken[COLORS[i]];

        S.rect(cx - 1, cy - 1, 36, 18, colI === i ? 0xffffff : TH.border);
        S.rect(cx, cy, 34, 16, COLORS[i], used ? 0x30 : 0xff);

        if (used) S.text("\u2716", cx + 17, cy + 4, TH.faint, 0.5);
        else S.click("sel:col:" + i, cx, cy, 34, 16, "Bu rengi se\u00e7");
    }

    S.text("Amblem", LX + 12, CY + 116, TH.dim);

    for (i = 0; i < EMBLEMS.length; i++)
    {
        var ex = LX + 12 + (i % 6) * 38, ey = CY + 128 + Math.floor(i / 6) * 20;
        var on = emI === i;

        S.rect(ex - 1, ey - 1, 36, 18, on ? TH.gold : TH.border);
        S.grad(ex, ey, 34, 16, on ? 0x4a3a12 : TH.card2, on ? 0x2a2108 : TH.card);
        S.text(EMBLEMS[i], ex + 17, ey + 4, on ? TH.gold : TH.dim, 0.5);
        S.click("sel:em:" + i, ex, ey, 34, 16, "Bu amblemi se\u00e7");
    }

    var pn = clean(nav.d["in.name"], 16);
    var pc = colI >= 0 ? COLORS[colI] : TH.faint;

    S.text("\u00d6nizleme:", LX + 12, CY + 174, TH.dim);
    S.text(EMBLEMS[emI] + " " + (pn.length ? pn : "Birlik Ad\u0131"), LX + 62, CY + 174, pc);

    S.button("fc:create", "\u2726 Birli\u011fi Kur", LX + 12, CY + 192, LW - 24, 22, "primary", "Ba\u015flang\u0131\u00e7 hazinesi: " + CFG.START_GP + " GP");

    // --- sağ: mevcut birlikler
    facs.sort(function (a, b) { return powerOf(b, map) - powerOf(a, map); });

    S.text(SS + "lBirlikler (" + facs.length + ")", RX, CY + 2, TH.text);

    var per = 4;
    var pages = Math.max(1, Math.ceil(facs.length / per));

    nav.page = clamp(nav.page, 0, pages - 1);

    if (facs.length === 0)
    {
        S.empty("Hen\u00fcz birlik yok. \u0130lk birli\u011fi sen kur!", 120, RX + RW / 2);
        return;
    }

    var start = nav.page * per;

    for (i = 0; i < per && start + i < facs.length; i++)
    {
        var f = facs[start + i], y = CY + 16 + i * 48;
        var pending = false;

        for (k = 0; k < f.rq.length; k++) if (lc(f.rq[k]) === lc(p.getName())) pending = true;

        S.card(RX, y, RW, 44, f.col);
        S.text(f.em + " " + SS + "l" + trunc(f.n, 16), RX + 10, y + 6, f.col);
        S.text("Lider: " + trunc(f.ld, 14) + "  \u2022  " + f.mb.length + " \u00fcye", RX + 10, y + 19, TH.dim);
        S.text("B\u00f6lge " + provCount(f, map) + "  \u2022  Asker " + troopsOf(f, map) + "  \u2022  G\u00fc\u00e7 " + powerOf(f, map), RX + 10, y + 31, TH.faint);

        S.button(pending ? "" : "fc:join:" + f.id, pending ? "Bekliyor" : "Ba\u015fvur", RX + RW - 64, y + 12, 56, 18,
            pending ? "ghost" : "secondary", "Liderine kat\u0131lma iste\u011fi g\u00f6nder", pending || f.mb.length >= CFG.MAX_MEMBERS);
    }

    S.pager(nav.page, pages, RX, CY + 16 + per * 48 + 2, RW);
}

function memberView(S, c, p, nav, f)
{
    var name = String(p.getName());
    var map = mapState(c);

    accrue(c, f, map);

    var leader = isLeader(f, name), i;
    var provs = provCount(f, map), troops = troopsOf(f, map), inc = incomeOf(f, map);

    // --- sol: birlik kartı
    S.card(LX, CY + 2, LW, 222, f.col);
    S.grad(LX + 1, CY + 3, LW - 2, 44, mix(f.col, 0x000000, 0.55), TH.card, 0xff);
    S.text(f.em, LX + 22, CY + 16, f.col, 0.5);
    S.text(SS + "l" + f.n, LX + 38, CY + 12, 0xffffff);
    S.text(leader ? "Birlik Lideri" : "\u00dcye", LX + 38, CY + 26, f.col);

    var rows = [
        ["Lider", f.ld, TH.text],
        ["\u00dcye say\u0131s\u0131", f.mb.length + " / " + CFG.MAX_MEMBERS, TH.text],
        ["Hazine", Math.floor(f.gp) + " GP", TH.gold],
        ["Gelir", "+" + inc + " GP / sa", TH.green],
        ["B\u00f6lge", String(provs), TH.text],
        ["Toplam asker", String(troops), TH.orange],
        ["Kurulu\u015f", fmtDate(f.ts), TH.dim]
    ];

    for (i = 0; i < rows.length; i++)
    {
        S.text(rows[i][0], LX + 14, CY + 56 + i * 14, TH.dim);
        S.text(rows[i][1], LX + LW - 14, CY + 56 + i * 14, rows[i][2], 1);
    }

    // güç sıralaması
    var all = facList(c);

    all.sort(function (a, b) { return powerOf(b, map) - powerOf(a, map); });

    var rank = 1;

    for (i = 0; i < all.length; i++) if (all[i].id === f.id) rank = i + 1;

    S.text("G\u00fc\u00e7 s\u0131ras\u0131: " + SS + "e#" + rank + SS + "7 / " + all.length, LX + 14, CY + 158, TH.dim);
    S.bar(LX + 14, CY + 170, LW - 28, 8, powerOf(f, map) / Math.max(1, powerOf(all[0], map)), f.col);

    if (nav.d.cf === "disband")
    {
        S.text(SS + "cEmin misin? Birlik ve b\u00f6lgeleri silinir!", LX + 14, CY + 184, TH.red);
        S.button("fc:disbandYes", "Evet, Da\u011f\u0131t", LX + 12, CY + 196, 112, 20, "danger");
        S.button("fc:disbandNo", "Vazge\u00e7", LX + 128, CY + 196, 104, 20, "ghost");
    }
    else if (leader)
    {
        S.button("fc:disband", "Birli\u011fi Da\u011f\u0131t", LX + 12, CY + 196, LW - 24, 20, "danger");
    }
    else
    {
        S.button("fc:leave", "Birlikten Ayr\u0131l", LX + 12, CY + 196, LW - 24, 20, "danger");
    }

    // --- sağ: üyeler
    S.text(SS + "l\u00dcyeler (" + f.mb.length + ")", RX, CY + 2, TH.text);

    var per = 5;
    var pages = Math.max(1, Math.ceil(f.mb.length / per));

    nav.page = clamp(nav.page, 0, pages - 1);

    var start = nav.page * per;

    for (i = 0; i < per && start + i < f.mb.length; i++)
    {
        var m = f.mb[start + i], y = CY + 16 + i * 24;
        var isL = lc(m) === lc(f.ld);
        var online = findOnline(c, m) !== null;

        S.card(RX, y, RW, 22, isL ? TH.gold : undefined);
        S.text((online ? SS + "a\u25cf " : SS + "8\u25cf ") + SS + "f" + trunc(m, 16), RX + 10, y + 7, TH.text);

        if (isL) S.text("\u2605 Lider", RX + RW - 10, y + 7, TH.gold, 1);
        else if (leader) S.button("fc:kick:" + m, "At", RX + RW - 38, y + 3, 32, 16, "danger", m + " adl\u0131 \u00fcyeyi at");
    }

    var shown = Math.min(per, f.mb.length - start);

    S.pager(nav.page, pages, RX, CY + 16 + shown * 24 + 2, RW);

    // başvurular (lider)
    if (leader)
    {
        var ry = CY + 16 + shown * 24 + (pages > 1 ? 26 : 8);

        S.text(SS + "lBa\u015fvurular (" + f.rq.length + ")", RX, ry, f.rq.length ? TH.orange : TH.dim);

        if (f.rq.length === 0) S.text("Bekleyen ba\u015fvuru yok.", RX, ry + 13, TH.faint);

        for (i = 0; i < Math.min(2, f.rq.length); i++)
        {
            var qy = ry + 12 + i * 22;

            S.card(RX, qy, RW, 20, TH.orange);
            S.text(trunc(f.rq[i], 16), RX + 10, qy + 6, TH.text);
            S.button("fc:accept:" + f.rq[i], "Kabul", RX + RW - 100, qy + 2, 46, 16, "success");
            S.button("fc:deny:" + f.rq[i], "Red", RX + RW - 50, qy + 2, 44, 16, "danger");
        }
    }
}

ROUTES.fc = function (c, p, parts, ctx, nav)
{
    var name = String(p.getName());
    var f = facOf(c, name), act = parts[1], r;

    if (act === "create")
    {
        if (nav.d.col === undefined) { toast(nav, "Bir renk se\u00e7.", TH.red); return true; }

        r = createFaction(c, name, nav.d["in.name"], Number(nav.d.col), nav.d.em === undefined ? 0 : Number(nav.d.em));
        toast(nav, r.msg, r.ok ? TH.green : TH.red);

        if (r.ok) { nav.d = {}; sfx(p, "minecraft:entity.player.levelup", 0.8, 1.2); }

        return true;
    }

    if (act === "join" && !f)
    {
        var tf = facGet(c, Number(parts[2]));

        if (!tf) return true;

        if (tf.mb.length >= CFG.MAX_MEMBERS) { toast(nav, "Birlik dolu.", TH.red); return true; }

        if (tf.rq.indexOf(name) < 0) tf.rq.push(name);

        facPut(c, tf);
        tell(c, tf.ld, SS + "e" + name + SS + "f birli\u011fine kat\u0131lmak istiyor (Birlik sekmesi).");
        toast(nav, "Ba\u015fvuru g\u00f6nderildi.");

        return true;
    }

    if (!f) return true;

    var leader = isLeader(f, name), i;

    if (act === "leave" && !leader)
    {
        f.mb = f.mb.filter(function (m) { return lc(m) !== lc(name); });
        facPut(c, f);
        setFacOf(c, name, 0);
        tellFaction(c, f, SS + "e" + name + " birlikten ayr\u0131ld\u0131.");
        hist(c, "\u00fcye", name + ", " + f.n + " birli\u011finden ayr\u0131ld\u0131.");
        toast(nav, "Birlikten ayr\u0131ld\u0131n.");

        return true;
    }

    if (act === "disband" && leader) { nav.d.cf = "disband"; return true; }
    if (act === "disbandNo") { nav.d.cf = ""; return true; }

    if (act === "disbandYes" && leader)
    {
        disbandFaction(c, f, name);
        nav.d = {};
        toast(nav, "Birlik da\u011f\u0131t\u0131ld\u0131.", TH.orange);

        return true;
    }

    var who = parts.slice(2).join(":");

    if (act === "accept" && leader)
    {
        if (f.mb.length >= CFG.MAX_MEMBERS) { toast(nav, "Birlik dolu.", TH.red); return true; }

        f.rq = f.rq.filter(function (m) { return lc(m) !== lc(who); });

        if (!facOf(c, who))
        {
            f.mb.push(who);
            setFacOf(c, who, f.id);
            tell(c, who, SS + "a" + f.n + " birli\u011fine kabul edildin!");
            hist(c, "\u00fcye", who + ", " + f.n + " birli\u011fine kat\u0131ld\u0131.");
            toast(nav, who + " kabul edildi.");
        }
        else toast(nav, who + " ba\u015fka bir birlikte.", TH.orange);

        facPut(c, f);

        return true;
    }

    if (act === "deny" && leader)
    {
        f.rq = f.rq.filter(function (m) { return lc(m) !== lc(who); });
        facPut(c, f);
        tell(c, who, SS + "c" + f.n + " ba\u015fvurunu reddetti.");

        return true;
    }

    if (act === "kick" && leader && lc(who) !== lc(f.ld))
    {
        f.mb = f.mb.filter(function (m) { return lc(m) !== lc(who); });
        facPut(c, f);
        setFacOf(c, who, 0);
        tell(c, who, SS + "c" + f.n + " birli\u011finden at\u0131ld\u0131n.");
        hist(c, "\u00fcye", who + ", " + f.n + " birli\u011finden at\u0131ld\u0131.");
        toast(nav, who + " at\u0131ld\u0131.");

        return true;
    }

    return true;
};

// ---------------------------------------------------------------------
//  DİPLOMASİ
// ---------------------------------------------------------------------
SCREENS.diplo = function (S, c, p, nav)
{
    var name = String(p.getName());
    var f = facOf(c, name);

    if (!f)
    {
        S.empty("Diplomasi i\u00e7in bir birli\u011fe \u00fcye olmal\u0131s\u0131n.", 130);
        return;
    }

    var leader = isLeader(f, name), i, y = CY;
    var map = mapState(c);

    // gelen teklifler
    var props = dget(c, "ev.prop", []), incoming = [];

    for (i = 0; i < props.length; i++) if (props[i].to === f.id) incoming.push(props[i]);

    if (incoming.length > 0)
    {
        S.text(SS + "lGelen Teklifler", LX, y + 2, TH.orange);

        for (i = 0; i < Math.min(2, incoming.length); i++)
        {
            var pr = incoming[i], from = facGet(c, pr.from), py = y + 14 + i * 24;

            if (!from) continue;

            S.card(LX, py, 500, 22, TH.orange);
            S.text(from.em + " " + SS + "l" + trunc(from.n, 18), LX + 10, py + 7, from.col);
            S.text((pr.k === "ally" ? "\u0130ttifak" : "Bar\u0131\u015f") + " teklif ediyor  \u2022  " + ago(pr.ts), LX + 150, py + 7, TH.dim);
            S.button(leader ? "dp:ans:" + pr.id + ":y" : "", "Kabul", LX + 500 - 110, py + 3, 50, 16, "success", "", !leader);
            S.button(leader ? "dp:ans:" + pr.id + ":n" : "", "Reddet", LX + 500 - 56, py + 3, 52, 16, "danger", "", !leader);
        }

        y += 14 + Math.min(2, incoming.length) * 24 + 4;
    }

    // diğer birlikler
    var others = facList(c).filter(function (o) { return o.id !== f.id; });

    others.sort(function (a, b) { return powerOf(b, map) - powerOf(a, map); });

    S.text(SS + "lD\u00fcnya Birlikleri (" + others.length + ")" + (leader ? "" : SS + "8  \u2014 diplomasiyi sadece lider yapar"), LX, y + 2, TH.text);

    var per = incoming.length > 0 ? 3 : 5;
    var pages = Math.max(1, Math.ceil(others.length / per));

    nav.page = clamp(nav.page, 0, pages - 1);

    if (others.length === 0)
    {
        S.empty("Hen\u00fcz ba\u015fka birlik yok.", 150);
        return;
    }

    var start = nav.page * per;

    for (i = 0; i < per && start + i < others.length; i++)
    {
        var o = others[start + i], ry = y + 16 + i * 40, rel = getRel(c, f.id, o.id);
        var relCol = rel === "war" ? TH.red : (rel === "ally" ? TH.cyan : TH.dim);

        S.card(LX, ry, 500, 36, o.col);
        S.text(o.em + " " + SS + "l" + trunc(o.n, 18), LX + 12, ry + 6, o.col);
        S.text("Lider: " + trunc(o.ld, 14) + "  \u2022  " + o.mb.length + " \u00fcye  \u2022  " + provCount(o, map) + " b\u00f6lge  \u2022  g\u00fc\u00e7 " + powerOf(o, map), LX + 12, ry + 21, TH.faint);
        S.pill(LX + 500 - 8, ry + 5, rel === "war" ? "SAVA\u015eTA" : (rel === "ally" ? "M\u00dcTTEF\u0130K" : "TARAFSIZ"), relCol, 1);

        var bx = LX + 500 - 8;

        if (rel === "war")
        {
            S.button(leader ? "dp:peace:" + o.id : "", "Bar\u0131\u015f Teklif Et", bx - 100, ry + 18, 100, 16, "secondary", "", !leader);
        }
        else if (rel === "ally")
        {
            S.button(leader ? "dp:break:" + o.id : "", "\u0130ttifak\u0131 Boz", bx - 100, ry + 18, 100, 16, "ghost", "", !leader);
        }
        else
        {
            S.button(leader ? "dp:war:" + o.id : "", "Sava\u015f \u0130lan Et", bx - 100, ry + 18, 100, 16, "danger", "", !leader);
            S.button(leader ? "dp:ally:" + o.id : "", "\u0130ttifak Teklif", bx - 204, ry + 18, 100, 16, "secondary", "", !leader);
        }
    }

    S.pager(nav.page, pages, LX, y + 16 + per * 40 + 2, 500);
};

ROUTES.dp = function (c, p, parts, ctx, nav)
{
    var name = String(p.getName());
    var f = facOf(c, name), r;

    if (!f || !isLeader(f, name)) return true;

    var act = parts[1];

    if (act === "ans") r = answerProposal(c, Number(parts[2]), parts[3] === "y");
    else
    {
        var target = Number(parts[2]);

        if (act === "war") r = setWar(c, f.id, target, name);
        else if (act === "ally") r = propose(c, "ally", f.id, target);
        else if (act === "peace") r = propose(c, "peace", f.id, target);
        else if (act === "break") r = breakAlliance(c, f.id, target);
        else return true;
    }

    toast(nav, r.msg, r.ok ? TH.green : TH.red);

    return true;
};

// ---------------------------------------------------------------------
//  SAVAŞLAR
// ---------------------------------------------------------------------
function windowLeftMin(b) { return Math.max(0, Math.ceil((b.ts + CFG.RP_WINDOW_MIN * 60000 - now()) / 60000)); }

SCREENS.war = function (S, c, p, nav)
{
    var name = String(p.getName());
    var f = facOf(c, name), admin = isAdmin(name);
    var wars = dget(c, "ev.war", []).slice().reverse(), i;

    wars.sort(function (a, b)
    {
        var pa = a.st === "bekliyor" ? 0 : 1, pb = b.st === "bekliyor" ? 0 : 1;

        return pa !== pb ? pa - pb : b.ts - a.ts;
    });

    S.text(SS + "lSava\u015f Kay\u0131tlar\u0131", LX, CY + 2, TH.text);
    S.text("Sald\u0131r\u0131dan sonra " + CFG.RP_WINDOW_MIN + " dk RP sava\u015f\u0131 s\u00fcresi var; sonra liderler otomatik \u00e7\u00f6zebilir.", LX + 110, CY + 3, TH.faint);

    var per = 5;
    var pages = Math.max(1, Math.ceil(wars.length / per));

    nav.page = clamp(nav.page, 0, pages - 1);

    if (wars.length === 0)
    {
        S.empty("Hen\u00fcz sava\u015f yok. Bar\u0131\u015f d\u00f6nemi \u2726", 140);
        return;
    }

    var start = nav.page * per;

    for (i = 0; i < per && start + i < wars.length; i++)
    {
        var b = wars[start + i], y = CY + 16 + i * 42;
        var fa = facGet(c, b.af), fd = facGet(c, b.df);
        var T = MD().tiles[b.to], pend = b.st === "bekliyor";
        var mine = f && (f.id === b.af || f.id === b.df);

        S.card(LX, y, 500, 38, pend ? TH.red : (b.win === "a" ? TH.orange : TH.green));
        S.text("#" + b.id, LX + 10, y + 5, TH.faint);
        S.text((fa ? fa.em + " " + fa.n : "?") + SS + "7  \u2192  " + (fd ? fd.em + " " + fd.n : "?"), LX + 38, y + 5, fa ? fa.col : TH.text);
        S.text(T.n + "  \u2022  " + b.tr + " asker  \u2022  " + ago(b.ts), LX + 38, y + 17, TH.dim);

        if (pend)
        {
            S.pill(LX + 500 - 8, y + 4, windowLeftMin(b) > 0 ? "RP: " + windowLeftMin(b) + " dk" : "OTOMAT\u0130K A\u00c7IK", windowLeftMin(b) > 0 ? TH.orange : TH.green, 1);

            var canAuto = admin || (mine && f && isLeader(f, name) && windowLeftMin(b) === 0);

            S.button(canAuto ? "wr:auto:" + b.id : "", "H\u0131zl\u0131 \u00c7\u00f6z", LX + 500 - 238, y + 20, 70, 16, "secondary", windowLeftMin(b) > 0 && !admin ? "RP s\u00fcresi dolunca" : "Zar + kuvvet ile otomatik sonu\u00e7", !canAuto);

            if (admin)
            {
                S.button("wr:a:" + b.id, "Sald\u0131ran Kazand\u0131", LX + 500 - 164, y + 20, 84, 16, "danger", "RP sonucu: sald\u0131ran kazand\u0131");
                S.button("wr:d:" + b.id, "Savunan Kazand\u0131", LX + 500 - 76, y + 20, 74, 16, "success", "RP sonucu: savunan kazand\u0131");
            }
        }
        else
        {
            S.text(trunc(b.res, 70), LX + 38, y + 27, b.win === "a" ? TH.orange : TH.green);
        }
    }

    S.pager(nav.page, pages, LX, CY + 16 + per * 42 + 2, 500);
};

ROUTES.wr = function (c, p, parts, ctx, nav)
{
    var name = String(p.getName());
    var f = facOf(c, name), admin = isAdmin(name);
    var wars = dget(c, "ev.war", []), b = null, i;

    for (i = 0; i < wars.length; i++) if (wars[i].id === Number(parts[2])) b = wars[i];

    if (!b || b.st !== "bekliyor") { toast(nav, "Sava\u015f bulunamad\u0131 ya da bitti.", TH.red); return true; }

    var act = parts[1], r;

    if (act === "auto")
    {
        var mine = f && (f.id === b.af || f.id === b.df) && isLeader(f, name);

        if (!admin && !(mine && windowLeftMin(b) === 0)) { toast(nav, "RP s\u00fcresi dolmad\u0131.", TH.orange); return true; }

        r = resolveBattle(c, b, null, name);
    }
    else if ((act === "a" || act === "d") && admin) r = resolveBattle(c, b, act, name);
    else return true;

    toast(nav, r.msg, r.ok ? TH.green : TH.red);

    return true;
};

// ---------------------------------------------------------------------
//  TARİH
// ---------------------------------------------------------------------
var HIST_COL = { "kur": 0x5ee6a8, "topla": 0x74b35a, "sava\u015f": 0xff6b6b, "sald\u0131r\u0131": 0xffa94d, "ittifak": 0x4dd0e1, "bar\u0131\u015f": 0x9b8cff, "da\u011f\u0131l": 0x8f9bb8, "\u00fcye": 0x8f9bb8, "y\u00f6netim": 0xf5c451 };

SCREENS.hist = function (S, c, p, nav)
{
    var list = dget(c, "ev.hist", []).slice().reverse();
    var per = 11;
    var pages = Math.max(1, Math.ceil(list.length / per));

    nav.page = clamp(nav.page, 0, pages - 1);

    S.text(SS + "lEvrenin Tarihi", LX, CY + 2, TH.text);
    S.text(list.length + " olay", LX + 500, CY + 3, TH.faint, 1);

    if (list.length === 0)
    {
        S.empty("Hen\u00fcz yaz\u0131lm\u0131\u015f bir tarih yok. \u0130lk sayfay\u0131 sen yaz!", 140);
        return;
    }

    var start = nav.page * per;

    for (var i = 0; i < per && start + i < list.length; i++)
    {
        var e = list[start + i], y = CY + 16 + i * 19;
        var col = HIST_COL[e.k] || TH.dim;

        S.rect(LX, y, 500, 17, TH.card);
        S.rect(LX, y, 3, 17, col);
        S.text(fmtDate(e.ts), LX + 10, y + 5, TH.faint);
        S.pill(LX + 70, y + 3, e.k.toUpperCase(), col);
        S.text(trunc(e.t, 76), LX + 130, y + 5, TH.text);
    }

    S.pager(nav.page, pages, LX, CY + 16 + per * 19 + 2, 500);
};

// ---------------------------------------------------------------------
//  YÖNETİM
// ---------------------------------------------------------------------
SCREENS.admin = function (S, c, p, nav)
{
    var name = String(p.getName());

    if (!isAdmin(name))
    {
        S.empty("Bu b\u00f6l\u00fcme eri\u015fim yetkin yok.", 140);
        return;
    }

    var facs = facList(c), map = mapState(c), i;

    S.text(SS + "lY\u00f6netim Paneli", LX, CY + 2, TH.gold);

    var per = 5;
    var pages = Math.max(1, Math.ceil(facs.length / per));

    nav.page = clamp(nav.page, 0, pages - 1);

    if (facs.length === 0) S.text("Birlik yok.", LX, CY + 20, TH.faint);

    var start = nav.page * per;

    for (i = 0; i < per && start + i < facs.length; i++)
    {
        var f = facs[start + i], y = CY + 16 + i * 30;

        S.card(LX, y, 500, 26, f.col);
        S.text(f.em + " " + SS + "l" + trunc(f.n, 16), LX + 12, y + 5, f.col);
        S.text(Math.floor(f.gp) + " GP  \u2022  " + provCount(f, map) + " b\u00f6lge  \u2022  " + f.mb.length + " \u00fcye", LX + 12, y + 16, TH.dim);

        S.button("ad:gp:" + f.id + ":100", "+100 GP", LX + 500 - 214, y + 5, 64, 16, "success");
        S.button("ad:gp:" + f.id + ":-100", "-100 GP", LX + 500 - 146, y + 5, 64, 16, "ghost");
        S.button("ad:disband:" + f.id, "Da\u011f\u0131t", LX + 500 - 78, y + 5, 70, 16, "danger");
    }

    S.pager(nav.page, pages, LX, CY + 16 + per * 30 + 2, 500);

    if (nav.d.rs === "ask")
    {
        S.text(SS + "cT\u00dcM harita ve birlik verisi silinecek. Emin misin?", LX, CY + 208, TH.red);
        S.button("ad:resetYes", "Evet, S\u0131f\u0131rla", LX + 300, CY + 202, 110, 20, "danger");
        S.button("ad:resetNo", "Vazge\u00e7", LX + 416, CY + 202, 84, 20, "ghost");
    }
    else
    {
        S.button("ad:reset", "Evreni S\u0131f\u0131rla", LX + 360, CY + 202, 140, 20, "danger", "T\u00fcm birlik, harita, sava\u015f ve tarih verisini siler");
    }
};

ROUTES.ad = function (c, p, parts, ctx, nav)
{
    var name = String(p.getName());

    if (!isAdmin(name)) return true;

    var act = parts[1];

    if (act === "gp")
    {
        var f = facGet(c, Number(parts[2]));

        if (f) { f.gp = Math.max(0, f.gp + Number(parts[3])); facPut(c, f); hist(c, "y\u00f6netim", f.n + " hazinesi " + (Number(parts[3]) > 0 ? "+" : "") + parts[3] + " GP (" + name + ")."); toast(nav, "Hazine g\u00fcncellendi."); }
    }
    else if (act === "disband")
    {
        var fd = facGet(c, Number(parts[2]));

        if (fd) { disbandFaction(c, fd, name); toast(nav, fd.n + " da\u011f\u0131t\u0131ld\u0131.", TH.orange); }
    }
    else if (act === "reset") nav.d.rs = "ask";
    else if (act === "resetNo") nav.d.rs = "";
    else if (act === "resetYes")
    {
        var list = facList(c), i;

        for (i = 0; i < list.length; i++)
        {
            for (var k = 0; k < list[i].mb.length; k++) setFacOf(c, list[i].mb[k], 0);

            ddel(c, "ev.f." + list[i].id);
        }

        ddel(c, "ev.f.idx"); ddel(c, "ev.map"); ddel(c, "ev.rel"); ddel(c, "ev.prop"); ddel(c, "ev.war"); ddel(c, "ev.hist");
        nav.d = {};
        hist(c, "y\u00f6netim", "Evren s\u0131f\u0131rland\u0131 (" + name + ").");
        toast(nav, "Evren s\u0131f\u0131rland\u0131.", TH.orange);
    }

    return true;
};

// ---------------------------------------------------------------------
//  GENEL YÖNLENDİRİCİLER
// ---------------------------------------------------------------------
ROUTES.tab = function (c, p, parts, ctx, nav)
{
    go(nav, parts[1]);

    return true;
};

ROUTES.pg = function (c, p, parts, ctx, nav)
{
    nav.page = Number(parts[1]);

    return true;
};

ROUTES.sel = function (c, p, parts, ctx, nav)
{
    nav.d[parts[1]] = parts[2];

    return true;
};
// ---------------------------------------------------------------------
//  GİRİŞ NOKTALARI
// ---------------------------------------------------------------------
function logError(where, err)
{
    try { mappet.getLogger().error("EVREN [" + where + "]: " + err); }
    catch (e) { }
}

// çevrimdışıyken biriken haberleri teslim et
function deliverMessages(c, p)
{
    var key = "ev.msg." + nk(p.getName());
    var list = dget(c, key, []);

    if (list.length === 0) return;

    for (var i = 0; i < list.length; i++)
    {
        try { p.send(SS + "6[EVREN] " + SS + "7" + fmtDate(list[i].ts) + " " + SS + "f" + list[i].t); }
        catch (e) { }
    }

    ddel(c, key);
}

// Haritayı açar. Bir item / komut / tuşa bağla.
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    if (CFG.ADMINS.length === 0)
    {
        p.send(SS + "e[EVREN] " + SS + "fKurulum notu: scriptin ba\u015f\u0131ndaki CFG.ADMINS listesine y\u00f6netici oyuncu adlar\u0131n\u0131 yazman gerekiyor.");
    }

    deliverMessages(c, p);

    var old = getNav(p);
    var nav = { scr: "map", sel: old.sel === undefined ? -1 : old.sel, fr: old.fr || 75, page: 0, d: {}, a: {}, fields: [] };

    try { show(c, p, nav); }
    catch (err)
    {
        logError("main", err);
        p.send(SS + "c[EVREN] Harita a\u00e7\u0131l\u0131rken hata olu\u015ftu: " + err);
    }
}

// Arayüz olayları (tıklama, tuş, yazı kutusu) buraya gelir.
function handler(c)
{
    var p = c.getSubject();

    if (!p) return;

    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var id = String(ctx.getLast());
    var hk = String(ctx.getHotkey());

    if (hk !== "" && hk !== "null" && hk !== "undefined") id = hk;

    if (id === "" || id === "null" || id === "undefined") return;

    var nav = getNav(p);
    var data = ctx.getData();

    // yazı kutularındaki güncel değerleri taslağa al
    for (var i = 0; i < nav.fields.length; i++)
    {
        try { nav.d[nav.fields[i]] = String(data.getString(nav.fields[i])); }
        catch (e) { }
    }

    // harita üstü etkileşimler: ekran yenilenmeden katmanlar güncellenir
    if (nav.scr === "map" && /^(tile|k|f|a):/.test(id))
    {
        try { mapInteract(c, p, ctx, nav, id); }
        catch (err0)
        {
            logError("map " + id, err0);
            toast(nav, "Bir hata olu\u015ftu: " + trunc(String(err0), 40), TH.red);
        }

        saveNav(p, nav);

        return;
    }

    var parts = id.split(":");
    var route = ROUTES[parts[0]];

    // yazı kutusu değişimi: sadece taslağı kaydet
    if (!route)
    {
        saveNav(p, nav);

        return;
    }

    var again = true;

    try { again = route(c, p, parts, ctx, nav); }
    catch (err)
    {
        logError("route " + id, err);
        toast(nav, "Bir hata olu\u015ftu: " + trunc(String(err), 40), TH.red);
    }

    if (again === false) saveNav(p, nav);
    else
    {
        try { show(c, p, nav); }
        catch (err2) { logError("show " + nav.scr, err2); }
    }
}

// (İsteğe bağlı) Oyuncu girişi tetikleyicisine bağla: haberleri teslim eder.
function onJoin(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    deliverMessages(c, p);
}