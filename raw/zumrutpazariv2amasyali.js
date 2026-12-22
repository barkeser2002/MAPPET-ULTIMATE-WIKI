// =====================================================================
//  ZUMRUT PAZARI v3  -  Mappet sanal market (server-side)
//  Dosya adi: zumrut_pazari_v3.js
//
//  main(c)  -> marketi acar             (F9 tusuna bagla)
//  boot(c)  -> (onerilir) "oyuncu girisi" trigger'ina bagla; girisinde
//              bekleyen zumrutleri / iade esyalarini teslim eder ve
//              suresi dolan ilanlari temizler
//
//  v3 yenilikleri (v2 ile ayni veri anahtarlari: eski ilanlar ve gecmis korunur):
//   - GECMIS sekmesi bastan tasarlandi: net kar/zarar ozeti, Tumu/Satislar/Alislar
//     filtresi, hizali tablo (tur, esya ikonu, urun, karsi taraf, tutar, zaman),
//     sayfalama ve onayli "Gecmisi Temizle"
//   - Satin Al: piyasa karsilastirma etiketi (ucuz / piyasa fiyati / pahali)
//   - Satis Yap: "En ucuzdan %5 ucuz" hizli fiyat butonu
//   - Ilanlarim: toplam deger ozeti, suresi 24 saatten az kalan ilanlar turuncu
//
//  Not: Turkce karakterler \u kodlariyla yazildi, dosya kodlamasi
//  (UTF-8/ANSI) ne olursa olsun bozulmaz.
// =====================================================================

var CFG = {
    currency: "minecraft:emerald",   // para birimi
    maxListings: 12,                 // oyuncu basina en fazla aktif ilan
    maxPrice: 20000,                 // tek ilan icin en yuksek fiyat
    perPage: 5,                      // sayfa basina ilan
    taxPercent: 0,                   // satis vergisi (%), 0 = vergi yok
    ttlDays: 7,                      // ilan suresi (gun), 0 = sinirsiz
    featureCost: 5,                  // vitrin ucreti (zumrut, odenen zumrut yok olur)
    featureHours: 24,                // vitrin suresi (saat)
    maxHistory: 60,                  // oyuncu basina saklanan gecmis kaydi
    histPerPage: 8,                  // gecmis sekmesinde sayfa basina kayit
    blockCreative: true,             // creative moddakiler satis yapamasin (item kopyalama onlemi)
    inventorySlots: 36,              // sadece ana envanter (0-35) satilabilir
    admins: [],                      // yonetici oyuncu adlari, ornek: ["Steve", "Alex"]
    banned: ["minecraft:bedrock", "minecraft:command_block", "minecraft:barrier",
             "minecraft:structure_block", "minecraft:mob_spawner"]
};

var Z = "z\u00fcmr\u00fct";
var HOUR = 3600000, DAY = 86400000;

var CATS = [
    ["all", "T\u00fcm\u00fc"], ["w", "Silah"], ["a", "Z\u0131rh"], ["t", "Alet"],
    ["b", "Blok"], ["f", "Yiyecek"], ["o", "Di\u011fer"]
];

var CAT_NAME = {w: "Silah", a: "Z\u0131rh", t: "Alet", b: "Blok", f: "Yiyecek", o: "Di\u011fer"};

// ---------------------------------------------------------------- yardimcilar
function C(alpha, rgb) { return (alpha << 24) | rgb; }

function fmt(n) { return String(Math.round(n * 10) / 10); }

function cut(s, n)
{
    s = String(s);

    return s.length > n ? s.substring(0, Math.max(0, n - 1)) + "\u2026" : s;
}

function say(p, color, text)
{
    p.send(mappet.style("gold", "bold") + "[Pazar] " + mappet.style("reset") + mappet.style(color) + text);
}

function sound(p, id, pitch)
{
    var pos = p.getPosition();

    p.playSound(id, pos.x, pos.y, pos.z, 1.0, pitch);
}

function res(ok, text) { return {ok: ok, text: text}; }

// islem sonucunu GUI bildirim cubuguna, sese ve (basariliysa) sohbete yansitir
function toast(v, p, r)
{
    v.msg = r.text;
    v.mok = r.ok ? 1 : 0;

    if (r.ok)
    {
        say(p, "green", r.text);
        sound(p, "minecraft:entity.player.levelup", 1.2);
    }
    else
    {
        sound(p, "minecraft:entity.villager.no", 1.0);
    }
}

function ago(t)
{
    var m = Math.floor((new Date().getTime() - t) / 60000);

    if (m < 1) return "az \u00f6nce";
    if (m < 60) return m + " dk \u00f6nce";
    if (m < 1440) return Math.floor(m / 60) + " sa \u00f6nce";

    return Math.floor(m / 1440) + " g\u00fcn \u00f6nce";
}

function timeLeft(ms)
{
    if (ms <= 0) return "bitti";

    var m = Math.floor(ms / 60000);
    var d = Math.floor(m / 1440), h = Math.floor((m % 1440) / 60), mi = m % 60;

    if (d > 0) return d + "g " + h + "sa";
    if (h > 0) return h + "sa " + mi + "dk";

    return Math.max(1, mi) + "dk";
}

function sig(s)
{
    return s.getItem().getId() + ":" + s.getMeta() + ":" + (s.hasData() ? s.getData().stringify() : "");
}

function displayName(s)
{
    var n = String(s.getDisplayName());

    return n.length === 0 ? String(s.getItem().getId()) : n;
}

function netOf(price)
{
    return price - Math.floor(price * CFG.taxPercent / 100);
}

function isAdmin(p)
{
    var n = String(p.getName()).toLowerCase();

    for (var i = 0; i < CFG.admins.length; i++)
    {
        if (String(CFG.admins[i]).toLowerCase() === n) return true;
    }

    return false;
}

function categoryOf(id)
{
    var d = String(id).replace("minecraft:", "").toLowerCase();

    if (/sword|bow|crossbow|trident|shield/.test(d)) return "w";
    if (/helmet|chestplate|leggings|boots|elytra/.test(d)) return "a";
    if (/pickaxe|axe|shovel|hoe|shears|fishing_rod|flint_and_steel/.test(d)) return "t";
    if (/apple|bread|beef|pork|mutton|chicken|rabbit|fish|cod|salmon|carrot|potato|melon|cookie|cake|pie|stew|soup|beetroot|steak|chorus_fruit/.test(d)) return "f";
    if (/_block$|stone|dirt|log|planks|glass|sand|gravel|wool|brick|ore$|obsidian|cobble|slab|stairs|terracotta|concrete|clay|grass|leaves/.test(d)) return "b";

    return "o";
}

