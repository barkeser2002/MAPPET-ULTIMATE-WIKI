// =====================================================================
//  ATHENA RP MERKEZI  -  Mappet operasyon paneli (server-side)
//  Dosya adi: athena_rp_merkezi.js
//
//  main(c)  -> paneli acar              (bir tusa / komuta bagla)
//  boot(c)  -> (opsiyonel) "oyuncu girisi" trigger'ina bagla;
//              okunmamis bildirimleri ve kuyruk durumunu hatirlatir
//
//  ASAMA 1 (bu surum)
//   - Roller: Yonetici, RP Denetleyici, RP Yetkilisi, Builder
//   - Talep Merkezi: Efsane Item Talebi, Insa Talebi, RP Ihlali Sikayeti,
//     Destek/Itiraz. Is akisi, dahili notlar, devretme, oncelik,
//     memnuniyet puani, yanit sablonlari, SLA uyarilari
//   - Bildirim kutusu, denetim gunlugu, yonetim paneli, istatistikler
//
//  YOL HARITASI
//   Asama 2: vaka dosyasi, ceza merdiveni, kural kitabi, Meta Dedektoru
//   Asama 3: Item Atolyesi (GUI ile efsane item uretimi + seri numarali kayit)
//   Asama 4: Efsane Katalogu ve Soyagaci, efsane secimi / sahiplik
//   Asama 5: Evren / diplomasi / savas, RP puani, istatistik panolari
//
//  Not: Turkce karakterler \u kodlariyla yazildi, dosya kodlamasi
//  (UTF-8/ANSI) ne olursa olsun bozulmaz.
// =====================================================================

var CFG = {
    owners: [],              // her zaman Yonetici sayilan oyuncu adlari. Orn: ["OyuncuAdi"]
    perPage: 6,              // sayfa basina talep
    maxOpenPerType: 3,       // oyuncu basina turdeki en fazla acik talep
    cooldownSec: 45,         // iki talep arasi bekleme (saniye)
    maxMessages: 80,         // talep basina en fazla mesaj
    inboxKeep: 40,           // oyuncu basina saklanan bildirim
    logKeep: 300,            // denetim gunlugu uzunlugu
    slaOpenHours: 24,        // bu sureyi asan ACIK talepler kirmizi gorunur
    slaUrgentHours: 6,       // acil taleplerde sinir
    reopenHours: 72,         // cozulen talep bu sure icinde yeniden acilabilir
    maxReopen: 2             // bir talebin en fazla yeniden acilma sayisi
};

// ---------------------------------------------------------------- tema
var TH = {
    bg: 0x0b1020, panel: 0x121a33, panel2: 0x1a2447, line: 0x2a3566,
    gold: 0xf5c542, goldDark: 0xb8860b, teal: 0x2dd4bf,
    text: 0xe5e7eb, mute: 0x94a3b8, dim: 0x64748b,
    ok: 0x22c55e, warn: 0xf59e0b, bad: 0xef4444, info: 0x38bdf8, violet: 0xa78bfa
};

// ---------------------------------------------------------------- roller
var ROLE_KEYS = ["admin", "mod", "rp", "builder"];

var ROLE_INFO = {
    admin: { name: "Y\u00f6netici", color: TH.gold },
    mod: { name: "RP Denetleyici", color: TH.bad },
    rp: { name: "RP Yetkilisi", color: TH.violet },
    builder: { name: "Builder", color: TH.info }
};

// ---------------------------------------------------------------- talep turleri
var TYPE_KEYS = ["item", "build", "report", "support"];

var TYPES = {
    item: {
        name: "Efsane Item Talebi", short: "Item", dept: "rp", color: TH.gold,
        desc: "Efsanen i\u00e7in \u00f6zel item, silah veya z\u0131rh yapt\u0131r. RP Yetkilileri talebini inceler.",
        fields: [
            { k: "efsane", l: "Efsane", t: "text", max: 40, req: true, title: true },
            { k: "esya", l: "Item ad\u0131", t: "text", max: 40, req: true, title: true },
            { k: "tur", l: "T\u00fcr", t: "pick", o: ["Silah", "Z\u0131rh", "Aksesuar", "Alet", "Di\u011fer"] },
            { k: "kat", l: "Efsane tipi", t: "pick", o: ["Standart", "\u00d6zel (\u00fccretli)"] },
            { k: "ozellik", l: "\u00d6zellikler", t: "area", max: 400, req: true },
            { k: "ref", l: "Referans", t: "text", max: 120 }
        ]
    },
    build: {
        name: "\u0130n\u015fa Talebi", short: "\u0130n\u015fa", dept: "builder", color: TH.info,
        desc: "Code-Man yap\u0131s\u0131 ya da \u00f6zel efsane yap\u0131s\u0131 iste. Builder ekibi talebi \u00fcstlenir.",
        fields: [
            { k: "baslik", l: "Yap\u0131 ad\u0131", t: "text", max: 50, req: true, title: true },
            { k: "tur", l: "Yap\u0131 t\u00fcr\u00fc", t: "pick", o: ["Seri yap\u0131s\u0131", "\u00d6zel efsane yap\u0131s\u0131", "Genel / dekor"] },
            { k: "boyut", l: "Boyut", t: "pick", o: ["K\u00fc\u00e7\u00fck", "Orta", "B\u00fcy\u00fck", "Devasa"] },
            { k: "konum", l: "Konum", t: "coords", max: 40, req: true },
            { k: "aciklama", l: "A\u00e7\u0131klama", t: "area", max: 400, req: true },
            { k: "ref", l: "Referans", t: "text", max: 120 }
        ]
    },
    report: {
        name: "RP \u0130hlali \u015eikayeti", short: "\u015eikayet", dept: "mod", color: TH.bad,
        desc: "Low RP, meta ve benzeri RP kural ihlallerini RP Denetleyicilere bildir.",
        fields: [
            { k: "ihlal", l: "\u0130hlal t\u00fcr\u00fc", t: "pick", title: true, o: ["Low RP", "Meta Gaming", "Power Gaming", "Fail RP", "Karakter D\u0131\u015f\u0131 Konu\u015fma", "Kural D\u0131\u015f\u0131 Sava\u015f", "Taciz / Troll", "Di\u011fer"] },
            { k: "hedef", l: "Oyuncu", t: "player", max: 24, req: true, title: true },
            { k: "zaman", l: "Zaman / b\u00f6lge", t: "text", max: 60 },
            { k: "olay", l: "Olay", t: "area", max: 400, req: true },
            { k: "kanit", l: "Kan\u0131t", t: "text", max: 120 }
        ]
    },
    support: {
        name: "Destek / \u0130tiraz", short: "Destek", dept: "admin", color: TH.violet,
        desc: "\u00d6neri, hata bildirimi, ceza itiraz\u0131 veya \u00f6deme konular\u0131nda y\u00f6neticilere ula\u015f.",
        fields: [
            { k: "konu", l: "Konu", t: "pick", title: true, o: ["\u00d6neri", "Hata bildirimi", "Ceza itiraz\u0131", "\u00d6deme / sat\u0131n alma", "Di\u011fer"] },
            { k: "baslik", l: "Ba\u015fl\u0131k", t: "text", max: 50, req: true, title: true },
            { k: "aciklama", l: "A\u00e7\u0131klama", t: "area", max: 400, req: true }
        ]
    }
};

// ---------------------------------------------------------------- durumlar, oncelikler
var STATUS = {
    open: { name: "A\u00e7\u0131k", color: TH.info },
    prog: { name: "\u0130nceleniyor", color: TH.warn },
    wait: { name: "Beklemede", color: TH.violet },
    done: { name: "\u00c7\u00f6z\u00fcld\u00fc", color: TH.ok },
    rej: { name: "Reddedildi", color: TH.bad },
    cancel: { name: "\u0130ptal", color: TH.dim }
};

var STATUS_KEYS = ["open", "prog", "wait", "done", "rej", "cancel"];

var PRIO_KEYS = ["low", "normal", "high", "urgent"];

var PRIO_INFO = {
    low: { name: "D\u00fc\u015f\u00fck", color: TH.dim, w: 0 },
    normal: { name: "Normal", color: TH.mute, w: 1 },
    high: { name: "Y\u00fcksek", color: TH.warn, w: 2 },
    urgent: { name: "Acil", color: TH.bad, w: 3 }
};

// ---------------------------------------------------------------- yanit sablonlari
var TEMPLATES = {
    mod: [
        { n: "Kan\u0131t iste", x: "\u015eikayetini inceleyebilmem i\u00e7in ekran g\u00f6r\u00fcnt\u00fcs\u00fc, sohbet kayd\u0131 veya olay\u0131n ge\u00e7ti\u011fi saat gibi bir kan\u0131t payla\u015f\u0131r m\u0131s\u0131n?" },
        { n: "\u0130nceleniyor", x: "\u015eikayetin al\u0131nd\u0131 ve inceleniyor. Sonucu buradan bildirece\u011fiz." },
        { n: "Uyar\u0131 verildi", x: "\u0130nceleme sonucunda ilgili oyuncuya kurallar do\u011frultusunda gerekli i\u015flem uyguland\u0131. Bildirimin i\u00e7in te\u015fekk\u00fcrler." },
        { n: "\u0130hlal yok", x: "\u0130ncelemede RP kurallar\u0131na ayk\u0131r\u0131 bir durum tespit edilmedi. Farkl\u0131 bir sorun ya\u015farsan yeniden bildirebilirsin." }
    ],
    rp: [
        { n: "Bilgi iste", x: "Item talebini haz\u0131rlayabilmem i\u00e7in efsanenin \u00f6zelliklerini ve referans g\u00f6rselini biraz daha detayland\u0131r\u0131r m\u0131s\u0131n?" },
        { n: "\u00dcretimde", x: "Talebin onayland\u0131 ve item \u00fcretim a\u015famas\u0131nda. Haz\u0131r olunca buradan haber verece\u011fim." },
        { n: "Teslim edildi", x: "Itemin haz\u0131rland\u0131 ve envanterine teslim edildi. \u0130yi roller dilerim." },
        { n: "Uygun de\u011fil", x: "Bu talep efsanenin g\u00fc\u00e7 dengesine veya sunucu kurallar\u0131na uymad\u0131\u011f\u0131 i\u00e7in kabul edilemiyor." }
    ],
    builder: [
        { n: "Referans iste", x: "Yap\u0131y\u0131 do\u011fru in\u015fa edebilmem i\u00e7in referans g\u00f6rsel ya da daha ayr\u0131nt\u0131l\u0131 bir a\u00e7\u0131klama payla\u015f\u0131r m\u0131s\u0131n?" },
        { n: "Ba\u015fland\u0131", x: "Talebin al\u0131nd\u0131 ve in\u015fa \u00e7al\u0131\u015fmas\u0131na ba\u015fland\u0131. \u0130lerlemeyi buradan payla\u015faca\u011f\u0131m." },
        { n: "Tamamland\u0131", x: "Yap\u0131 tamamland\u0131. Belirtti\u011fin konumda inceleyebilirsin; de\u011fi\u015fiklik istersen yaz." },
        { n: "Alan uygun de\u011fil", x: "Belirtti\u011fin konum yap\u0131 i\u00e7in uygun de\u011fil. Yeni bir koordinat payla\u015f\u0131rsan yeniden de\u011ferlendirece\u011fim." }
    ],
    admin: [
        { n: "Bilgi iste", x: "Konuyu inceleyebilmemiz i\u00e7in biraz daha ayr\u0131nt\u0131 payla\u015f\u0131r m\u0131s\u0131n?" },
        { n: "\u0130nceleniyor", x: "Talebin y\u00f6netim ekibine ula\u015ft\u0131 ve inceleniyor." },
        { n: "\u00c7\u00f6z\u00fcld\u00fc", x: "Konu \u00e7\u00f6z\u00fcme kavu\u015fturuldu. Ba\u015fka bir sorun olursa yeniden yazabilirsin." },
        { n: "Reddedildi", x: "Talebin de\u011ferlendirildi ancak mevcut kurallar \u00e7er\u00e7evesinde kabul edilemedi." }
    ]
};

