// oyuncu-istatistik.js: kırılan blok, ölüm, öldürme sayar; bellekte biriktirip toplu kaydeder
// Tetikleyiciler: block_break -> kirma, player_death -> olum, entity_death -> oldurme,
//                 server_tick (Frequency 600) -> main, player_logout -> cikis, player_chat -> profil (!profil [oyuncu])

var KAYIT = "rp_istatistik";
var SURUM = 2;                     // kayıt biçimi değişince artır, yukselt() içine dönüşümü yaz

var BOS = { surum: SURUM, kirma: 0, olum: 0, oldurme: 0, oyuncuOldurme: 0 };

// Kayıtta eksik alan olsa da her zaman bütün alanları dolu nesne döndürür
function oku(p)
{
    var v = {}, d = {};

    try { v = yukselt(JSON.parse(String(p.getStates().getString(KAYIT)) || "{}")); }
    catch (e) { mappet.getLogger().error("istatistik okunamadi: " + p.getName()); }

    for (var k in BOS) d[k] = typeof v[k] === "number" ? v[k] : BOS[k];

    return d;
}

// Eski sürüm kaydı yeni biçime çevir
function yukselt(v)
{
    if (v.surum === undefined && v.kirilan !== undefined) v.kirma = v.kirilan;     // sürüm 1'de alanın adı farklıydı

    v.surum = SURUM;

    return v;
}

// Bellekteki sayaç: her blokta JSON yazmamak için
function say(p, alan)
{
    var a = "istat." + p.getUniqueId(), s = mappet.get(a) || {};

    s[alan] = (s[alan] || 0) + 1;
    mappet.set(a, s);
}

function kaydet(p)
{
    var a = "istat." + p.getUniqueId(), s = mappet.get(a);

    if (!s) return;

    var d = oku(p);

    for (var k in s) d[k] += s[k];

    p.getStates().setString(KAYIT, JSON.stringify(d));
    mappet.set(a, null);
}

function kirma(c)
{
    var p = c.getSubject();

    if (p && p.isPlayer()) say(p, "kirma");
}

function olum(c)
{
    var p = c.getSubject(), katil = c.getObject();                 // düşme, boğulma ve /kill'de katil null

    if (p && p.isPlayer()) say(p, "olum");
    if (katil && katil.isPlayer() && !katil.isSame(p)) say(katil, "oyuncuOldurme");
}

function oldurme(c)
{
    var katil = c.getObject();

    if (katil && katil.isPlayer()) say(katil, "oldurme");
}

// Frequency 600 = yarım dakikada bir herkesi kaydet
function main(c)
{
    var hepsi = c.getServer().getAllPlayers();

    for (var i = 0; i < hepsi.size(); i++) kaydet(hepsi.get(i));
}

function cikis(c)
{
    var p = c.getSubject();

    if (p && p.isPlayer()) kaydet(p);
}

function profil(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ek = String(c.getValue("message") || "").trim().split(/\s+/);

    if (ek[0].toLowerCase() !== "!profil") return;

    c.cancel();

    var h = ek[1] ? c.getServer().getPlayer(ek[1]) : p;

    if (!h) { p.send("§cOyuncu çevrimdışı."); return; }

    kaydet(h);

    var d = oku(h), oran = d.olum ? (d.oyuncuOldurme / d.olum).toFixed(2) : String(d.oyuncuOldurme);

    p.send("§6" + h.getName());
    p.send("§7Kırılan blok: §f" + d.kirma + " §7Yaratık: §f" + d.oldurme);
    p.send("§7Oyuncu öldürme: §f" + d.oyuncuOldurme + " §7Ölüm: §f" + d.olum + " §7Oran: §f" + oran);
}