function isEnchanted(s)
{
    try
    {
        if (!s.hasData()) return false;

        var d = s.getData();

        return d.has("ench") || d.has("StoredEnchantments");
    }
    catch (e) { return false; }
}

// ---------------------------------------------------------------- JSON depolama
function getJSON(st, key, def)
{
    var raw = st.getString(key);

    if (raw === null || raw === undefined || String(raw).length === 0) return def;

    try { return JSON.parse(String(raw)); }
    catch (e) { return def; }
}

function setJSON(st, key, obj)
{
    st.setString(key, JSON.stringify(obj));
}

// ---------------------------------------------------------------- zumrut islemleri
function isCurrency(s)
{
    return !s.isEmpty() && s.getItem().getId() === CFG.currency && s.getMeta() == 0 && !s.hasData();
}

function countCurrency(p)
{
    var inv = p.getInventory();
    var total = 0;

    for (var i = 0; i < inv.size(); i++)
    {
        var s = inv.getStack(i);

        if (isCurrency(s)) total += s.getCount();
    }

    return total;
}

function removeCurrency(p, amount)
{
    var inv = p.getInventory();
    var left = amount;

    for (var i = 0; i < inv.size() && left > 0; i++)
    {
        var s = inv.getStack(i);

        if (!isCurrency(s)) continue;

        var take = Math.min(s.getCount(), left);
        var rest = s.getCount() - take;

        if (rest <= 0)
        {
            inv.removeStack(i);
        }
        else
        {
            var copy = s.copy();

            copy.setCount(rest);
            inv.setStack(i, copy);
        }

        left -= take;
    }

    return left === 0;
}

function giveCurrency(p, amount)
{
    var left = amount;

    while (left > 0)
    {
        var k = Math.min(64, left);

        p.giveItem(mappet.createItem(CFG.currency, k), false, true);
        left -= k;
    }
}

function onlinePlayer(c, uuid, name)
{
    var pl = c.getServer().getPlayer(name);

    return (pl && String(pl.getUniqueId()) === String(uuid)) ? pl : null;
}

// Satici cevrimiciyse zumrut aninda gider, degilse bekleyen kazanca yazilir.
function payout(c, sellerId, sellerName, amount)
{
    var seller = onlinePlayer(c, sellerId, sellerName);

    if (seller)
    {
        giveCurrency(seller, amount);

        return seller;
    }

    var st = c.getServer().getStates();

    st.setNumber("market.e." + sellerId, st.getNumber("market.e." + sellerId) + amount);
    st.setNumber("market.pc." + sellerId, st.getNumber("market.pc." + sellerId) + 1);

    return null;
}

// Esyayi sahibine iade eder: cevrimiciyse hemen, degilse iade kutusuna.
function returnItem(c, sid, name, nbt, text)
{
    var owner = onlinePlayer(c, sid, name);

    if (owner)
    {
        var it = mappet.createItemNBT(nbt);

        if (!it.isEmpty()) owner.giveItem(it, true, true);

        say(owner, "yellow", text);

        return;
    }

    var st = c.getServer().getStates();
    var arr = getJSON(st, "market.r." + sid, []);

    arr.push(nbt);
    setJSON(st, "market.r." + sid, arr);
}

function claimPending(c, p)
{
    var st = c.getServer().getStates();
    var uid = String(p.getUniqueId());
    var amount = Math.floor(st.getNumber("market.e." + uid));
    var cnt = Math.floor(st.getNumber("market.pc." + uid));
    var back = getJSON(st, "market.r." + uid, []);

    if (amount > 0)
    {
        st.reset("market.e." + uid);
        st.reset("market.pc." + uid);
        giveCurrency(p, amount);
        say(p, "green", "Sen yokken " + Math.max(1, cnt) + " \u00fcr\u00fcn\u00fcn sat\u0131ld\u0131: +" + amount + " " + Z + " kazand\u0131n!");
        sound(p, "minecraft:entity.experience_orb.pickup", 1.0);
    }

    if (back.length > 0)
    {
        st.reset("market.r." + uid);

        for (var i = 0; i < back.length; i++)
        {
            var it = mappet.createItemNBT(back[i]);

            if (!it.isEmpty()) p.giveItem(it, true, true);
        }

        say(p, "yellow", back.length + " e\u015fya iade kutundan envanterine geldi.");
    }
}

// ---------------------------------------------------------------- gecmis ve istatistik
function addHistory(st, uid, entry)
{
    var arr = getJSON(st, "market.h." + uid, []);

    arr.unshift(entry);

    if (arr.length > CFG.maxHistory) arr = arr.slice(0, CFG.maxHistory);

    setJSON(st, "market.h." + uid, arr);
}

function bumpStats(st, uid, earned, spent, sold, bought)
{
    var s = getJSON(st, "market.s." + uid, {e: 0, s: 0, so: 0, bo: 0});

    s.e += earned;
    s.s += spent;
    s.so += sold;
    s.bo += bought;
    setJSON(st, "market.s." + uid, s);
}

// ---------------------------------------------------------------- ilan verisi
function getListing(st, id)
{
    return getJSON(st, "market.l." + id, null);
}

function allListings(st)
{
    var keys = Java.from(st.keys());
    var out = [];

    for (var i = 0; i < keys.length; i++)
    {
        var k = String(keys[i]);

        if (k.indexOf("market.l.") !== 0) continue;

        var l = getListing(st, k.substring(9));

        if (l) out.push(l);
    }

    return out;
}

function isExpired(l, now)
{
    return l.x && l.x < now;
}

function liveListings(st, now)
{
    var all = allListings(st);
    var out = [];

    for (var i = 0; i < all.length; i++)
    {
        if (!isExpired(all[i], now)) out.push(all[i]);
    }

    return out;
}

// suresi dolan ilanlari kaldirir ve esyalari sahiplerine iade eder
function sweepExpired(c)
{
    var st = c.getServer().getStates();
    var now = new Date().getTime();
    var all = allListings(st);

    for (var i = 0; i < all.length; i++)
    {
        var l = all[i];

        if (!isExpired(l, now)) continue;

        st.reset("market.l." + l.id);
        returnItem(c, l.sid, l.sn, l.i, "S\u00fcresi dolan ilan\u0131n envanterine d\u00f6nd\u00fc: " + l.n);
    }
}

function nextId(st)
{
    var id = Math.floor(st.getNumber("market.next"));

    if (id < 1) id = 1;

    st.setNumber("market.next", id + 1);

    return id;
}

function cmpFor(mode)
{
    if (mode === "cheap") return function (a, b) { return a.p - b.p; };
    if (mode === "exp") return function (a, b) { return b.p - a.p; };
    if (mode === "unit") return function (a, b) { return (a.p / a.q) - (b.p / b.q); };

    return function (a, b) { return b.id - a.id; };
}

