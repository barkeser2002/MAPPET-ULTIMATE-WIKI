// zenginler.js: en zengin oyuncular listesi, çevrimdışı olanlar da görünür
// Tetikleyiciler: player_chat -> main, player_logout -> cikis

var ANAHTAR = "rp_zenginler";
var EN_COK = 10;                   // ekranda görünen sıra sayısı
var SAKLA = 50;                    // kayıtta tutulan oyuncu; üstteki fakirleşince alttaki yerini alır

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;
    if (String(c.getValue("message") || "").trim().toLowerCase() !== "!zenginler") return;

    c.cancel();

    // Çevrimiçi oyuncuların kaydını önce tazele
    var hepsi = c.getServer().getAllPlayers();
    var liste = listeOku(c);

    for (var i = 0; i < hepsi.size(); i++) liste = isle(liste, hepsi.get(i));

    listeYaz(c, liste);
    p.send("§6§lEn zengin oyuncular");

    for (var j = 0; j < Math.min(liste.length, EN_COK); j++)
    {
        p.send("§e" + (j + 1) + ". §f" + liste[j].ad + " §7- §a" + liste[j].para + " TL");
    }
}

// Oyuncu çıkarken son servetini listeye yaz
function cikis(c)
{
    var p = c.getSubject();

    if (p && p.isPlayer()) listeYaz(c, isle(listeOku(c), p));
}

function isle(liste, p)
{
    var st = p.getStates(), kimlik = String(p.getUniqueId());
    var para = Math.floor(st.getNumber("rp_para") + st.getNumber("rp_banka"));

    var yeni = liste.filter(function (k) { return k.kimlik !== kimlik; });

    yeni.push({ kimlik: kimlik, ad: String(p.getName()), para: para });
    yeni.sort(function (a, b) { return b.para - a.para; });

    return yeni.slice(0, SAKLA);
}

function listeOku(c)
{
    try { return JSON.parse(String(c.getServer().getStates().getString(ANAHTAR)) || "[]"); }
    catch (e) { return []; }
}

function listeYaz(c, liste)
{
    c.getServer().getStates().setString(ANAHTAR, JSON.stringify(liste));
}
