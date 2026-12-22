// cagri-merkezi.js: polis, doktor ve taksi çağırma; mesaidekilere yer bildirme
// Tetikleyici: player_chat -> main   Komutlar: !155 <mesaj>, !112 <mesaj>, !taksi <mesaj>, !cevap <no>

var BEKLEME_MS = 60000;            // aynı kişi dakikada bir çağrı açabilir
var OMUR_MS = 10 * 60000;          // cevaplanmayan çağrı silinir

var HATLAR = {
    "!155":   { meslek: "polis",  ad: "§9POLİS" },
    "!112":   { meslek: "doktor", ad: "§cAMBULANS" },
    "!taksi": { meslek: "taksi",  ad: "§eTAKSİ" }
};

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var m = String(c.getValue("message") || "").trim(), komut = m.split(/\s+/)[0].toLowerCase();

    if (HATLAR.hasOwnProperty(komut)) { c.cancel(); cagir(c, p, HATLAR[komut], m.substring(komut.length).trim()); }
    else if (komut === "!cevap") { c.cancel(); cevapla(c, p, parseInt(m.split(/\s+/)[1], 10)); }
}

function cagrilar()
{
    var ham = mappet.get("cagri.liste"), simdi = Date.now();
    var liste = ham ? JSON.parse(String(ham)) : [];

    return liste.filter(function (x) { return simdi - x.an < OMUR_MS; });
}

function gorevliler(c, meslek)
{
    var hepsi = c.getServer().getAllPlayers(), sonuc = [];

    for (var i = 0; i < hepsi.size(); i++)
    {
        var st = hepsi.get(i).getStates();

        if (String(st.getString("rp_meslek")) === meslek && st.getNumber("rp_mesai") === 1) sonuc.push(hepsi.get(i));
    }

    return sonuc;
}

function cagir(c, p, hat, mesaj)
{
    var st = p.getStates(), kalan = st.getNumber("rp_cagri_an") + BEKLEME_MS - Date.now();
    var ekip = gorevliler(c, hat.meslek), pos = p.getPosition();

    if (kalan > 0) { p.send("§cYeni çağrı için " + Math.ceil(kalan / 1000) + " saniye bekle."); return; }
    if (ekip.length === 0) { p.send("§7Şu an görevde kimse yok."); return; }

    var no = Number(mappet.get("cagri.sayac") || 0) + 1, liste = cagrilar();

    liste.push({ no: no, arayan: String(p.getName()), meslek: hat.meslek, an: Date.now() });
    mappet.set("cagri.sayac", no);
    mappet.set("cagri.liste", JSON.stringify(liste));
    st.setNumber("rp_cagri_an", Date.now());

    var yer = Math.floor(pos.x) + ", " + Math.floor(pos.y) + ", " + Math.floor(pos.z);

    ekip.forEach(function (g)
    {
        g.send(hat.ad + " §7#" + no + " §f" + p.getName() + ": " + (mesaj || "yardım istiyor").substring(0, 100));
        g.send("§7Konum: §f" + yer + " §7Üstlenmek için: §f!cevap " + no);
        g.playStaticSound("minecraft:block.note.pling", 1, 1.4);
    });

    p.send("§aÇağrın " + ekip.length + " görevliye iletildi.");
}

function cevapla(c, p, no)
{
    var liste = cagrilar(), st = p.getStates(), bulunan = null;

    liste.forEach(function (x) { if (x.no === no) bulunan = x; });

    if (!bulunan) { p.send("§cBu çağrı yok ya da başkası üstlendi."); return; }
    if (String(st.getString("rp_meslek")) !== bulunan.meslek || st.getNumber("rp_mesai") !== 1) { p.send("§cBu çağrı senin görevin değil."); return; }

    mappet.set("cagri.liste", JSON.stringify(liste.filter(function (x) { return x.no !== no; })));

    gorevliler(c, bulunan.meslek).forEach(function (g) { g.send("§7#" + no + " çağrısını §f" + p.getName() + " §7üstlendi."); });

    var arayan = c.getServer().getPlayer(bulunan.arayan);

    if (arayan) arayan.send("§a" + p.getName() + " yola çıktı.");
}