function isFeatured(l, now)
{
    return l.f && l.f > now;
}

function browse(all, v, now)
{
    var q = String(v.search).toLowerCase();
    var feat = [], rest = [];

    for (var i = 0; i < all.length; i++)
    {
        var l = all[i];

        if (v.cat !== "all" && (l.k || "o") !== v.cat) continue;

        if (q.length > 0 &&
            String(l.n).toLowerCase().indexOf(q) < 0 &&
            String(l.d).toLowerCase().indexOf(q) < 0 &&
            String(l.sn).toLowerCase().indexOf(q) < 0) continue;

        if (isFeatured(l, now)) feat.push(l);
        else rest.push(l);
    }

    var cmp = cmpFor(v.sort);

    feat.sort(cmp);
    rest.sort(cmp);

    return feat.concat(rest);
}

// ayni esyadan aktif ilanlarin piyasa ozeti (birim fiyat uzerinden)
function similar(all, id)
{
    var n = 0, sum = 0, min = 0;

    for (var i = 0; i < all.length; i++)
    {
        if (String(all[i].d) !== id) continue;

        var u = all[i].p / all[i].q;

        n++;
        sum += u;

        if (n === 1 || u < min) min = u;
    }

    return {n: n, min: min, avg: n > 0 ? sum / n : 0};
}

// tum esyalar icin piyasa ozeti, tek geciste: { esyaId: {n, sum, min} }
function marketIndex(all)
{
    var m = {};

    for (var i = 0; i < all.length; i++)
    {
        var k = String(all[i].d);
        var u = all[i].p / all[i].q;

        if (!m[k]) m[k] = {n: 0, sum: 0, min: u};

        m[k].n++;
        m[k].sum += u;

        if (u < m[k].min) m[k].min = u;
    }

    return m;
}

// ilanin birim fiyatinin DIGER ilanlarin ortalamasina gore sapmasi (en az 3 ilan gerekir)
function deviation(mk, l)
{
    var e = mk[String(l.d)];

    if (!e || e.n < 3) return null;

    var unit = l.p / l.q;
    var others = (e.sum - unit) / (e.n - 1);

    if (others <= 0) return null;

    return (unit - others) / others;
}

function devLabel(dv)
{
    var pct = Math.round(Math.abs(dv) * 100);

    if (dv <= -0.1) return {t: "\u25bc %" + pct + " ucuz", c: 0x69f0ae};
    if (dv >= 0.15) return {t: "\u25b2 %" + pct + " pahal\u0131", c: 0xffab40};

    return {t: "piyasa fiyat\u0131", c: 0x80cbc4};
}