var HOUR = 3600000;

// ---------------------------------------------------------------- yardimcilar
function C(alpha, rgb) { return (alpha << 24) | rgb; }

function nowMs() { return new Date().getTime(); }

function lower(s) { return String(s).toLowerCase(); }

function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }

function kirp(s) { return String(s === undefined || s === null ? "" : s).replace(/^\s+|\s+$/g, ""); }

function clip(s, n)
{
    s = String(s).replace(/[\r\n]+/g, " ");

    return s.length > n ? s.substring(0, n - 1) + "\u2026" : s;
}

// Kullanici girdisini arayuzde guvenli gostermek icin: "[" bicim kodu sayildigindan
// ve bolum isareti renk kodu oldugundan temizlenir
function safe(s) { return String(s === undefined || s === null ? "" : s).replace(/\u00a7./g, "").replace(/\u00a7/g, "").replace(/\[/g, "(").replace(/\]/g, ")"); }

function ago(t)
{
    var m = Math.floor((nowMs() - t) / 60000);

    if (m < 1) return "az \u00f6nce";
    if (m < 60) return m + " dk";
    if (m < 1440) return Math.floor(m / 60) + " sa";

    return Math.floor(m / 1440) + " g\u00fcn";
}

function say(p, color, text)
{
    p.send(mappet.style("gold", "bold") + "[Athena] " + mappet.style("reset") + mappet.style(color) + text);
}

function sound(p, id, pitch)
{
    var pos = p.getPosition();

    p.playSound(id, pos.x, pos.y, pos.z, 1.0, pitch);
}

function good(p, text) { say(p, "green", text); sound(p, "minecraft:entity.player.levelup", 1.3); }
function bad(p, text) { say(p, "red", text); sound(p, "minecraft:entity.villager.no", 1.0); }

// Metni yaklasik satir sayisina gore yukseklige cevirir (ui.text icin)
function textHeight(s, width)
{
    var per = Math.max(10, Math.floor(width / 5.6));
    var lines = 0;
    var parts = String(s).split("\n");

    for (var i = 0; i < parts.length; i++) lines += Math.max(1, Math.ceil(parts[i].length / per));

    return lines * 9 + 3;
}

function playersOf(c)
{
    var out = [];
    var l = c.getServer().getAllPlayers();

    for (var i = 0; i < l.size(); i++) out.push(l.get(i));

    return out;
}

// ---------------------------------------------------------------- kalici veri (states)
function readJson(st, key, fallback)
{
    var raw = st.getString(key);

    if (raw === null || raw === undefined || String(raw).length === 0) return fallback;

    try
    {
        var o = JSON.parse(String(raw));

        return (o === null || o === undefined) ? fallback : o;
    }
    catch (e)
    {
        return fallback;
    }
}

function writeJson(st, key, obj) { st.setString(key, JSON.stringify(obj)); }

function states(c) { return c.getServer().getStates(); }

// ---------------------------------------------------------------- roller ve yetkiler
function isOwner(name)
{
    var n = lower(name);

    for (var i = 0; i < CFG.owners.length; i++)
    {
        if (lower(CFG.owners[i]) === n) return true;
    }

    return false;
}

function rolesMap(st) { return readJson(st, "athena.roles", {}); }

function rolesOf(st, name)
{
    var r = (rolesMap(st)[lower(name)] || []).slice();

    if (isOwner(name) && r.indexOf("admin") < 0) r.push("admin");

    return r;
}

function hasRole(st, name, role) { return rolesOf(st, name).indexOf(role) >= 0; }

function isStaff(st, name) { return rolesOf(st, name).length > 0; }

function isAdminOf(st, name) { return hasRole(st, name, "admin"); }

// Bir departmandaki talepleri isleyebilir mi? (yonetici her seyi isler)
function canDept(st, name, dept)
{
    var r = rolesOf(st, name);

    return r.indexOf("admin") >= 0 || r.indexOf(dept) >= 0;
}

function deptStaff(st, dept)
{
    var m = rolesMap(st);
    var out = [];

    for (var n in m)
    {
        if (m[n].indexOf(dept) >= 0 || m[n].indexOf("admin") >= 0) out.push(n);
    }

    for (var i = 0; i < CFG.owners.length; i++)
    {
        if (out.indexOf(lower(CFG.owners[i])) < 0) out.push(lower(CFG.owners[i]));
    }

    out.sort();

    return out;
}

// Gorunen ad: rol haritasi kucuk harf tuttugu icin cevrimici oyuncudan gercek adi bulmaya calisir
function displayOf(c, lname)
{
    var l = playersOf(c);

    for (var i = 0; i < l.length; i++)
    {
        if (lower(l[i].getName()) === lname) return String(l[i].getName());
    }

    return lname;
}

function roleTags(st, name)
{
    var r = rolesOf(st, name);
    var out = [];

    for (var i = 0; i < ROLE_KEYS.length; i++)
    {
        if (r.indexOf(ROLE_KEYS[i]) >= 0) out.push(ROLE_KEYS[i]);
    }

    return out;
}

function setRole(st, name, role, on)
{
    var m = rolesMap(st);
    var k = lower(name);
    var list = m[k] || [];
    var idx = list.indexOf(role);

    if (on && idx < 0) list.push(role);
    if (!on && idx >= 0) list.splice(idx, 1);

    if (list.length === 0) delete m[k];
    else m[k] = list;

    writeJson(st, "athena.roles", m);
}

// ---------------------------------------------------------------- denetim gunlugu
function audit(st, actor, text)
{
    var log = readJson(st, "athena.log", []);

    log.unshift({ t: nowMs(), a: String(actor), x: String(text) });

    if (log.length > CFG.logKeep) log.length = CFG.logKeep;

    writeJson(st, "athena.log", log);
}

// ---------------------------------------------------------------- bildirimler
function notify(c, name, text, ref, color)
{
    var st = states(c);
    var key = "athena.n." + lower(name);
    var list = readJson(st, key, []);

    var nid = Math.floor(st.getNumber("athena.nid")) + 1;

    st.setNumber("athena.nid", nid);
    list.unshift({ d: nid, t: nowMs(), x: String(text), r: ref || 0, s: 0 });

    if (list.length > CFG.inboxKeep) list.length = CFG.inboxKeep;

    writeJson(st, key, list);

    var p = c.getServer().getPlayer(name);

    if (p)
    {
        say(p, color || "yellow", text);
        sound(p, "minecraft:entity.experience_orb.pickup", 1.4);
    }
}

function inboxOf(st, name) { return readJson(st, "athena.n." + lower(name), []); }

function unreadCount(st, name)
{
    var l = inboxOf(st, name);
    var n = 0;

    for (var i = 0; i < l.length; i++)
    {
        if (!l[i].s) n++;
    }

    return n;
}

// Cevrimici personelden ilgili departmandakilere kisa uyari (gelen kutusunu sisirmez)
function alertDept(c, dept, text)
{
    var st = states(c);
    var l = playersOf(c);

    for (var i = 0; i < l.length; i++)
    {
        if (canDept(st, String(l[i].getName()), dept)) say(l[i], "aqua", text);
    }
}

// ---------------------------------------------------------------- talepler: depolama
function nextTid(st)
{
    var id = Math.floor(st.getNumber("athena.next"));

    if (id < 1) id = 1;

    st.setNumber("athena.next", id + 1);

    return id;
}

function getTicket(st, id)
{
    var raw = st.getString("athena.t." + id);

    if (raw === null || raw === undefined || String(raw).length === 0) return null;

    try { return JSON.parse(String(raw)); }
    catch (e) { return null; }
}

function putTicket(st, t) { st.setString("athena.t." + t.id, JSON.stringify(t)); }

function allTickets(st)
{
    var keys = Java.from(st.keys());
    var out = [];

    for (var i = 0; i < keys.length; i++)
    {
        var k = String(keys[i]);

        if (k.indexOf("athena.t.") !== 0) continue;

        var t = getTicket(st, k.substring(9));

        if (t) out.push(t);
    }

    return out;
}

function findTicket(all, id)
{
    for (var i = 0; i < all.length; i++)
    {
        if (all[i].id === id) return all[i];
    }

    return null;
}

function ticketTitle(t)
{
    var ty = TYPES[t.ty];
    var parts = [];

    if (!ty) return "Talep";

    for (var i = 0; i < ty.fields.length; i++)
    {
        var fd = ty.fields[i];

        if (!fd.title) continue;

        var x = kirp(t.f[fd.k]);

        if (x) parts.push(x);
    }

    return parts.length > 0 ? parts.join(" - ") : ty.name;
}

function isClosedT(t) { return t.st === "done" || t.st === "rej" || t.st === "cancel"; }

function isCreator(name, t) { return lower(t.by) === lower(name); }

function canView(st, name, t)
{
    return isCreator(name, t) || canDept(st, name, TYPES[t.ty].dept);
}

// Personel kendi talebini isleyemez (c\u0131kar catismasi); yonetici istisnadir
function canHandle(st, name, t)
{
    if (!canDept(st, name, TYPES[t.ty].dept)) return false;

    if (isCreator(name, t) && !isAdminOf(st, name)) return false;

    return true;
}

function roleLabel(st, name, t)
{
    var dept = TYPES[t.ty].dept;

    if (hasRole(st, name, dept) && dept !== "admin") return ROLE_INFO[dept].name;

    return ROLE_INFO.admin.name;
}

function addMsg(t, author, kind, text, role)
{
    t.m.push({ a: String(author), k: kind, t: nowMs(), x: String(text), r: role || "" });

    // sinir asilirsa ilk (olusturma) mesaji koruyup en eskileri at
    if (t.m.length > CFG.maxMessages) t.m.splice(1, t.m.length - CFG.maxMessages);
}

function fail(msg) { return { ok: false, msg: msg }; }

function okay(msg, extra)
{
    var r = { ok: true, msg: msg };

    if (extra) for (var k in extra) r[k] = extra[k];

    return r;
}

// Sade metin: kontrol karakterleri ve renk kodlarini temizler
function clean(s, max)
{
    s = String(s === undefined || s === null ? "" : s).replace(/\u00a7./g, "").replace(/\u00a7/g, "").replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "");
    s = kirp(s);

    return s.length > max ? s.substring(0, max) : s;
}

