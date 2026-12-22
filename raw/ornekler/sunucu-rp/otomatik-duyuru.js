// otomatik-duyuru.js: sırayla dönen duyurular, bağlantılı satır desteği
// Tetikleyici: server_tick (Frequency 20) -> main

var ARA_DK = 10;
var ONEK = "§6[Duyuru] §f";

// baglanti ya da komut verilirse satır tıklanabilir olur
var DUYURULAR = [
    { yazi: "Haftanın etkinlikleri: §e!etkinlik", komut: "!etkinlik" },
    { yazi: "Discord sunucumuza katıl §b[tıkla]", baglanti: "https://example.com/discord" },
    { yazi: "Günlük ödülünü aldın mı? §e[tıkla]", komut: "!gunluk" }
];

function main(c)
{
    var son = mappet.get("duyuru.an"), simdi = Date.now();

    if (son === null) { mappet.set("duyuru.an", simdi); return; }      // açılıştan hemen sonra yazma
    if (simdi - Number(son) < ARA_DK * 60000) return;

    mappet.set("duyuru.an", simdi);

    var hepsi = c.getServer().getAllPlayers();

    if (hepsi.size() === 0) return;

    var sira = Number(mappet.get("duyuru.sira") || 0) % DUYURULAR.length, d = DUYURULAR[sira];

    mappet.set("duyuru.sira", sira + 1);

    for (var i = 0; i < hepsi.size(); i++) hepsi.get(i).sendRaw(satir(d));
}

function satir(d)
{
    var m = mappet.createCompound();

    m.setString("text", ONEK + d.yazi);

    if (d.baglanti || d.komut)
    {
        var t = mappet.createCompound();

        t.setString("action", d.baglanti ? "open_url" : "run_command");
        t.setString("value", d.baglanti || d.komut);
        m.setCompound("clickEvent", t);
    }

    return m;
}