// ---------------------------------------------------------------- oyuncu ekran durumu
function getView(name)
{
    var v = {tab: "buy", page: 0, search: "", sort: "new", cat: "all", slot: -1, sig: "",
             qty: 1, price: 10, confirm: 0, fc: 0, msg: "", mok: 1,
             hf: "all", hp: 0, hc: 0};
    var raw = mappet.get("mk.v." + name);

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

function setView(name, v)
{
    mappet.set("mk.v." + name, JSON.stringify(v));
}

// ---------------------------------------------------------------- giris noktalari
function main(c)
{
    var p = c.getPlayer();

    if (!p) return;

    sweepExpired(c);
    claimPending(c, p);
    render(c, p);
}

function boot(c)
{
    var p = c.getPlayer();

    if (!p) return;

    sweepExpired(c);
    claimPending(c, p);
}

// ---------------------------------------------------------------- GUI
function render(c, p)
{
    var name = String(p.getName());
    var me = String(p.getUniqueId());
    var v = getView(name);
    var st = c.getServer().getStates();
    var now = new Date().getTime();
    var all = liveListings(st, now);
    var mk = marketIndex(all);
    var have = countCurrency(p);
    var admin = isAdmin(p);
    var PW = 448, PH = 296;

    var mineCount = 0;

    for (var m = 0; m < all.length; m++)
    {
        if (String(all[m].sid) === me) mineCount++;
    }

    var ui = mappet.createUI(c, "handler").background();

    // --- arka plan
    var g = ui.graphics().rxy(0.5, 0.5).wh(PW, PH).anchor(0.5);

    g.shadow(4, 4, PW - 8, PH - 8, C(0xaa, 0x000000), C(0x00, 0x000000), 12);
    g.rect(0, 0, PW, PH, C(0xf6, 0x0b110e));
    g.gradient(0, 0, PW, 30, C(0xff, 0x0e6b44), C(0xf6, 0x0b110e));
    g.rect(0, 30, PW, 1, C(0xff, 0x00e676));
    g.rect(0, 31, PW, 1, C(0x40, 0x00e676));
    g.rect(0, 0, 3, PH, C(0xff, 0x00e676));
    g.rect(PW - 3, 0, 3, PH, C(0x60, 0x00e676));
    g.rect(12, PH - 26, PW - 24, 1, C(0x30, 0xffffff));
    g.text("Z\u00dcMR\u00dcT PAZARI", 36, 11, 0xffffff);
    g.text(all.length + " aktif ilan", PW / 2 + 40, 11, 0x80cbc4, 0.5, 0);
    g.text("Bakiye: " + have + " " + Z, PW - 12, 11, 0x69f0ae, 1, 0);
    g.text("\u0130lanlar " + (CFG.ttlDays > 0 ? CFG.ttlDays + " g\u00fcn" : "s\u00fcresiz") + " yay\u0131nda kal\u0131r  \u2022  Vitrin: " + CFG.featureCost + " " + Z + " / " + CFG.featureHours + " sa",
           PW / 2, PH - 17, 0x4f6b61, 0.5, 0);

    ui.item(mappet.createItem(CFG.currency)).rx(0.5, -PW / 2 + 9).ry(0.5, -PH / 2 + 5).wh(20, 20).enabled(false);

    // --- sekmeler
    var tabs = ui.row(4);

    tabs.getCurrent().rx(0.5).ry(0.5, -PH / 2 + 38).wh(PW - 24, 18).anchor(0.5, 0);
    tabBtn(tabs, "buy", "Sat\u0131n Al", v.tab === "buy");
    tabBtn(tabs, "sell", "Sat\u0131\u015f Yap", v.tab === "sell");
    tabBtn(tabs, "mine", "\u0130lanlar\u0131m (" + mineCount + ")", v.tab === "mine");
    tabBtn(tabs, "hist", "Ge\u00e7mi\u015f", v.tab === "hist");

    // --- icerik
    var col = ui.column(3, 4);

    col.getCurrent().scroll().rx(0.5).ry(0.5, -PH / 2 + 62).wh(PW - 24, PH - 92).anchor(0.5, 0);

    if (v.tab === "sell") sellTab(col, p, v, all);
    else if (v.tab === "mine") mineTab(col, all, v, me, now);
    else if (v.tab === "hist") histTab(col, st, me, v);
    else buyTab(col, all, v, me, have, now, admin, mk);

    // --- bildirim cubugu (bir sonraki cizimde silinir)
    if (v.msg && String(v.msg).length > 0)
    {
        ui.label(v.msg).rx(0.5).ry(0.5, PH / 2 - 22).wh(PW - 24, 16).anchor(0.5, 0)
          .color(v.mok ? 0x69f0ae : 0xff8a80)
          .background(v.mok ? C(0xf0, 0x0b3d2b) : C(0xf0, 0x5a1414))
          .labelAnchor(0.5, 0.5);
    }

    v.msg = "";

    setView(name, v);
    p.openUI(ui);
}

function tabBtn(b, id, label, active)
{
    b.button(label).id("tab." + id).h(18).background(active ? 0x00a152 : 0x23332c);
}

function tone(l, now)
{
    if (isFeatured(l, now)) return C(0x70, 0x7a6410);
    if (l.e) return C(0x60, 0x3d1f5c);

    return C(0x50, 0x16241d);
}

function namePrefix(l, now)
{
    if (isFeatured(l, now)) return "\u2605 ";
    if (l.e) return "\u2726 ";

    return "";
}

function nameColor(l, now)
{
    if (isFeatured(l, now)) return 0xffd740;
    if (l.e) return 0xe1bee7;

    return 0xffffff;
}

// ----- SATIN AL
function buyTab(col, all, v, me, have, now, admin, mk)
{
    var sortNames = {"new": "Yeni", cheap: "Ucuz", exp: "Pahal\u0131", unit: "Birim"};
    var bar = col.row(4);

    bar.getCurrent().h(18);
    bar.textbox(v.search).id("search").h(18).tooltip("E\u015fya ad\u0131 ya da sat\u0131c\u0131 ad\u0131 yaz, sonra Ara'ya bas");
    bar.button("Ara").id("do_search").w(44).h(18).background(0x00796b);
    bar.button("S\u0131f\u0131rla").id("clear").w(52).h(18).background(0x455a64);
    bar.button("S\u0131ra: " + sortNames[v.sort]).id("sort").w(88).h(18).background(0x37474f);

    var chips = col.row(2);

    chips.getCurrent().h(14);

    for (var i = 0; i < CATS.length; i++)
    {
        chips.button(CATS[i][1]).id("cat." + CATS[i][0]).h(14).background(v.cat === CATS[i][0] ? 0x00a152 : 0x23332c);
    }

    var list = browse(all, v, now);
    var pages = Math.max(1, Math.ceil(list.length / CFG.perPage));

    v.page = Math.max(0, Math.min(v.page, pages - 1));

    if (list.length === 0)
    {
        col.label("G\u00f6sterilecek ilan yok.").h(40).color(0x78909c).labelAnchor(0.5, 0.5);
    }

    var from = v.page * CFG.perPage;

    for (var j = from; j < Math.min(list.length, from + CFG.perPage); j++)
    {
        buyCard(col, list[j], v, me, have, now, admin, mk);
    }

    pager(col, "prev", "next", v.page, pages, list.length + " ilan");
}

// ortak sayfa cubugu
function pager(col, prevId, nextId2, page, pages, info)
{
    var pg = col.row(4);

    pg.getCurrent().h(16);
    pg.button("<").id(prevId).w(30).h(16).background(0x37474f);
    pg.label("Sayfa " + (page + 1) + " / " + pages + "   \u2022   " + info).h(16).color(0x90a4ae).labelAnchor(0.5, 0.5);
    pg.button(">").id(nextId2).w(30).h(16).background(0x37474f);
}

function buyCard(col, l, v, me, have, now, admin, mk)
{
    var stack = mappet.createItemNBT(l.i);
    var bg = tone(l, now);
    var row = col.row(5);

    row.getCurrent().h(26);
    row.item(stack).wh(24, 24).enabled(false);

    var info = row.column(0);

    info.getCurrent().w(196);
    info.label(namePrefix(l, now) + l.n + (l.q > 1 ? "  x" + l.q : "")).h(13).color(nameColor(l, now)).background(bg);
    info.label("Sat\u0131c\u0131: " + l.sn + "  \u2022  " + ago(l.t)).h(13).color(0x90a4ae).background(bg);

    var pc = row.column(0);
    var dv = deviation(mk, l);
    var second = "", secondColor = 0x80cbc4;

    if (dv !== null)
    {
        var dl = devLabel(dv);

        second = (l.q > 1 ? "\u2248 " + fmt(l.p / l.q) + "/adet  " : "") + dl.t;
        secondColor = dl.c;
    }
    else if (l.q > 1)
    {
        second = "\u2248 " + fmt(l.p / l.q) + " /adet";
    }

    pc.getCurrent().w(86);
    pc.label(l.p + " " + Z).h(13).color(0x69f0ae).background(bg).labelAnchor(0.5, 0.5);
    pc.label(second).h(13).color(secondColor).background(bg).labelAnchor(0.5, 0.5);

    if (String(l.sid) === me)
    {
        row.label("Senin ilan\u0131n").w(100).h(26).color(0x78909c).background(bg).labelAnchor(0.5, 0.5);
    }
    else if (v.confirm === l.id)
    {
        var act = row.row(3);

        act.getCurrent().w(100);
        act.button("Onayla").id("ok." + l.id).h(26).background(0x00c853);
        act.button("X").id("no").w(24).h(26).background(0xc62828);
    }
    else
    {
        var ar = row.row(2);

        ar.getCurrent().w(100);
        ar.button("Sat\u0131n Al").id("buy." + l.id).h(26).background(have >= l.p ? 0x00a152 : 0x6d4c41);

        if (admin) ar.button("\u2716").id("adm." + l.id).w(20).h(26).background(0x8e0000).tooltip("Y\u00f6netici: ilan\u0131 kald\u0131r");
    }
}

// ----- SATIS YAP
function sellTab(col, p, v, all)
{
    var inv = p.getInventory();
    var picked = null;

    if (v.slot >= 0 && v.slot < CFG.inventorySlots)
    {
        var s = inv.getStack(v.slot);

        if (!s.isEmpty() && sig(s) === v.sig) picked = s;
    }

    if (picked === null)
    {
        v.slot = -1;
        v.sig = "";
    }

    var count = picked ? picked.getCount() : 1;

    v.qty = Math.max(1, Math.min(v.qty, count));
    v.price = Math.max(1, Math.min(v.price, CFG.maxPrice));

    var mine = 0;
    var me = String(p.getUniqueId());

    for (var i = 0; i < all.length; i++)
    {
        if (String(all[i].sid) === me) mine++;
    }

    var wrap = col.row(16);

    wrap.getCurrent().h(178);

    // --- sol: esya secimi
    var left = wrap.column(4);

    left.getCurrent().w(150);
    left.label("1) E\u015fya se\u00e7").h(11).color(0x69f0ae);

    if (picked) left.item(picked).id("pick").wh(44, 44).tooltip("Ba\u015fka e\u015fya se\u00e7mek i\u00e7in t\u0131kla");
    else left.item().id("pick").wh(44, 44).tooltip("T\u0131kla ve envanterinden bir e\u015fya se\u00e7");

    var info;

    if (picked)
    {
        info = displayName(picked) + "\n" + picked.getCount() + " adet envanterinde\n" +
               CAT_NAME[categoryOf(picked.getItem().getId())] + (isEnchanted(picked) ? "  \u2022  \u2726 B\u00fcy\u00fcl\u00fc" : "");
    }
    else
    {
        info = "Kutuya t\u0131klay\u0131p envanterinden bir e\u015fya se\u00e7. Se\u00e7ti\u011fin e\u015fya ilana konunca envanterinden \u00e7\u0131kar.";
    }

    left.text(info).h(70).color(0xb0bec5, false);

    // --- sag: adet, fiyat, piyasa, onay
    var right = wrap.column(5);

    right.label("2) Adet ve fiyat").h(11).color(0x69f0ae);

    var r1 = right.row(4);

    r1.getCurrent().h(16);
    r1.label("Adet").w(86).h(16).color(0xb0bec5);
    r1.trackpad(v.qty).id("qty").limit(1, count, true).h(16);

    var r2 = right.row(4);

    r2.getCurrent().h(16);
    r2.label("Fiyat (" + Z + ")").w(86).h(16).color(0xb0bec5);
    r2.trackpad(v.price).id("price").limit(1, CFG.maxPrice, true).amplitudes(1, 0.2, 10).h(16);

    right.label(netText(v.price)).id("net").h(12).color(0xffd54f);
    right.label(unitText(v.price, v.qty)).id("unit").h(12).color(0x80cbc4);

    if (picked)
    {
        var sim = similar(all, String(picked.getItem().getId()));

        right.label(sim.n > 0
            ? "Piyasa: en ucuz " + fmt(sim.min) + "/adet  \u2022  ort. " + fmt(sim.avg) + "/adet (" + sim.n + " ilan)"
            : "Piyasada benzer ilan yok, fiyat\u0131 sen belirle.").h(12).color(0x90a4ae);
    }
    else
    {
        right.label("E\u015fya se\u00e7ince piyasa fiyat\u0131 g\u00f6sterilir.").h(12).color(0x607d8b);
    }

    var qr = right.row(3);

    qr.getCurrent().h(16);
    qr.button("Piyasa").id("q_market").h(16).background(0x00796b).enabled(picked !== null).tooltip("Ortalama birim fiyat x adet");
    qr.button("En ucuz -%5").id("q_under").w(80).h(16).background(0x00796b).enabled(picked !== null).tooltip("Piyasadaki en ucuz ilandan %5 daha ucuz");
    qr.button("-10%").id("q_minus").w(40).h(16).background(0x37474f);
    qr.button("+10%").id("q_plus").w(40).h(16).background(0x37474f);

    right.label("Aktif ilan: " + mine + " / " + CFG.maxListings + "   \u2022   S\u00fcre: " + (CFG.ttlDays > 0 ? CFG.ttlDays + " g\u00fcn" : "s\u00fcresiz")).h(12).color(0x90a4ae);

    var br = right.row(4);

    br.getCurrent().h(22);
    br.button("\u0130lana Koy").id("sell_confirm").h(22).background(0x00a152).enabled(picked !== null);
    br.button("Temizle").id("sell_clear").w(70).h(22).background(0x37474f);
}

function netText(price)
{
    return "Eline ge\u00e7ecek: " + netOf(price) + " " + Z + (CFG.taxPercent > 0 ? "  (vergi %" + CFG.taxPercent + ")" : "");
}

function unitText(price, qty)
{
    return "Birim fiyat: " + fmt(price / qty) + " " + Z + " / adet";
}

// ----- ILANLARIM
function mineTab(col, all, v, me, now)
{
    var mine = [];
    var value = 0;

    for (var i = 0; i < all.length; i++)
    {
        if (String(all[i].sid) === me)
        {
            mine.push(all[i]);
            value += all[i].p;
        }
    }

    mine.sort(function (a, b) { return b.id - a.id; });

    var head = col.row(4);

    head.getCurrent().h(12);
    head.label("Aktif ilanlar\u0131n (" + mine.length + " / " + CFG.maxListings + ")").h(12).color(0x69f0ae);
    head.label("Toplam de\u011fer: " + value + " " + Z).h(12).color(0xffe082).labelAnchor(1, 0.5);

    if (mine.length === 0)
    {
        col.label("Aktif ilan\u0131n yok. Sat\u0131\u015f Yap sekmesinden ilan ver.").h(40).color(0x78909c).labelAnchor(0.5, 0.5);
    }

    for (var j = 0; j < mine.length; j++)
    {
        var l = mine[j];
        var bg = tone(l, now);
        var row = col.row(5);
        var left = l.x ? l.x - now : 0;

        row.getCurrent().h(26);
        row.item(mappet.createItemNBT(l.i)).wh(24, 24).enabled(false);

        var info = row.column(0);

        info.getCurrent().w(170);
        info.label(namePrefix(l, now) + l.n + (l.q > 1 ? "  x" + l.q : "")).h(13).color(nameColor(l, now)).background(bg);
        info.label("Kalan s\u00fcre: " + (l.x ? timeLeft(left) : "s\u00fcresiz") + "  \u2022  " + ago(l.t))
            .h(13).color(l.x && left < DAY ? 0xffab40 : 0x90a4ae).background(bg);

        row.label(l.p + " " + Z).w(70).h(26).color(0x69f0ae).background(bg).labelAnchor(0.5, 0.5);

        if (isFeatured(l, now))
        {
            row.label("\u2605 Vitrin: " + timeLeft(l.f - now)).w(88).h(26).color(0xffd740).background(bg).labelAnchor(0.5, 0.5);
        }
        else if (v.fc === l.id)
        {
            var fr = row.row(2);

            fr.getCurrent().w(88);
            fr.button("Onayla").id("fok." + l.id).h(26).background(0xffa000);
            fr.button("X").id("fno").w(22).h(26).background(0x455a64);
        }
        else
        {
            row.button("\u2605 " + CFG.featureCost + " " + Z).id("feat." + l.id).w(88).h(26).background(0x8d6e00)
               .tooltip("Vitrine al: " + CFG.featureHours + " saat listenin en \u00fcst\u00fcnde g\u00f6r\u00fcn\u00fcr");
        }

        row.button("\u0130ptal").id("cancel." + l.id).w(54).h(26).background(0xc62828);
    }
}

// ----- GECMIS
function statCard(row, title, value, color, bg)
{
    var cc = row.column(0);

    cc.getCurrent().w(100);
    cc.label(title).h(12).color(0x90a4ae).background(bg).labelAnchor(0.5, 0.5);
    cc.label(value).h(18).color(color).background(bg).labelAnchor(0.5, 0.5);
}

function histTab(col, st, me, v)
{
    var s = getJSON(st, "market.s." + me, {e: 0, s: 0, so: 0, bo: 0});
    var all = getJSON(st, "market.h." + me, []);
    var net = s.e - s.s;
    var nSold = 0, nBought = 0, i;

    for (i = 0; i < all.length; i++)
    {
        if (all[i].y === "s") nSold++;
        else nBought++;
    }

    // --- ozet kartlari
    col.label("\u00d6zet").h(12).color(0x69f0ae);

    var cards = col.row(4);

    cards.getCurrent().h(30);
    statCard(cards, "TOPLAM KAZAN\u00c7", "+" + s.e + " " + Z, 0x69f0ae, C(0x60, 0x0b3d2b));
    statCard(cards, "TOPLAM HARCAMA", "-" + s.s + " " + Z, 0xff8a80, C(0x60, 0x4a1414));
    statCard(cards, net >= 0 ? "NET K\u00c2R" : "NET ZARAR", (net >= 0 ? "+" : "") + net + " " + Z, net >= 0 ? 0xffe082 : 0xff8a80, C(0x60, 0x4a3a0a));
    statCard(cards, "\u0130\u015eLEM SAYISI", s.so + " sat\u0131\u015f \u2022 " + s.bo + " al\u0131\u015f", 0x80d8ff, C(0x60, 0x0b3a4a));

    // --- filtre + temizle
    var f = col.row(4);

    f.getCurrent().h(16);
    f.button("T\u00fcm\u00fc (" + all.length + ")").id("hf.all").w(84).h(16).background(v.hf === "all" ? 0x00a152 : 0x23332c);
    f.button("Sat\u0131\u015flar (" + nSold + ")").id("hf.s").w(84).h(16).background(v.hf === "s" ? 0x00a152 : 0x23332c);
    f.button("Al\u0131\u015flar (" + nBought + ")").id("hf.b").w(84).h(16).background(v.hf === "b" ? 0x00a152 : 0x23332c);
    f.label("").h(16);

    if (all.length > 0)
    {
        if (v.hc)
        {
            f.button("Evet, sil").id("hclear_ok").w(60).h(16).background(0xc62828);
            f.button("Vazge\u00e7").id("hclear_no").w(52).h(16).background(0x455a64);
        }
        else
        {
            f.button("Temizle").id("hclear").w(60).h(16).background(0x5d2a2a).tooltip("Ge\u00e7mi\u015f listesini siler (istatistikler korunur)");
        }
    }

    // --- filtrele
    var list = [];

    for (i = 0; i < all.length; i++)
    {
        if (v.hf === "s" && all[i].y !== "s") continue;
        if (v.hf === "b" && all[i].y === "s") continue;

        list.push(all[i]);
    }

    var pages = Math.max(1, Math.ceil(list.length / CFG.histPerPage));

    v.hp = Math.max(0, Math.min(v.hp, pages - 1));

    if (list.length === 0)
    {
        col.label(all.length === 0 ? "Hen\u00fcz bir i\u015flem yok." : "Bu filtrede kay\u0131t yok.").h(44).color(0x78909c).labelAnchor(0.5, 0.5);

        return;
    }

    // --- tablo ba\u015fl\u0131\u011f\u0131 (kolon geni\u015fliklerini sat\u0131rlarla ayn\u0131 tutar)
    var hbg = C(0x70, 0x0e2a1e);
    var hd = col.row(2);

    hd.getCurrent().h(14);
    hd.label("").w(16).h(14).background(hbg);
    hd.label("").w(20).h(14).background(hbg);
    hd.label("  \u00dcR\u00dcN").h(14).color(0x78909c).background(hbg).labelAnchor(0, 0.5);
    hd.label("KAR\u015eI TARAF").w(92).h(14).color(0x78909c).background(hbg).labelAnchor(0, 0.5);
    hd.label("TUTAR").w(84).h(14).color(0x78909c).background(hbg).labelAnchor(1, 0.5);
    hd.label("ZAMAN").w(66).h(14).color(0x78909c).background(hbg).labelAnchor(1, 0.5);

    // --- sat\u0131rlar
    var from = v.hp * CFG.histPerPage;

    for (var k = from; k < Math.min(list.length, from + CFG.histPerPage); k++)
    {
        var h = list[k];
        var sold = h.y === "s";
        var zebra = ((k - from) % 2 === 0);
        var bg = sold ? C(zebra ? 0x50 : 0x34, 0x0b3d2b) : C(zebra ? 0x50 : 0x34, 0x3a1414);
        var row = col.row(2);

        row.getCurrent().h(18);
        row.label(sold ? "\u25b2" : "\u25bc").w(16).h(18).color(sold ? 0x69f0ae : 0xff8a80).background(bg).labelAnchor(0.5, 0.5);

        if (h.d) row.item(mappet.createItem(String(h.d))).wh(20, 18).enabled(false);
        else row.label("").w(20).h(18).background(bg);

        row.label("  " + cut(h.n, 24) + (h.q > 1 ? "  x" + h.q : "")).h(18).color(0xeceff1).background(bg).labelAnchor(0, 0.5);
        row.label(cut(h.w, 13)).w(92).h(18).color(0x90a4ae).background(bg).labelAnchor(0, 0.5);
        row.label((sold ? "+" : "-") + h.p + " " + Z).w(84).h(18).color(sold ? 0x69f0ae : 0xff8a80).background(bg).labelAnchor(1, 0.5);
        row.label(ago(h.t)).w(66).h(18).color(0x78909c).background(bg).labelAnchor(1, 0.5);
    }

    pager(col, "hprev", "hnext", v.hp, pages, list.length + " kay\u0131t");
}

// ---------------------------------------------------------------- UI handler
function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var name = String(p.getName());
    var last = String(ctx.getLast());
    var data = ctx.getData();
    var v = getView(name);
    var redraw = true;
    var r;

    if (last.indexOf("tab.") === 0)
    {
        v.tab = last.substring(4);
        v.page = 0;
        v.confirm = 0;
        v.fc = 0;
        v.hc = 0;
    }
    else if (last.indexOf("cat.") === 0)
    {
        v.cat = last.substring(4);
        v.page = 0;
        v.confirm = 0;
    }
    else if (last === "search")
    {
        // yazarken ekrani yenileme, sadece degeri sakla
        if (data.has("search")) v.search = String(data.getString("search"));

        redraw = false;
    }
    else if (last === "do_search")
    {
        if (data.has("search")) v.search = String(data.getString("search"));

        v.page = 0;
        v.confirm = 0;
    }
    else if (last === "clear")
    {
        v.search = "";
        v.cat = "all";
        v.page = 0;
        v.confirm = 0;
    }
    else if (last === "sort")
    {
        v.sort = v.sort === "new" ? "cheap" : (v.sort === "cheap" ? "exp" : (v.sort === "exp" ? "unit" : "new"));
        v.page = 0;
    }
    else if (last === "prev") { v.page = Math.max(0, v.page - 1); v.confirm = 0; }
    else if (last === "next") { v.page = v.page + 1; v.confirm = 0; }
    else if (last.indexOf("hf.") === 0) { v.hf = last.substring(3); v.hp = 0; v.hc = 0; }
    else if (last === "hprev") { v.hp = Math.max(0, v.hp - 1); v.hc = 0; }
    else if (last === "hnext") { v.hp = v.hp + 1; v.hc = 0; }
    else if (last === "hclear") v.hc = 1;
    else if (last === "hclear_no") v.hc = 0;
    else if (last === "hclear_ok")
    {
        c.getServer().getStates().reset("market.h." + String(p.getUniqueId()));
        v.hc = 0;
        v.hp = 0;
        toast(v, p, res(true, "Ge\u00e7mi\u015f temizlendi. \u0130statistikler korundu."));
    }
    else if (last.indexOf("buy.") === 0) v.confirm = parseInt(last.substring(4), 10);
    else if (last === "no") v.confirm = 0;
    else if (last.indexOf("ok.") === 0)
    {
        toast(v, p, doBuy(c, p, parseInt(last.substring(3), 10)));
        v.confirm = 0;
    }
    else if (last.indexOf("adm.") === 0)
    {
        toast(v, p, doAdminRemove(c, p, parseInt(last.substring(4), 10)));
    }
    else if (last.indexOf("cancel.") === 0)
    {
        toast(v, p, doCancel(c, p, parseInt(last.substring(7), 10)));
    }
    else if (last.indexOf("feat.") === 0) v.fc = parseInt(last.substring(5), 10);
    else if (last === "fno") v.fc = 0;
    else if (last.indexOf("fok.") === 0)
    {
        toast(v, p, doFeature(c, p, parseInt(last.substring(4), 10)));
        v.fc = 0;
    }
    else if (last === "pick")
    {
        var slot = data.has("pick.slot") ? data.getInt("pick.slot") : -1;
        var inv = p.getInventory();

        if (slot < 0 || slot >= CFG.inventorySlots)
        {
            toast(v, p, res(false, "Sadece ana envanterindeki e\u015fyalar\u0131 se\u00e7ebilirsin."));
        }
        else
        {
            // istemciden gelen NBT'ye guvenme, esyayi sunucudaki envanterden oku
            var s = inv.getStack(slot);

            if (s.isEmpty())
            {
                toast(v, p, res(false, "Bu slot bo\u015f."));
            }
            else
            {
                v.slot = slot;
                v.sig = sig(s);
                v.qty = s.getCount();
            }
        }
    }
    else if (last === "qty" || last === "price")
    {
        if (last === "qty") v.qty = Math.max(1, data.getInt("qty"));
        else v.price = Math.max(1, Math.min(data.getInt("price"), CFG.maxPrice));

        var net = ctx.get("net");
        var unit = ctx.get("unit");

        if (net) net.label(netText(v.price));
        if (unit) unit.label(unitText(v.price, v.qty));

        redraw = false;
    }
    else if (last === "q_market")
    {
        var sg = suggestPrice(c, p, v, false);

        if (sg > 0) v.price = sg;
        else toast(v, p, res(false, "Piyasada benzer ilan yok."));
    }
    else if (last === "q_under")
    {
        var su = suggestPrice(c, p, v, true);

        if (su > 0) v.price = su;
        else toast(v, p, res(false, "Piyasada benzer ilan yok."));
    }
    else if (last === "q_minus")
    {
        v.price = Math.max(1, Math.min(Math.floor(v.price * 0.9), v.price - 1));
    }
    else if (last === "q_plus")
    {
        v.price = Math.min(CFG.maxPrice, Math.max(Math.ceil(v.price * 1.1), v.price + 1));
    }
    else if (last === "sell_confirm")
    {
        toast(v, p, doSell(c, p, v));
    }
    else if (last === "sell_clear")
    {
        v.slot = -1;
        v.sig = "";
        v.qty = 1;
    }
    else
    {
        redraw = false;
    }

    setView(name, v);

    if (redraw) render(c, p);
}