function autoPrio(type, f)
{
    if (type === "report" && f.ihlal === "Taciz / Troll") return "high";
    if (type === "item" && f.kat === "\u00d6zel (\u00fccretli)") return "high";
    if (type === "support" && f.konu === "\u00d6deme / sat\u0131n alma") return "high";

    return "normal";
}

function normCoords(s)
{
    var x = kirp(String(s).replace(/,/g, " ")).replace(/\s+/g, " ");

    return /^-?\d+(\.\d+)? -?\d+(\.\d+)? -?\d+(\.\d+)?$/.test(x) ? x : null;
}

// ---------------------------------------------------------------- talep olusturma
function createTicket(c, p, type, form)
{
    var st = states(c);
    var name = String(p.getName());
    var ty = TYPES[type];

    if (!ty) return fail("Ge\u00e7ersiz talep t\u00fcr\u00fc.");

    var wait = CFG.cooldownSec * 1000 - (nowMs() - st.getNumber("athena.cd." + lower(name)));

    if (wait > 0) return fail("Yeni talep i\u00e7in " + Math.ceil(wait / 1000) + " sn beklemelisin.");

    var all = allTickets(st);
    var open = 0;
    var i;

    for (i = 0; i < all.length; i++)
    {
        if (isCreator(name, all[i]) && all[i].ty === type && !isClosedT(all[i])) open++;
    }

    if (open >= CFG.maxOpenPerType) return fail("Bu t\u00fcrde en fazla " + CFG.maxOpenPerType + " a\u00e7\u0131k talebin olabilir.");

    var f = {};

    for (i = 0; i < ty.fields.length; i++)
    {
        var fd = ty.fields[i];
        var raw = form[fd.k];
        var v;

        if (fd.t === "pick")
        {
            v = fd.o[clamp(Math.floor(Number(raw) || 0), 0, fd.o.length - 1)];
        }
        else if (fd.t === "coords")
        {
            v = kirp(raw) === "" ? "" : normCoords(raw);

            if (v === null) return fail(fd.l + " ge\u00e7ersiz. \u00d6rnek: 120 64 -300");
        }
        else if (fd.t === "player")
        {
            v = clean(raw, fd.max).replace(/\s+/g, "");
        }
        else
        {
            v = clean(raw, fd.max);
        }

        if (fd.req && v.length === 0) return fail(fd.l + " alan\u0131 bo\u015f b\u0131rak\u0131lamaz.");

        f[fd.k] = v;
    }

    if (type === "report" && lower(f.hedef) === lower(name)) return fail("Kendini \u015fikayet edemezsin.");

    var t = {
        id: nextTid(st), ty: type, st: "open", pr: autoPrio(type, f), by: name,
        c: nowMs(), u: nowMs(), as: "", f: f, m: [], ro: 0, fr: 0, dn: 0, dby: "", rate: 0
    };

    addMsg(t, "Sistem", "sys", "Talep olu\u015fturuldu.");
    putTicket(st, t);
    st.setNumber("athena.cd." + lower(name), nowMs());
    audit(st, name, "Talep #" + t.id + " olu\u015fturdu (" + ty.short + ")");
    alertDept(c, ty.dept, "Yeni " + ty.short + " talebi #" + t.id + ": " + clip(ticketTitle(t), 40) + " (" + name + ")");

    return okay("Talebin olu\u015fturuldu: #" + t.id, { id: t.id });
}

// ---------------------------------------------------------------- talep islemleri
// act: reply | note | claim | assign | wait | done | rej | prio | cancel | reopen | rate
function ticketAct(c, p, id, act, arg)
{
    var st = states(c);
    var name = String(p.getName());
    var t = getTicket(st, id);

    if (!t) return fail("Talep bulunamad\u0131.");
    if (!canView(st, name, t)) return fail("Bu talebe eri\u015fimin yok.");

    arg = arg || {};

    var handler = canHandle(st, name, t);
    var creator = isCreator(name, t);
    var closed = isClosedT(t);
    var text = clean(arg.text, 400);
    var role = roleLabel(st, name, t);
    var title = clip(ticketTitle(t), 36);
    var ref = "#" + t.id + " ";
    var msg = "";

    if (act === "reply")
    {
        if (text.length < 2) return fail("Yan\u0131t \u00e7ok k\u0131sa.");
        if (closed) return fail("Talep kapal\u0131. Yan\u0131t yazmak i\u00e7in \u00f6nce yeniden a\u00e7.");

        if (handler)
        {
            addMsg(t, name, "pub", text, role);

            if (!t.fr) t.fr = nowMs();

            if (!t.as) t.as = name;

            if (t.st === "open") t.st = "prog";

            notify(c, t.by, ref + role + " yan\u0131tlad\u0131: " + clip(text, 60), t.id);
        }
        else if (creator)
        {
            addMsg(t, name, "pub", text, "Oyuncu");

            if (t.st === "wait") t.st = t.as ? "prog" : "open";

            if (t.as) notify(c, t.as, ref + name + " yan\u0131t yazd\u0131: " + clip(text, 60), t.id);
            else alertDept(c, TYPES[t.ty].dept, ref + "talebine yan\u0131t geldi (" + name + ")");
        }
        else
        {
            return fail("Yan\u0131t yazma yetkin yok.");
        }

        msg = "Yan\u0131t\u0131n g\u00f6nderildi.";
    }
    else if (act === "note")
    {
        if (!handler) return fail("Dahili not yazma yetkin yok.");
        if (text.length < 2) return fail("Not \u00e7ok k\u0131sa.");

        addMsg(t, name, "int", text, role);
        msg = "Dahili not eklendi (oyuncu g\u00f6rmez).";
    }
    else if (act === "claim")
    {
        if (!handler) return fail("Bu talebi \u00fcstlenme yetkin yok.");
        if (closed) return fail("Talep kapal\u0131.");
        if (t.as && lower(t.as) !== lower(name) && !isAdminOf(st, name)) return fail("Talebi zaten " + t.as + " \u00fcstlendi.");

        t.as = name;

        if (t.st === "open") t.st = "prog";

        addMsg(t, "Sistem", "sys", name + " talebi \u00fcstlendi.");
        notify(c, t.by, ref + name + " talebini \u00fcstlendi.", t.id);
        msg = "Talebi \u00fcstlendin.";
    }
    else if (act === "assign")
    {
        if (!handler) return fail("Devretme yetkin yok.");
        if (closed) return fail("Talep kapal\u0131.");

        var to = lower(arg.to || "");
        var staff = deptStaff(st, TYPES[t.ty].dept);

        if (to === "" || staff.indexOf(to) < 0) return fail("Devredilecek ki\u015fi bu departmanda de\u011fil.");

        var shown = displayOf(c, to);

        t.as = shown;

        if (t.st === "open") t.st = "prog";

        addMsg(t, "Sistem", "sys", name + " talebi " + shown + " ki\u015fisine devretti.");

        if (to !== lower(name)) notify(c, shown, ref + "sana devredildi: " + title, t.id);

        msg = "Talep " + shown + " ki\u015fisine devredildi.";
    }
    else if (act === "wait")
    {
        if (!handler) return fail("Bu i\u015flem i\u00e7in yetkin yok.");
        if (closed) return fail("Talep kapal\u0131.");
        if (text.length < 2) return fail("Bekletme sebebini yan\u0131t kutusuna yaz.");

        addMsg(t, name, "pub", text, role);

        if (!t.fr) t.fr = nowMs();
        if (!t.as) t.as = name;

        t.st = "wait";
        notify(c, t.by, ref + "bilgi bekleniyor: " + clip(text, 60), t.id);
        msg = "Talep beklemeye al\u0131nd\u0131.";
    }
    else if (act === "done" || act === "rej")
    {
        if (!handler) return fail("Bu i\u015flem i\u00e7in yetkin yok.");
        if (closed) return fail("Talep zaten kapal\u0131.");
        if (act === "rej" && text.length < 2) return fail("Reddetme sebebini yan\u0131t kutusuna yaz.");

        if (text.length >= 2)
        {
            addMsg(t, name, "pub", text, role);

            if (!t.fr) t.fr = nowMs();
        }

        if (!t.as) t.as = name;

        t.st = act;
        t.dn = nowMs();
        t.dby = name;
        addMsg(t, "Sistem", "sys", "Durum: " + STATUS[act].name + " (" + name + ")");
        notify(c, t.by, ref + (act === "done" ? "\u00e7\u00f6z\u00fcld\u00fc. Memnuniyet puan\u0131 verebilirsin." : "reddedildi: " + clip(text, 50)), t.id, act === "done" ? "green" : "red");
        msg = act === "done" ? "Talep \u00e7\u00f6z\u00fcld\u00fc olarak kapat\u0131ld\u0131." : "Talep reddedildi.";
    }
    else if (act === "prio")
    {
        if (!handler) return fail("\u00d6ncelik de\u011fi\u015ftirme yetkin yok.");
        if (closed) return fail("Talep kapal\u0131.");
        if (PRIO_KEYS.indexOf(arg.prio) < 0) return fail("Ge\u00e7ersiz \u00f6ncelik.");

        t.pr = arg.prio;
        addMsg(t, "Sistem", "sys", "\u00d6ncelik: " + PRIO_INFO[t.pr].name + " (" + name + ")");
        msg = "\u00d6ncelik: " + PRIO_INFO[t.pr].name;
    }
    else if (act === "cancel")
    {
        if (!creator) return fail("Sadece talebi a\u00e7an iptal edebilir.");
        if (closed) return fail("Talep zaten kapal\u0131.");

        t.st = "cancel";
        t.dn = nowMs();
        addMsg(t, "Sistem", "sys", name + " talebi iptal etti.");

        if (t.as) notify(c, t.as, ref + "oyuncu taraf\u0131ndan iptal edildi.", t.id);

        msg = "Talep iptal edildi.";
    }
    else if (act === "reopen")
    {
        if (!creator) return fail("Sadece talebi a\u00e7an yeniden a\u00e7abilir.");
        if (t.st !== "done" && t.st !== "rej") return fail("Sadece \u00e7\u00f6z\u00fclen veya reddedilen talepler yeniden a\u00e7\u0131l\u0131r.");
        if (nowMs() - t.dn > CFG.reopenHours * HOUR) return fail("Yeniden a\u00e7ma s\u00fcresi (" + CFG.reopenHours + " saat) dolmu\u015f. Yeni talep a\u00e7.");
        if (t.ro >= CFG.maxReopen) return fail("Bu talep en fazla " + CFG.maxReopen + " kez yeniden a\u00e7\u0131labilir.");
        if (text.length < 2) return fail("Yeniden a\u00e7ma sebebini yan\u0131t kutusuna yaz.");

        addMsg(t, name, "pub", text, "Oyuncu");
        addMsg(t, "Sistem", "sys", name + " talebi yeniden a\u00e7t\u0131.");
        t.st = "open";
        t.ro++;
        t.dn = 0;
        t.rate = 0;

        if (t.as) notify(c, t.as, ref + "yeniden a\u00e7\u0131ld\u0131: " + clip(text, 50), t.id);
        else alertDept(c, TYPES[t.ty].dept, ref + "yeniden a\u00e7\u0131ld\u0131 (" + name + ")");

        msg = "Talep yeniden a\u00e7\u0131ld\u0131.";
    }
    else if (act === "rate")
    {
        if (!creator) return fail("Sadece talebi a\u00e7an puan verebilir.");
        if (t.st !== "done") return fail("Sadece \u00e7\u00f6z\u00fclen talepler puanlan\u0131r.");
        if (t.rate) return fail("Bu talebi zaten puanlad\u0131n.");

        var n = Math.floor(Number(arg.n) || 0);

        if (n < 1 || n > 5) return fail("Puan 1 ile 5 aras\u0131nda olmal\u0131.");

        t.rate = n;
        addMsg(t, "Sistem", "sys", "Memnuniyet puan\u0131: " + n + " / 5");

        if (t.dby) notify(c, t.dby, ref + "memnuniyet puan\u0131 ald\u0131n: " + n + " / 5", t.id);

        msg = "Te\u015fekk\u00fcrler! Puan\u0131n kaydedildi.";
    }
    else
    {
        return fail("Bilinmeyen i\u015flem.");
    }

    t.u = nowMs();
    putTicket(st, t);
    audit(st, name, "Talep #" + t.id + ": " + act);

    return okay(msg, { id: t.id });
}