// under = false: ortalama birim fiyat x adet; true: en ucuz birim fiyatin %5 altinda. Benzer ilan yoksa 0.
function suggestPrice(c, p, v, under)
{
    if (v.slot < 0 || v.slot >= CFG.inventorySlots) return 0;

    var s = p.getInventory().getStack(v.slot);

    if (s.isEmpty()) return 0;

    var all = liveListings(c.getServer().getStates(), new Date().getTime());
    var sim = similar(all, String(s.getItem().getId()));

    if (sim.n === 0) return 0;

    var unit = under ? sim.min * 0.95 : sim.avg;

    return Math.max(1, Math.min(CFG.maxPrice, Math.floor(unit * Math.max(1, v.qty) + (under ? 0 : 0.5))));
}

// ---------------------------------------------------------------- islemler
function doBuy(c, p, id)
{
    var st = c.getServer().getStates();
    var l = getListing(st, id);
    var now = new Date().getTime();

    if (!l || isExpired(l, now)) return res(false, "Bu ilan art\u0131k mevcut de\u011fil.");

    var uid = String(p.getUniqueId());

    if (String(l.sid) === uid)
    {
        return res(false, "Kendi ilan\u0131n\u0131 sat\u0131n alamazs\u0131n. \u0130lanlar\u0131m sekmesinden iptal edebilirsin.");
    }

    var have = countCurrency(p);

    if (have < l.p) return res(false, "Yetersiz " + Z + "! Gereken: " + l.p + ", sende: " + have);

    var item = mappet.createItemNBT(l.i);

    if (item.isEmpty()) return res(false, "Bu \u00fcr\u00fcn ge\u00e7ersiz, i\u015flem iptal edildi.");

    // ilani ONCE sil: ayni anda iki kisi alamasin
    st.reset("market.l." + id);

    if (!removeCurrency(p, l.p))
    {
        setJSON(st, "market.l." + id, l);

        return res(false, "\u00d6deme al\u0131namad\u0131, i\u015flem iptal edildi.");
    }

    p.giveItem(item, true, true);

    var net = netOf(l.p);
    var seller = payout(c, l.sid, l.sn, net);
    var label = l.n + (l.q > 1 ? " x" + l.q : "");

    // gecmis ve istatistikler (d: esya id'si, gecmis sekmesinde ikon icin)
    addHistory(st, uid, {y: "b", n: l.n, q: l.q, p: l.p, w: l.sn, t: now, d: l.d});
    addHistory(st, String(l.sid), {y: "s", n: l.n, q: l.q, p: net, w: String(p.getName()), t: now, d: l.d});
    bumpStats(st, uid, 0, l.p, 0, 1);
    bumpStats(st, String(l.sid), net, 0, 1, 0);

    if (seller)
    {
        say(seller, "yellow", p.getName() + " ilan\u0131n\u0131 sat\u0131n ald\u0131: " + label + "  (+" + net + " " + Z + ")");
        sound(seller, "minecraft:entity.experience_orb.pickup", 1.0);
    }

    return res(true, "Sat\u0131n al\u0131nd\u0131: " + label + "  (-" + l.p + " " + Z + ")");
}

function doCancel(c, p, id)
{
    var st = c.getServer().getStates();
    var l = getListing(st, id);

    if (!l) return res(false, "Bu ilan zaten mevcut de\u011fil.");

    if (String(l.sid) !== String(p.getUniqueId())) return res(false, "Bu ilan sana ait de\u011fil.");

    var item = mappet.createItemNBT(l.i);

    st.reset("market.l." + id);

    if (!item.isEmpty()) p.giveItem(item, true, true);

    return res(true, "\u0130lan iptal edildi, e\u015fya envanterine d\u00f6nd\u00fc.");
}

function doFeature(c, p, id)
{
    var st = c.getServer().getStates();
    var l = getListing(st, id);
    var now = new Date().getTime();

    if (!l) return res(false, "Bu ilan art\u0131k mevcut de\u011fil.");

    if (String(l.sid) !== String(p.getUniqueId())) return res(false, "Bu ilan sana ait de\u011fil.");

    if (isFeatured(l, now)) return res(false, "Bu ilan zaten vitrinde.");

    var have = countCurrency(p);

    if (have < CFG.featureCost) return res(false, "Yetersiz " + Z + "! Vitrin \u00fccreti: " + CFG.featureCost + ", sende: " + have);

    if (!removeCurrency(p, CFG.featureCost)) return res(false, "\u00d6deme al\u0131namad\u0131.");

    l.f = now + CFG.featureHours * HOUR;
    setJSON(st, "market.l." + id, l);

    return res(true, "\u0130lan\u0131n vitrine al\u0131nd\u0131: " + CFG.featureHours + " saat \u00f6ne \u00e7\u0131kacak.");
}