// ---------------------------------------------------------------- sorgular
function activeSt(s) { return s === "open" || s === "prog" || s === "wait"; }

function isOverdue(t)
{
    if (t.st !== "open") return false;

    var limit = (t.pr === "urgent" ? CFG.slaUrgentHours : CFG.slaOpenHours) * HOUR;

    return nowMs() - t.c > limit;
}

// filt: { by, types (dizi), fq, search, sort, me }
function queryTickets(all, filt)
{
    var out = [];
    var q = lower(filt.search || "");

    for (var i = 0; i < all.length; i++)
    {
        var t = all[i];

        if (filt.by && !isCreator(filt.by, t)) continue;
        if (filt.types && filt.types.indexOf(t.ty) < 0) continue;

        var fq = filt.fq || "act";

        if (fq === "act" && !activeSt(t.st)) continue;
        if (fq === "open" && t.st !== "open") continue;
        if (fq === "wait" && t.st !== "wait") continue;
        if (fq === "closed" && activeSt(t.st)) continue;
        if (fq === "mine" && (isClosedT(t) || lower(t.as) !== lower(filt.me || ""))) continue;

        if (q.length > 0)
        {
            var hay = lower("#" + t.id + " " + ticketTitle(t) + " " + t.by + " " + t.as);

            if (hay.indexOf(q) < 0) continue;
        }

        out.push(t);
    }

    var sort = filt.sort || "prio";

    if (sort === "prio")
    {
        out.sort(function (a, b)
        {
            var d = PRIO_INFO[b.pr].w - PRIO_INFO[a.pr].w;

            return d !== 0 ? d : a.c - b.c;
        });
    }
    else if (sort === "old") out.sort(function (a, b) { return a.c - b.c; });
    else out.sort(function (a, b) { return b.u - a.u; });

    return out;
}

// Yonetilebilir turler (kuyruk filtreleri icin)
function handledTypes(st, name)
{
    var out = [];

    for (var i = 0; i < TYPE_KEYS.length; i++)
    {
        if (canDept(st, name, TYPES[TYPE_KEYS[i]].dept)) out.push(TYPE_KEYS[i]);
    }

    return out;
}

// Departman ozeti: { ty, open, mine, wait, active, overdue }
function deptSummary(all, st, name)
{
    var types = handledTypes(st, name);
    var out = [];

    for (var i = 0; i < types.length; i++)
    {
        var s = { ty: types[i], open: 0, mine: 0, wait: 0, active: 0, overdue: 0 };

        for (var j = 0; j < all.length; j++)
        {
            var t = all[j];

            if (t.ty !== types[i] || !activeSt(t.st)) continue;

            s.active++;

            if (t.st === "open") s.open++;
            if (t.st === "wait") s.wait++;
            if (lower(t.as) === lower(name)) s.mine++;
            if (isOverdue(t)) s.overdue++;
        }

        out.push(s);
    }

    return out;
}

// ---------------------------------------------------------------- Athena Asistan (kural tabanli iceri gorusler)
// Gercek bir yapay zeka degildir; talebi tarayip personeli yonlendiren sezgisel kurallar kullanir.
function insights(all, t)
{
    var out = [];
    var i, n, closed, open;

    if (isOverdue(t)) out.push({ k: "warn", x: "Bu talep " + ago(t.c) + "dir yan\u0131t bekliyor (SLA a\u015f\u0131ld\u0131)." });

    if (t.ty === "report")
    {
        n = 0;
        closed = 0;

        for (i = 0; i < all.length; i++)
        {
            var o = all[i];

            if (o.id === t.id || o.ty !== "report") continue;
            if (lower(o.f.hedef) !== lower(t.f.hedef)) continue;

            n++;

            if (o.st === "done") closed++;
        }

        if (n >= 2) out.push({ k: "warn", x: t.f.hedef + " i\u00e7in " + n + " ba\u015fka \u015fikayet var (" + closed + " \u00e7\u00f6z\u00fcld\u00fc). Tekrarlayan ihlal olabilir." });
        else if (n === 1) out.push({ k: "info", x: t.f.hedef + " i\u00e7in 1 ba\u015fka \u015fikayet kayd\u0131 var." });
        else out.push({ k: "ok", x: t.f.hedef + " i\u00e7in \u00f6nceki \u015fikayet yok." });

        if (!t.f.kanit) out.push({ k: "info", x: "Kan\u0131t eklenmemi\u015f. 'Kan\u0131t iste' \u015fablonunu kullanabilirsin." });
    }
    else if (t.ty === "item")
    {
        if (t.f.kat === "\u00d6zel (\u00fccretli)") out.push({ k: "warn", x: "\u00d6zel (\u00fccretli) efsane: sahiplik ve \u00f6deme do\u011frulamas\u0131n\u0131 yap." });
        if (!t.f.ref) out.push({ k: "info", x: "Referans verilmemi\u015f. G\u00f6rsel/a\u00e7\u0131klama isteyebilirsin." });
        if (t.f.ozellik && t.f.ozellik.length < 50) out.push({ k: "info", x: "\u00d6zellik a\u00e7\u0131klamas\u0131 k\u0131sa. G\u00fc\u00e7 dengesi i\u00e7in ayr\u0131nt\u0131 iste." });
    }
    else if (t.ty === "build")
    {
        if (t.f.boyut === "Devasa") out.push({ k: "warn", x: "Devasa yap\u0131: s\u00fcre ve ekip plan\u0131 yap." });
        if (!t.f.ref) out.push({ k: "info", x: "Referans verilmemi\u015f. G\u00f6rsel/a\u00e7\u0131klama isteyebilirsin." });
        if (t.f.konum) out.push({ k: "ok", x: "Konum: " + t.f.konum + " (Konuma git d\u00fc\u011fmesiyle \u0131\u015f\u0131nlanabilirsin)." });
    }
    else if (t.ty === "support")
    {
        if (t.f.konu === "Ceza itiraz\u0131") out.push({ k: "warn", x: "Ceza itiraz\u0131: ilgili ceza kayd\u0131n\u0131 ve kan\u0131t\u0131 incele." });
        if (t.f.konu === "\u00d6deme / sat\u0131n alma") out.push({ k: "warn", x: "\u00d6deme konusu: oyuncu ad\u0131 ve \u00f6deme kan\u0131t\u0131n\u0131 do\u011frula." });
    }

    open = 0;

    for (i = 0; i < all.length; i++)
    {
        if (all[i].id !== t.id && isCreator(t.by, all[i]) && activeSt(all[i].st)) open++;
    }

    if (open >= 2) out.push({ k: "info", x: t.by + " \u015fu an " + open + " ba\u015fka a\u00e7\u0131k talebe daha sahip." });

    return out;
}

// ---------------------------------------------------------------- istatistik
function ticketStats(all)
{
    var s = { total: all.length, byStatus: {}, byType: {}, avgHours: 0, staff: {}, rateAvg: 0, rateN: 0 };
    var sum = 0, n = 0;
    var i;

    for (i = 0; i < STATUS_KEYS.length; i++) s.byStatus[STATUS_KEYS[i]] = 0;
    for (i = 0; i < TYPE_KEYS.length; i++) s.byType[TYPE_KEYS[i]] = 0;

    for (i = 0; i < all.length; i++)
    {
        var t = all[i];

        s.byStatus[t.st]++;
        s.byType[t.ty]++;

        if (t.st === "done" && t.dn)
        {
            sum += (t.dn - t.c) / HOUR;
            n++;

            var k = lower(t.dby || t.as || "?");

            if (!s.staff[k]) s.staff[k] = { done: 0, rs: 0, rn: 0 };

            s.staff[k].done++;

            if (t.rate)
            {
                s.staff[k].rs += t.rate;
                s.staff[k].rn++;
                s.rateAvg += t.rate;
                s.rateN++;
            }
        }
    }

    s.avgHours = n > 0 ? sum / n : 0;
    s.rateAvg = s.rateN > 0 ? s.rateAvg / s.rateN : 0;

    return s;
}

// ---------------------------------------------------------------- arayuz durumu
var PW = 500;
var PH = 320;

function getView(name)
{
    var v = {
        nav: "home", page: 0, fq: "act", ft: "all", search: "", sort: "prio", tid: 0,
        ntype: "", form: {}, rep: "", tpl: 0, asg: 0, atab: "roles", rolename: "", roleidx: 0, apage: 0
    };
    var raw = mappet.get("ath.v." + name);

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

function setView(name, v) { mappet.set("ath.v." + name, JSON.stringify(v)); }

// ---------------------------------------------------------------- arayuz parcalari
// Renkli etiket (rozet). w verilirse satir icinde sabit genislik alir.
function chip(b, text, rgb, w)
{
    var l = b.label(text).h(12).color(0xffffff).background(C(0xff, rgb)).labelAnchor(0.5, 0.5);

    if (w) l.w(w);

    return l;
}

function head(col, text, sub)
{
    col.label(text).h(14).color(TH.gold);

    if (sub) col.label(sub).h(10).color(TH.mute);
}

function pager(col, page, pages, total)
{
    var pg = col.row(4);

    pg.getCurrent().h(16);
    pg.button("<").id("prev").w(30).h(16).background(0x37474f);
    pg.label("Sayfa " + (page + 1) + " / " + pages + "   \u2022   " + total + " kay\u0131t").h(16).color(TH.mute).labelAnchor(0.5, 0.5);
    pg.button(">").id("next").w(30).h(16).background(0x37474f);
}

function emptyNote(col, text)
{
    col.label(text).h(40).color(TH.dim).labelAnchor(0.5, 0.5);
}

// Filtre rozet satiri: prefix.<anahtar> kimlikli dugmeler
function chipRow(col, prefix, keys, names, active, rgb)
{
    var row = col.row(3);

    row.getCurrent().h(16);

    for (var i = 0; i < keys.length; i++)
    {
        row.button(names[i]).id(prefix + keys[i]).h(16).background(active === keys[i] ? rgb : 0x1a2447);
    }
}

function statCard(row, big, caption, rgb)
{
    var cc = row.column(1);

    cc.getCurrent().h(40);
    cc.label(String(big)).h(24).color(rgb).background(C(0xff, TH.panel2)).labelAnchor(0.5, 0.5);
    cc.label(caption).h(14).color(TH.mute).background(C(0xff, TH.panel)).labelAnchor(0.5, 0.5);
}

function page(list, v)
{
    var pages = Math.max(1, Math.ceil(list.length / CFG.perPage));

    v.page = clamp(v.page, 0, pages - 1);

    return { from: v.page * CFG.perPage, to: Math.min(list.length, v.page * CFG.perPage + CFG.perPage), pages: pages };
}

// Talep satiri (liste)
function ticketRow(col, t, mode)
{
    var ty = TYPES[t.ty];
    var row = col.row(5);

    row.getCurrent().h(30);

    var c1 = row.column(2);

    c1.getCurrent().w(50);
    chip(c1, ty.short, ty.color);
    chip(c1, PRIO_INFO[t.pr].name, PRIO_INFO[t.pr].color);

    var info = row.column(1);
    var sub = "#" + t.id + " \u2022 " + (mode === "queue" ? t.by + " \u2022 " : "") + ago(t.u) + (t.as ? " \u2022 " + t.as : "");

    info.label(clip(safe(ticketTitle(t)), 34)).h(12).color(0xffffff);
    info.label(clip(safe(sub), 34)).h(10).color(isOverdue(t) ? TH.bad : TH.mute);

    chip(row, STATUS[t.st].name, STATUS[t.st].color, 66);
    row.button("A\u00e7").id("open." + t.id).w(30).h(30).background(0x1d4ed8);
}

// ---------------------------------------------------------------- ana cizim
function render(c, p)
{
    var st = states(c);
    var name = String(p.getName());
    var v = getView(name);
    var all = allTickets(st);
    var staff = isStaff(st, name);
    var admin = isAdminOf(st, name);
    var unread = unreadCount(st, name);
    var types = handledTypes(st, name);
    var queueOpen = 0;
    var i;

    for (i = 0; i < all.length; i++)
    {
        if (all[i].st === "open" && types.indexOf(all[i].ty) >= 0) queueOpen++;
    }

    if (v.nav === "queue" && !staff) v.nav = "home";
    if (v.nav === "admin" && !admin) v.nav = "home";

    var nav = [
        { id: "home", n: "Ana Sayfa" },
        { id: "new", n: "Yeni Talep" },
        { id: "mine", n: "Taleplerim" },
        { id: "inbox", n: "Bildirimler" + (unread > 0 ? " (" + unread + ")" : "") }
    ];

    if (staff) nav.push({ id: "queue", n: "Kuyruk" + (queueOpen > 0 ? " (" + queueOpen + ")" : "") });
    if (admin) nav.push({ id: "admin", n: "Y\u00f6netim" });

    var ui = mappet.createUI(c, "athenaHandler").background();

    // --- arka plan
    var g = ui.graphics().rxy(0.5, 0.5).wh(PW, PH).anchor(0.5);

    g.shadow(4, 4, PW - 8, PH - 8, C(0xaa, 0x000000), C(0x00, 0x000000), 10);
    g.rect(0, 0, PW, PH, C(0xf6, TH.bg));
    g.gradient(0, 0, PW, 30, C(0xff, 0x1b2a5e), C(0xf6, TH.bg));
    g.rect(0, 30, PW, 1, C(0xff, TH.gold));
    g.rect(0, 0, 3, PH, C(0xff, TH.gold));
    g.rect(6, 36, 116, PH - 60, C(0x88, 0x000000));
    g.rect(6, 36, 116, 1, C(0x99, TH.gold));
    g.rect(126, 36, PW - 132, PH - 60, C(0x55, 0x000000));
    g.rect(126, 36, PW - 132, 1, C(0x99, TH.gold));
    g.rect(8, PH - 20, PW - 16, 1, C(0x44, TH.gold));
    g.text("ATHENA", 14, 11, TH.gold);
    g.text("RP MERKEZ\u0130", 58, 11, 0xffffff);

    var tags = roleTags(st, name);
    var tagText = "";

    for (i = 0; i < tags.length; i++) tagText += (i > 0 ? " \u2022 " : "") + ROLE_INFO[tags[i]].name;

    g.text(name, PW - 12, 5, 0xffffff, 1, 0);
    g.text(tagText.length > 0 ? tagText : "Oyuncu", PW - 12, 16, tagText.length > 0 ? TH.gold : TH.dim, 1, 0);
    g.text("Athena Roleplay  \u2022  Code-Man RP", 14, PH - 14, TH.dim);
    g.text("A\u015fama 1", PW - 12, PH - 14, TH.dim, 1, 0);

    // --- kenar cubugu
    var side = ui.column(3);

    side.getCurrent().rx(0.5, -PW / 2 + 10).ry(0.5, -PH / 2 + 42).wh(112, PH - 94);

    for (i = 0; i < nav.length; i++)
    {
        side.button(nav[i].n).id("nav." + nav[i].id).h(22).background(v.nav === nav[i].id ? TH.goldDark : 0x1a2447);
    }

    ui.button("Kapat").id("close").rx(0.5, -PW / 2 + 10).ry(0.5, PH / 2 - 44).wh(112, 20).background(0x3a3a4a);

    // --- icerik
    var col = ui.column(4, 6);

    col.getCurrent().scroll().rx(0.5, 59).ry(0.5, -PH / 2 + 40).wh(PW - 134, PH - 64).anchor(0.5, 0);

    if (v.nav === "new") newView(col, c, p, st, v, name);
    else if (v.nav === "mine") mineView(col, c, v, all, name);
    else if (v.nav === "inbox") inboxView(col, v, st, name);
    else if (v.nav === "queue") queueView(col, c, v, all, st, name, types);
    else if (v.nav === "admin") adminView(col, c, v, all, st, name);
    else homeView(col, st, v, all, name, unread);

    setView(name, v);
    p.openUI(ui);
}

// ---------------------------------------------------------------- ana sayfa
function homeView(col, st, v, all, name, unread)
{
    var tags = roleTags(st, name);
    var mine = queryTickets(all, { by: name, fq: "all" });
    var act = 0, wait = 0, done = 0;
    var i;

    for (i = 0; i < mine.length; i++)
    {
        if (activeSt(mine[i].st)) act++;
        if (mine[i].st === "wait") wait++;
        if (mine[i].st === "done") done++;
    }

    col.label("Ho\u015f geldin, " + name + "!").h(16).color(TH.gold);

    var tr = col.row(4);

    tr.getCurrent().h(14);

    if (tags.length === 0) chip(tr, "Oyuncu", TH.dim, 80);

    for (i = 0; i < tags.length; i++) chip(tr, ROLE_INFO[tags[i]].name, ROLE_INFO[tags[i]].color, Math.min(96, Math.floor(340 / tags.length)));

    var cards = col.row(6);

    cards.getCurrent().h(40);
    statCard(cards, act, "Aktif talep", TH.info);
    statCard(cards, wait, "Yan\u0131t bekleyen", wait > 0 ? TH.warn : TH.dim);
    statCard(cards, unread, "Yeni bildirim", unread > 0 ? TH.gold : TH.dim);
    statCard(cards, done, "\u00c7\u00f6z\u00fclen", TH.ok);

    if (wait > 0)
    {
        col.text("Baz\u0131 taleplerin senden bilgi bekliyor. Taleplerim sekmesinden yan\u0131tlayabilirsin.").h(20).color(TH.warn, false);
    }

    // personel panosu
    var sum = deptSummary(all, st, name);

    if (sum.length > 0)
    {
        col.label("Personel Panosu").h(14).color(TH.gold);

        for (i = 0; i < sum.length; i++)
        {
            var s = sum[i];
            var ty = TYPES[s.ty];
            var row = col.row(5);

            row.getCurrent().h(20);
            chip(row, ty.short, ty.color, 56);
            row.label("A\u00e7\u0131k " + s.open + " \u2022 Bende " + s.mine + " \u2022 Bekl. " + s.wait).h(20).color(TH.text).labelAnchor(0, 0.5);

            if (s.overdue > 0) chip(row, "SLA " + s.overdue, TH.bad, 46);

            row.button("Kuyruk").id("go." + s.ty).w(50).h(20).background(0x1d4ed8);
        }
    }

    // son bildirimler
    var inbox = inboxOf(st, name);

    col.label("Son Bildirimler").h(14).color(TH.gold);

    if (inbox.length === 0) emptyNote(col, "Hen\u00fcz bildirimin yok.");

    for (i = 0; i < Math.min(3, inbox.length); i++)
    {
        col.label((inbox[i].s ? "  " : "\u2022 ") + clip(safe(inbox[i].x), 50) + " (" + ago(inbox[i].t) + ")").h(12).color(inbox[i].s ? TH.mute : TH.gold);
    }
}

// ---------------------------------------------------------------- yeni talep
function newView(col, c, p, st, v, name)
{
    var i;

    if (!v.ntype || !TYPES[v.ntype])
    {
        head(col, "Yeni Talep", "Ne t\u00fcr bir talep a\u00e7mak istiyorsun?");

        for (i = 0; i < TYPE_KEYS.length; i++)
        {
            var ty = TYPES[TYPE_KEYS[i]];
            var row = col.row(6);

            row.getCurrent().h(40);

            var info = row.column(1);

            info.label(ty.name).h(12).color(ty.color);
            info.text(ty.desc).h(26).color(TH.mute, false);

            row.button("Se\u00e7").id("ntype." + TYPE_KEYS[i]).w(48).h(40).background(0x1d4ed8);
        }

        return;
    }

    var tdef = TYPES[v.ntype];
    var top = col.row(4);

    top.getCurrent().h(18);
    top.button("Geri").id("nback").w(44).h(18).background(0x3a3a4a);
    top.label(tdef.name).h(18).color(tdef.color).labelAnchor(0, 0.5);

    var cd = Math.ceil((CFG.cooldownSec * 1000 - (nowMs() - st.getNumber("athena.cd." + lower(name)))) / 1000);

    if (cd > 0) col.label("Bekleme s\u00fcresi: " + cd + " sn sonra g\u00f6nderebilirsin.").h(10).color(TH.warn);

    for (i = 0; i < tdef.fields.length; i++)
    {
        var fd = tdef.fields[i];
        var val = v.form[fd.k];

        col.label(fd.l + (fd.req ? " *" : "")).h(10).color(TH.mute);

        if (fd.t === "text")
        {
            col.textbox(val === undefined ? "" : String(val)).id("f." + fd.k).h(16);
        }
        else if (fd.t === "area")
        {
            col.textarea(val === undefined ? "" : String(val)).id("f." + fd.k).h(46);
        }
        else if (fd.t === "pick")
        {
            var idx = clamp(Math.floor(Number(val) || 0), 0, fd.o.length - 1);

            col.button(fd.o[idx] + "   (de\u011fi\u015ftir)").id("fp." + fd.k).h(16).background(0x1a2447);
        }
        else if (fd.t === "player")
        {
            var pr = col.row(4);

            pr.getCurrent().h(16);
            pr.textbox(val === undefined ? "" : String(val)).id("f." + fd.k).h(16);
            pr.button("Oyuncu se\u00e7").id("fplayer." + fd.k).w(72).h(16).background(0x1a2447);
        }
        else if (fd.t === "coords")
        {
            var cr = col.row(4);

            cr.getCurrent().h(16);
            cr.textbox(val === undefined ? "" : String(val)).id("f." + fd.k).h(16).tooltip("\u00d6rnek: 120 64 -300");
            cr.button("Konumum").id("fcoords." + fd.k).w(64).h(16).background(0x1a2447);
        }
    }

    var br = col.row(4);

    br.getCurrent().h(22);
    br.button("Talebi G\u00f6nder").id("fsubmit").h(22).background(0x00a152);
    br.button("Vazge\u00e7").id("nback2").w(70).h(22).background(0x455a64);
}

// ---------------------------------------------------------------- taleplerim
function mineView(col, c, v, all, name)
{
    if (v.tid) { detailView(col, c, v, all, name); return; }

    head(col, "Taleplerim", "A\u00e7t\u0131\u011f\u0131n t\u00fcm talepler ve durumlar\u0131");
    chipRow(col, "fq.", ["act", "closed", "all"], ["Aktif", "Biten", "Hepsi"], v.fq, TH.goldDark);

    var list = queryTickets(all, { by: name, fq: v.fq, sort: "new" });
    var pg = page(list, v);

    if (list.length === 0) emptyNote(col, "G\u00f6sterilecek talep yok.");

    for (var i = pg.from; i < pg.to; i++) ticketRow(col, list[i], "mine");

    pager(col, v.page, pg.pages, list.length);
}

// ---------------------------------------------------------------- kuyruk (personel)
var SORT_NAMES = { prio: "\u00d6ncelik", "new": "G\u00fcncel", old: "Eski" };
var SORT_NEXT = { prio: "new", "new": "old", old: "prio" };

function queueView(col, c, v, all, st, name, types)
{
    if (v.tid) { detailView(col, c, v, all, name); return; }

    head(col, "Talep Kuyru\u011fu", "Sorumlu oldu\u011fun departmanlar\u0131n talepleri");
    chipRow(col, "fq.", ["act", "open", "mine", "wait", "closed", "all"], ["Aktif", "A\u00e7\u0131k", "Bende", "Bekleyen", "Biten", "Hepsi"], v.fq, TH.goldDark);

    var tk = ["all"];
    var tn = ["Hepsi"];
    var i;

    for (i = 0; i < types.length; i++)
    {
        tk.push(types[i]);
        tn.push(TYPES[types[i]].short);
    }

    chipRow(col, "ft.", tk, tn, v.ft, 0x0f766e);

    var bar = col.row(4);

    bar.getCurrent().h(16);
    bar.textbox(v.search).id("search").h(16).tooltip("Talep no, ba\u015fl\u0131k veya oyuncu ad\u0131");
    bar.button("Ara").id("do_search").w(36).h(16).background(0x00796b);
    bar.button("S\u0131f\u0131rla").id("clear").w(48).h(16).background(0x455a64);
    bar.button("S\u0131ra: " + SORT_NAMES[v.sort]).id("sort").w(82).h(16).background(0x37474f);

    var filtTypes = v.ft === "all" ? types : [v.ft];
    var list = queryTickets(all, { types: filtTypes, fq: v.fq, search: v.search, sort: v.sort, me: name });
    var pg = page(list, v);

    if (list.length === 0) emptyNote(col, "Bu filtrede talep yok.");

    for (i = pg.from; i < pg.to; i++) ticketRow(col, list[i], "queue");

    pager(col, v.page, pg.pages, list.length);
}

// ---------------------------------------------------------------- talep detayi
function detailView(col, c, v, all, name)
{
    var st = states(c);
    var t = findTicket(all, v.tid);
    var i;

    if (!t) { v.tid = 0; emptyNote(col, "Talep bulunamad\u0131."); return; }

    // yetki kontrolu arayuzde de yapilir (asil kontrol ticketAct icindedir)
    if (!canView(st, name, t))
    {
        v.tid = 0;
        emptyNote(col, "Bu talebe eri\u015fimin yok.");

        return;
    }

    var handler = canHandle(st, name, t);
    var creator = isCreator(name, t);
    var closed = isClosedT(t);
    var ty = TYPES[t.ty];
    var top = col.row(4);

    top.getCurrent().h(18);
    top.button("Geri").id("back").w(44).h(18).background(0x3a3a4a);
    top.label(clip(safe(ticketTitle(t)), 34)).h(18).color(TH.gold).labelAnchor(0, 0.5);
    chip(top, STATUS[t.st].name, STATUS[t.st].color, 70);

    var meta = col.row(4);

    meta.getCurrent().h(12);
    meta.label("#" + t.id + " \u2022 " + ty.short + " \u2022 " + safe(t.by) + " \u2022 " + ago(t.c)).h(12).color(TH.mute).labelAnchor(0, 0.5);
    chip(meta, PRIO_INFO[t.pr].name, PRIO_INFO[t.pr].color, 54);

    col.label(ty.name + (t.as ? " \u2022 Atanan: " + safe(t.as) : " \u2022 Hen\u00fcz atanmad\u0131")).h(10).color(TH.mute);

    // alanlar
    var ft = "";

    for (i = 0; i < ty.fields.length; i++)
    {
        var fd = ty.fields[i];
        var fv = t.f[fd.k];

        if (fv === undefined || fv === "") continue;

        ft += fd.l + ": " + safe(fv) + "\n";
    }

    ft = ft.replace(/\n$/, "");
    col.text(ft).h(textHeight(ft, 330)).color(TH.text, false);

    // Athena Asistan (yalnizca isleyiciler)
    if (handler)
    {
        var ins = insights(all, t);

        if (ins.length > 0)
        {
            col.label("Athena Asistan  (kural tabanl\u0131 \u00f6neriler)").h(12).color(TH.teal);

            for (i = 0; i < ins.length; i++)
            {
                var ic = ins[i].k === "warn" ? TH.warn : (ins[i].k === "ok" ? TH.ok : TH.mute);

                col.text("\u2022 " + safe(ins[i].x)).h(textHeight(ins[i].x, 320)).color(ic, false);
            }
        }
    }

    // konusma
    col.label("Konu\u015fma").h(12).color(TH.gold);

    var shown = 0;

    for (i = 0; i < t.m.length; i++)
    {
        var m = t.m[i];

        if (m.k === "int" && !handler) continue;

        var mc = m.k === "sys" ? TH.dim : (m.k === "int" ? TH.violet : (m.r === "Oyuncu" ? TH.text : TH.gold));
        var who = m.k === "sys" ? "Sistem" : (m.k === "int" ? "Dahili not  \u2022  " + safe(m.a) : safe(m.a) + (m.r ? "  \u2022  " + m.r : ""));

        col.label(who + "   " + ago(m.t)).h(10).color(mc);
        col.text(safe(m.x)).h(textHeight(m.x, 330)).color(m.k === "sys" ? TH.dim : TH.text, false);
        shown++;
    }

    if (shown === 0) emptyNote(col, "Hen\u00fcz mesaj yok.");

    // yanit kutusu
    var canWrite = !closed || (creator && (t.st === "done" || t.st === "rej"));

    if (canWrite)
    {
        col.label(closed ? "Yeniden a\u00e7ma sebebi" : "Yan\u0131t\u0131n").h(10).color(TH.mute);
        col.textarea(v.rep).id("rep").h(44);
    }

    if (handler && !closed)
    {
        var tpls = TEMPLATES[ty.dept] || TEMPLATES.admin;
        var ti = clamp(Math.floor(Number(v.tpl) || 0), 0, tpls.length - 1);
        var tr = col.row(4);

        tr.getCurrent().h(16);
        tr.button("\u015eablon: " + tpls[ti].n).id("t.tplnext").h(16).background(0x1a2447);
        tr.button("\u015eablonu Yaz").id("t.tplfill").w(78).h(16).background(0x0f766e);
    }

    if (!closed && canWrite)
    {
        var rr = col.row(4);

        rr.getCurrent().h(20);
        rr.button("Yan\u0131tla").id("t.reply").h(20).background(0x00a152);

        if (handler) rr.button("Dahili Not").id("t.note").w(80).h(20).background(0x6d28d9);
    }

    // isleyici eylemleri
    if (handler && !closed)
    {
        var staff = deptStaff(st, ty.dept);
        var ai = clamp(Math.floor(Number(v.asg) || 0), 0, Math.max(0, staff.length - 1));
        var r1 = col.row(4);

        r1.getCurrent().h(18);

        if (!t.as || (lower(t.as) !== lower(name))) r1.button("\u00dcstlen").id("t.claim").h(18).background(0x1d4ed8);

        r1.button("Beklet").id("t.wait").h(18).background(0x7c3aed);
        r1.button("\u00c7\u00f6z").id("t.done").h(18).background(0x16a34a);
        r1.button("Reddet").id("t.rej").h(18).background(0xdc2626);

        var r2 = col.row(4);

        r2.getCurrent().h(18);
        r2.button("\u00d6ncelik: " + PRIO_INFO[t.pr].name).id("t.prio").h(18).background(0x37474f);

        if (staff.length > 0)
        {
            r2.button("Devret: " + clip(staff[ai], 12)).id("t.asgnext").h(18).background(0x1a2447);
            r2.button("Devret").id("t.asgdo").w(52).h(18).background(0x1d4ed8);
        }

        if (t.ty === "build" && t.f.konum) col.button("Konuma Git  (" + safe(t.f.konum) + ")").id("t.tp").h(18).background(0x0f766e);
    }

    // oyuncu eylemleri
    if (creator && !closed) col.button("Talebi \u0130ptal Et").id("t.cancel").h(18).background(0x8a3a2a);

    if (creator && (t.st === "done" || t.st === "rej"))
    {
        var left = CFG.reopenHours * HOUR - (nowMs() - t.dn);

        if (left > 0 && t.ro < CFG.maxReopen) col.button("Yeniden A\u00e7  (sebebi yukar\u0131 yaz)").id("t.reopen").h(18).background(0x1d4ed8);
    }

    if (creator && t.st === "done")
    {
        if (t.rate)
        {
            col.label("Memnuniyet puan\u0131n: " + t.rate + " / 5").h(12).color(TH.gold);
        }
        else
        {
            col.label("Memnuniyet puan\u0131 ver").h(10).color(TH.mute);

            var rt = col.row(3);

            rt.getCurrent().h(18);

            for (i = 1; i <= 5; i++) rt.button(String(i)).id("t.rate." + i).h(18).background(0x1a2447);
        }
    }
}

// ---------------------------------------------------------------- bildirimler
function inboxView(col, v, st, name)
{
    var list = inboxOf(st, name);
    var pg = page(list, v);
    var i;

    head(col, "Bildirimler", "Taleplerinle ilgili geli\u015fmeler");

    var tr = col.row(4);

    tr.getCurrent().h(16);
    tr.button("T\u00fcm\u00fcn\u00fc Okundu Yap").id("n.readall").h(16).background(0x0f766e);
    tr.button("Temizle").id("n.clear").w(60).h(16).background(0x8a3a2a);

    if (list.length === 0) emptyNote(col, "Bildirim kutun bo\u015f.");

    for (i = pg.from; i < pg.to; i++)
    {
        var n = list[i];
        var row = col.row(5);

        row.getCurrent().h(24);
        row.label((n.s ? "" : "\u2022 ") + clip(safe(n.x), 44)).h(12).color(n.s ? TH.mute : TH.gold).labelAnchor(0, 0.5);
        row.label(ago(n.t)).w(40).h(24).color(TH.dim).labelAnchor(0.5, 0.5);

        if (n.r) row.button("A\u00e7").id("n.open." + n.d).w(34).h(24).background(0x1d4ed8);
        else row.button("Oku").id("n.read." + n.d).w(34).h(24).background(0x37474f);
    }

    pager(col, v.page, pg.pages, list.length);
}

// ---------------------------------------------------------------- yonetim
function adminView(col, c, v, all, st, name)
{
    head(col, "Y\u00f6netim", "Roller, g\u00fcnl\u00fck ve istatistikler");

    var tabs = col.row(3);

    tabs.getCurrent().h(16);

    var keys = ["roles", "log", "stats"];
    var names = ["Roller", "G\u00fcnl\u00fck", "\u0130statistik"];

    for (var i = 0; i < keys.length; i++)
    {
        tabs.button(names[i]).id("a.tab." + keys[i]).h(16).background(v.atab === keys[i] ? TH.goldDark : 0x1a2447);
    }

    if (v.atab === "log") adminLog(col, v, st);
    else if (v.atab === "stats") adminStats(col, all);
    else adminRoles(col, v, st);
}

function adminRoles(col, v, st)
{
    var ridx = clamp(Math.floor(Number(v.roleidx) || 0), 0, ROLE_KEYS.length - 1);

    col.label("Rol ver: oyuncu ad\u0131n\u0131 yaz, rol\u00fc se\u00e7, Ekle'ye bas").h(10).color(TH.mute);

    var ar = col.row(4);

    ar.getCurrent().h(16);
    ar.textbox(v.rolename).id("rname").h(16).tooltip("Oyuncu ad\u0131 (\u00e7evrimd\u0131\u015f\u0131 olabilir)");
    ar.button(ROLE_INFO[ROLE_KEYS[ridx]].name).id("a.rolecycle").w(104).h(16).background(0x1a2447);
    ar.button("Ekle").id("a.role_add").w(40).h(16).background(0x00a152);

    var m = rolesMap(st);
    var rows = [];
    var n, k;

    for (n in m)
    {
        for (k = 0; k < m[n].length; k++) rows.push({ n: n, r: m[n][k] });
    }

    rows.sort(function (a, b) { return a.n < b.n ? -1 : (a.n > b.n ? 1 : 0); });

    var per = 6;
    var pages = Math.max(1, Math.ceil(rows.length / per));

    v.apage = clamp(v.apage, 0, pages - 1);

    col.label("Atanm\u0131\u015f roller (" + rows.length + ")").h(12).color(TH.gold);

    for (k = 0; k < CFG.owners.length; k++)
    {
        var orow = col.row(5);

        orow.getCurrent().h(16);
        orow.label(safe(CFG.owners[k])).h(16).color(TH.text).labelAnchor(0, 0.5);
        chip(orow, "Sunucu sahibi", TH.gold, 96);
        orow.label("sabit").w(50).h(16).color(TH.dim).labelAnchor(0.5, 0.5);
    }

    if (rows.length === 0) emptyNote(col, "Hen\u00fcz rol atanmam\u0131\u015f.");

    for (k = v.apage * per; k < Math.min(rows.length, v.apage * per + per); k++)
    {
        var row = col.row(5);

        row.getCurrent().h(16);
        row.label(safe(rows[k].n)).h(16).color(TH.text).labelAnchor(0, 0.5);
        chip(row, ROLE_INFO[rows[k].r].name, ROLE_INFO[rows[k].r].color, 96);
        row.button("\u00c7\u0131kar").id("a.rm." + rows[k].r + "." + rows[k].n).w(50).h(16).background(0x8a3a2a);
    }

    var pg = col.row(4);

    pg.getCurrent().h(16);
    pg.button("<").id("a.prev").w(30).h(16).background(0x37474f);
    pg.label("Sayfa " + (v.apage + 1) + " / " + pages).h(16).color(TH.mute).labelAnchor(0.5, 0.5);
    pg.button(">").id("a.next").w(30).h(16).background(0x37474f);
}

function adminLog(col, v, st)
{
    var log = readJson(st, "athena.log", []);
    var per = 12;
    var pages = Math.max(1, Math.ceil(log.length / per));

    v.apage = clamp(v.apage, 0, pages - 1);

    col.label("Denetim g\u00fcnl\u00fc\u011f\u00fc (" + log.length + " kay\u0131t)").h(12).color(TH.gold);

    if (log.length === 0) emptyNote(col, "G\u00fcnl\u00fck bo\u015f.");

    for (var i = v.apage * per; i < Math.min(log.length, v.apage * per + per); i++)
    {
        col.label(clip(ago(log[i].t) + " \u2022 " + safe(log[i].a) + " \u2022 " + safe(log[i].x), 60)).h(11).color(TH.mute);
    }

    var pg = col.row(4);

    pg.getCurrent().h(16);
    pg.button("<").id("a.prev").w(30).h(16).background(0x37474f);
    pg.label("Sayfa " + (v.apage + 1) + " / " + pages).h(16).color(TH.mute).labelAnchor(0.5, 0.5);
    pg.button(">").id("a.next").w(30).h(16).background(0x37474f);
}

function adminStats(col, all)
{
    var s = ticketStats(all);
    var i;
    var cards = col.row(6);

    cards.getCurrent().h(40);
    statCard(cards, s.total, "Toplam talep", TH.info);
    statCard(cards, s.byStatus.open + s.byStatus.prog + s.byStatus.wait, "Aktif", TH.warn);
    statCard(cards, s.byStatus.done, "\u00c7\u00f6z\u00fclen", TH.ok);
    statCard(cards, s.rateN > 0 ? (Math.round(s.rateAvg * 10) / 10) : "-", "Memnuniyet", TH.gold);

    var line = "T\u00fcrler: ";

    for (i = 0; i < TYPE_KEYS.length; i++) line += TYPES[TYPE_KEYS[i]].short + " " + s.byType[TYPE_KEYS[i]] + (i < TYPE_KEYS.length - 1 ? " \u2022 " : "");

    col.label(line).h(12).color(TH.text);
    col.label("Ortalama \u00e7\u00f6z\u00fcm s\u00fcresi: " + (s.avgHours > 0 ? (Math.round(s.avgHours * 10) / 10) + " saat" : "-")).h(12).color(TH.text);

    col.label("Personel performans\u0131 (\u00e7\u00f6z\u00fclen talep)").h(14).color(TH.gold);

    var list = [];

    for (var k in s.staff) list.push({ n: k, d: s.staff[k].done, r: s.staff[k].rn > 0 ? s.staff[k].rs / s.staff[k].rn : 0, rn: s.staff[k].rn });

    list.sort(function (a, b) { return b.d - a.d; });

    if (list.length === 0) emptyNote(col, "Hen\u00fcz \u00e7\u00f6z\u00fclm\u00fc\u015f talep yok.");

    for (i = 0; i < Math.min(8, list.length); i++)
    {
        col.label((i + 1) + ". " + safe(list[i].n) + "   " + list[i].d + " \u00e7\u00f6z\u00fcm" + (list[i].rn > 0 ? "   \u2022   puan " + (Math.round(list[i].r * 10) / 10) : "")).h(12).color(i === 0 ? TH.gold : TH.text);
    }
}

// ---------------------------------------------------------------- olay yoneticisi
function findField(type, k)
{
    var fs = TYPES[type].fields;

    for (var i = 0; i < fs.length; i++)
    {
        if (fs[i].k === k) return fs[i];
    }

    return null;
}

function athenaHandler(c)
{
    var p = c.getSubject();

    try
    {
        handlerImpl(c, p);
    }
    catch (err)
    {
        try
        {
            var line = (err && err.lineNumber !== undefined) ? " (sat\u0131r " + err.lineNumber + ")" : "";

            p.send(mappet.style("red") + "[Athena hatas\u0131] " + mappet.style("reset") + String(err && err.message ? err.message : err) + line);
        }
        catch (e2) {}
    }
}

function handlerImpl(c, p)
{
    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var st = states(c);
    var name = String(p.getName());
    var last = String(ctx.getLast());
    var data = ctx.getData();
    var v = getView(name);
    var redraw = true;
    var i, r;

    // yazilan metinleri taslaga isle (yeniden cizimde kaybolmasin)
    if (data.has("rep")) v.rep = String(data.getString("rep"));
    if (data.has("search")) v.search = String(data.getString("search"));
    if (data.has("rname")) v.rolename = String(data.getString("rname"));

    if (v.ntype && TYPES[v.ntype])
    {
        var fs = TYPES[v.ntype].fields;

        for (i = 0; i < fs.length; i++)
        {
            if (fs[i].t !== "pick" && data.has("f." + fs[i].k)) v.form[fs[i].k] = String(data.getString("f." + fs[i].k));
        }
    }

    // ----- gezinme
    if (last.indexOf("nav.") === 0)
    {
        v.nav = last.substring(4);
        v.page = 0;
        v.apage = 0;
        v.tid = 0;
        v.rep = "";
    }
    else if (last === "close")
    {
        setView(name, v);
        p.closeUI();

        return;
    }
    else if (last.indexOf("go.") === 0)
    {
        var gt = last.substring(3);

        if (TYPES[gt] && canDept(st, name, TYPES[gt].dept))
        {
            v.nav = "queue";
            v.ft = gt;
            v.fq = "act";
            v.page = 0;
            v.tid = 0;
        }
    }
    else if (last.indexOf("open.") === 0)
    {
        v.tid = parseInt(last.substring(5), 10) || 0;
        v.rep = "";
        v.tpl = 0;
        v.asg = 0;
    }
    else if (last === "back")
    {
        v.tid = 0;
        v.rep = "";
    }
    else if (last.indexOf("fq.") === 0)
    {
        v.fq = last.substring(3);
        v.page = 0;
    }
    else if (last.indexOf("ft.") === 0)
    {
        v.ft = last.substring(3);
        v.page = 0;
    }
    else if (last === "search")
    {
        redraw = false;
    }
    else if (last === "do_search")
    {
        v.page = 0;
    }
    else if (last === "clear")
    {
        v.search = "";
        v.page = 0;
    }
    else if (last === "sort")
    {
        v.sort = SORT_NEXT[v.sort] || "prio";
        v.page = 0;
    }
    else if (last === "prev")
    {
        v.page = Math.max(0, v.page - 1);
    }
    else if (last === "next")
    {
        v.page = v.page + 1;
    }

    // ----- yeni talep formu
    else if (last.indexOf("ntype.") === 0)
    {
        var nt = last.substring(6);

        if (TYPES[nt])
        {
            v.ntype = nt;
            v.form = {};
        }
    }
    else if (last === "nback" || last === "nback2")
    {
        v.ntype = "";
        v.form = {};
    }
    else if (last.indexOf("f.") === 0)
    {
        redraw = false;
    }
    else if (last.indexOf("fp.") === 0)
    {
        var pf = v.ntype ? findField(v.ntype, last.substring(3)) : null;

        if (pf && pf.t === "pick") v.form[pf.k] = ((Math.floor(Number(v.form[pf.k]) || 0)) + 1) % pf.o.length;
    }
    else if (last.indexOf("fplayer.") === 0)
    {
        var plk = last.substring(8);
        var names = [];
        var pl = playersOf(c);

        for (i = 0; i < pl.length; i++)
        {
            if (lower(pl[i].getName()) !== lower(name)) names.push(String(pl[i].getName()));
        }

        if (names.length === 0)
        {
            bad(p, "\u00c7evrimi\u00e7i ba\u015fka oyuncu yok. Ad\u0131 elle yazabilirsin.");
        }
        else
        {
            var cur = -1;

            for (i = 0; i < names.length; i++)
            {
                if (lower(names[i]) === lower(v.form[plk] || "")) cur = i;
            }

            v.form[plk] = names[(cur + 1) % names.length];
        }
    }
    else if (last.indexOf("fcoords.") === 0)
    {
        var pos = p.getPosition();

        v.form[last.substring(8)] = Math.floor(pos.x) + " " + Math.floor(pos.y) + " " + Math.floor(pos.z);
    }
    else if (last === "fsubmit")
    {
        r = createTicket(c, p, v.ntype, v.form);

        if (r.ok)
        {
            good(p, r.msg);
            v.ntype = "";
            v.form = {};
            v.nav = "mine";
            v.fq = "act";
            v.page = 0;
            v.tid = r.id;
        }
        else
        {
            bad(p, r.msg);
        }
    }

    // ----- talep islemleri
    else if (last.indexOf("t.") === 0 && v.tid)
    {
        ticketCommand(c, p, st, name, v, last.substring(2));
    }

    // ----- bildirimler
    else if (last === "n.readall" || last === "n.clear" || last.indexOf("n.read.") === 0 || last.indexOf("n.open.") === 0)
    {
        inboxCommand(c, p, st, name, v, last);
    }

    // ----- yonetim
    else if (last.indexOf("a.") === 0)
    {
        adminCommand(c, p, st, name, v, last);
    }
    else
    {
        redraw = false;
    }

    setView(name, v);

    if (redraw) render(c, p);
}

// ---------------------------------------------------------------- talep komutlari
function ticketCommand(c, p, st, name, v, act)
{
    var t = getTicket(st, v.tid);

    if (!t)
    {
        bad(p, "Talep bulunamad\u0131.");
        v.tid = 0;

        return;
    }

    var dept = TYPES[t.ty].dept;
    var tpls = TEMPLATES[dept] || TEMPLATES.admin;
    var staff = deptStaff(st, dept);
    var r;

    if (act === "tplnext")
    {
        v.tpl = ((Math.floor(Number(v.tpl) || 0)) + 1) % tpls.length;

        return;
    }

    if (act === "tplfill")
    {
        if (canHandle(st, name, t)) v.rep = tpls[clamp(Math.floor(Number(v.tpl) || 0), 0, tpls.length - 1)].x;

        return;
    }

    if (act === "asgnext")
    {
        if (staff.length > 0) v.asg = ((Math.floor(Number(v.asg) || 0)) + 1) % staff.length;

        return;
    }

    if (act === "tp")
    {
        var cs = t.f.konum ? normCoords(t.f.konum) : null;

        if (!canHandle(st, name, t) || t.ty !== "build") bad(p, "Bu i\u015flem i\u00e7in yetkin yok.");
        else if (cs === null) bad(p, "Talepte ge\u00e7erli koordinat yok.");
        else
        {
            var xyz = cs.split(" ");

            p.setPosition(parseFloat(xyz[0]), parseFloat(xyz[1]), parseFloat(xyz[2]));
            good(p, "I\u015f\u0131nland\u0131n: " + cs);
        }

        return;
    }

    if (act.indexOf("rate.") === 0)
    {
        r = ticketAct(c, p, t.id, "rate", { n: parseInt(act.substring(5), 10) });
    }
    else if (act === "prio")
    {
        var pi = PRIO_KEYS.indexOf(t.pr);

        r = ticketAct(c, p, t.id, "prio", { prio: PRIO_KEYS[(pi + 1) % PRIO_KEYS.length] });
    }
    else if (act === "asgdo")
    {
        r = ticketAct(c, p, t.id, "assign", { to: staff[clamp(Math.floor(Number(v.asg) || 0), 0, Math.max(0, staff.length - 1))] });
    }
    else if (act === "reply" || act === "note" || act === "claim" || act === "wait" || act === "done" || act === "rej" || act === "cancel" || act === "reopen")
    {
        r = ticketAct(c, p, t.id, act, { text: v.rep });

        // yazilan metin kullanildiysa kutuyu temizle
        if (r.ok && (act === "reply" || act === "note" || act === "wait" || act === "done" || act === "rej" || act === "reopen")) v.rep = "";
    }
    else
    {
        return;
    }

    if (r.ok) good(p, r.msg);
    else bad(p, r.msg);
}

// ---------------------------------------------------------------- bildirim komutlari
function inboxCommand(c, p, st, name, v, last)
{
    var key = "athena.n." + lower(name);
    var list = inboxOf(st, name);
    var i;

    if (last === "n.readall")
    {
        for (i = 0; i < list.length; i++) list[i].s = 1;

        writeJson(st, key, list);

        return;
    }

    if (last === "n.clear")
    {
        st.reset(key);

        return;
    }

    var opening = last.indexOf("n.open.") === 0;
    var nid = parseInt(last.substring(7), 10);
    var found = null;

    for (i = 0; i < list.length; i++)
    {
        if (list[i].d === nid) { found = list[i]; break; }
    }

    if (!found) return;

    found.s = 1;
    writeJson(st, key, list);

    if (opening && found.r)
    {
        var t = getTicket(st, found.r);

        if (t && canView(st, name, t))
        {
            v.nav = (isCreator(name, t) || !isStaff(st, name)) ? "mine" : "queue";
            v.tid = t.id;
            v.rep = "";
            v.page = 0;
        }
        else
        {
            bad(p, "Bu talebe art\u0131k eri\u015femiyorsun.");
        }
    }
}

// ---------------------------------------------------------------- yonetim komutlari
function adminCommand(c, p, st, name, v, last)
{
    if (!isAdminOf(st, name))
    {
        bad(p, "Bu i\u015flem i\u00e7in yetkin yok.");

        return;
    }

    if (last.indexOf("a.tab.") === 0)
    {
        v.atab = last.substring(6);
        v.apage = 0;
    }
    else if (last === "a.prev")
    {
        v.apage = Math.max(0, v.apage - 1);
    }
    else if (last === "a.next")
    {
        v.apage = v.apage + 1;
    }
    else if (last === "a.rolecycle")
    {
        v.roleidx = ((Math.floor(Number(v.roleidx) || 0)) + 1) % ROLE_KEYS.length;
    }
    else if (last === "a.role_add")
    {
        var target = clean(v.rolename, 24).replace(/\s+/g, "");
        var role = ROLE_KEYS[clamp(Math.floor(Number(v.roleidx) || 0), 0, ROLE_KEYS.length - 1)];

        if (target.length < 2)
        {
            bad(p, "Ge\u00e7erli bir oyuncu ad\u0131 yaz.");
        }
        else if (hasRole(st, target, role))
        {
            bad(p, target + " zaten " + ROLE_INFO[role].name + ".");
        }
        else
        {
            setRole(st, target, role, true);
            audit(st, name, "Rol verdi: " + target + " -> " + ROLE_INFO[role].name);
            notify(c, target, "Sana yeni bir rol verildi: " + ROLE_INFO[role].name, 0, "green");
            good(p, target + " art\u0131k " + ROLE_INFO[role].name + ".");
            v.rolename = "";
        }
    }
    else if (last.indexOf("a.rm.") === 0)
    {
        var rest = last.substring(5);
        var dot = rest.indexOf(".");
        var rr = rest.substring(0, dot);
        var rn = rest.substring(dot + 1);

        if (dot < 1 || ROLE_KEYS.indexOf(rr) < 0 || rn.length === 0)
        {
            bad(p, "Ge\u00e7ersiz i\u015flem.");
        }
        else if (lower(rn) === lower(name) && rr === "admin" && !isOwner(name))
        {
            bad(p, "Kendi y\u00f6netici rol\u00fcn\u00fc kald\u0131ramazs\u0131n.");
        }
        else
        {
            setRole(st, rn, rr, false);
            audit(st, name, "Rol ald\u0131: " + rn + " -> " + ROLE_INFO[rr].name);
            notify(c, rn, "Rol\u00fcn kald\u0131r\u0131ld\u0131: " + ROLE_INFO[rr].name, 0, "red");
            good(p, rn + " ki\u015fisinden " + ROLE_INFO[rr].name + " rol\u00fc al\u0131nd\u0131.");
        }
    }
}

// ---------------------------------------------------------------- giris noktalari
function who(c)
{
    var p = null;

    try { p = c.getPlayer(); } catch (e) {}

    if (!p)
    {
        try { p = c.getSubject(); } catch (e2) {}
    }

    return p;
}

function main(c)
{
    var p = who(c);

    if (!p) return;

    try
    {
        render(c, p);
    }
    catch (err)
    {
        var line = (err && err.lineNumber !== undefined) ? " (sat\u0131r " + err.lineNumber + ")" : "";

        p.send(mappet.style("red") + "[Athena hatas\u0131] " + mappet.style("reset") + String(err && err.message ? err.message : err) + line);
    }
}

function boot(c)
{
    var p = who(c);

    if (!p) return;

    var st = states(c);
    var name = String(p.getName());
    var unread = unreadCount(st, name);

    if (unread > 0) say(p, "yellow", "Okunmam\u0131\u015f " + unread + " bildirimin var. Athena RP Merkezi'ni a\u00e7.");

    if (isStaff(st, name))
    {
        var sum = deptSummary(allTickets(st), st, name);
        var open = 0, overdue = 0;

        for (var i = 0; i < sum.length; i++)
        {
            open += sum[i].open;
            overdue += sum[i].overdue;
        }

        if (open > 0) say(p, "aqua", "Kuyrukta " + open + " a\u00e7\u0131k talep bekliyor" + (overdue > 0 ? " (" + overdue + " tanesi SLA'y\u0131 a\u015ft\u0131)." : "."));
    }
}