function doAdminRemove(c, p, id)
{
    if (!isAdmin(p)) return res(false, "Bu i\u015flem i\u00e7in yetkin yok.");

    var st = c.getServer().getStates();
    var l = getListing(st, id);

    if (!l) return res(false, "Bu ilan zaten mevcut de\u011fil.");

    st.reset("market.l." + id);
    returnItem(c, l.sid, l.sn, l.i, "Y\u00f6netici ilan\u0131n\u0131 kald\u0131rd\u0131, e\u015fya iade edildi: " + l.n);

    return res(true, "\u0130lan kald\u0131r\u0131ld\u0131 ve sat\u0131c\u0131ya iade edildi.");
}

function doSell(c, p, v)
{
    var st = c.getServer().getStates();

    if (CFG.blockCreative && p.getGameMode() == 1) return res(false, "Yarat\u0131c\u0131 modda sat\u0131\u015f yapamazs\u0131n.");

    var inv = p.getInventory();

    if (v.slot < 0 || v.slot >= CFG.inventorySlots) return res(false, "\u00d6nce envanterinden bir e\u015fya se\u00e7melisin.");

    var s = inv.getStack(v.slot);

    if (s.isEmpty() || sig(s) !== v.sig)
    {
        v.slot = -1;
        v.sig = "";

        return res(false, "Se\u00e7ilen e\u015fya de\u011fi\u015fti, l\u00fctfen tekrar se\u00e7.");
    }

    var itemId = String(s.getItem().getId());

    if (CFG.banned.indexOf(itemId) >= 0) return res(false, "Bu e\u015fya markette sat\u0131lamaz.");

    var now = new Date().getTime();
    var me = String(p.getUniqueId());
    var all = liveListings(st, now);
    var mine = 0;

    for (var i = 0; i < all.length; i++)
    {
        if (String(all[i].sid) === me) mine++;
    }

    if (mine >= CFG.maxListings) return res(false, "En fazla " + CFG.maxListings + " aktif ilan\u0131n olabilir.");

    var total = s.getCount();
    var qty = Math.max(1, Math.min(Math.floor(v.qty), total));
    var price = Math.max(1, Math.min(Math.floor(v.price), CFG.maxPrice));
    var copy = s.copy();

    copy.setCount(qty);

    var id = nextId(st);
    var listing = {
        id: id,
        sid: me,
        sn: String(p.getName()),
        p: price,
        q: qty,
        n: displayName(copy),
        d: itemId,
        i: String(copy.serialize().stringify()),
        t: now,
        k: categoryOf(itemId),
        e: isEnchanted(copy) ? 1 : 0,
        x: CFG.ttlDays > 0 ? now + CFG.ttlDays * DAY : 0,
        f: 0
    };

    // once ilani kaydet, sonra esyayi envanterden al
    setJSON(st, "market.l." + id, listing);

    if (qty >= total)
    {
        inv.removeStack(v.slot);
    }
    else
    {
        var rest = s.copy();

        rest.setCount(total - qty);
        inv.setStack(v.slot, rest);
    }

    // envanterden gercekten alindigini dogrula (item kopyalamayi onler)
    var after = inv.getStack(v.slot);
    var okay = (qty >= total) ? after.isEmpty() : (!after.isEmpty() && after.getCount() === total - qty);

    if (!okay)
    {
        st.reset("market.l." + id);

        return res(false, "E\u015fya envanterinden al\u0131namad\u0131, ilan iptal edildi.");
    }

    v.slot = -1;
    v.sig = "";
    v.qty = 1;
    v.tab = "mine";

    return res(true, "\u0130lan olu\u015fturuldu: " + listing.n + (qty > 1 ? " x" + qty : "") + "  \u2022  " + price + " " + Z);
}