// sohbet-yarismasi.js: aralıklarla soru ya da hesap işlemi sorar, ilk doğru yazan kazanır
// Tetikleyiciler: server_tick (Frequency 20) -> main, player_chat -> cevap

var PARA = "rp_para";
var ARA_DK = 15, SURE_SN = 45, EN_AZ_OYUNCU = 2;
var ODUL = 200;

var SORULAR = [
    { soru: "Türkiye'nin başkenti neresi?", cevap: ["ankara"] },
    { soru: "Hangi blok yalnız elmas kazmayla kırılır?", cevap: ["obsidyen", "obsidian"] },
    { soru: "Bir yığında kaç ender incisi olur?", cevap: ["16"] }
];

function duyur(c, yazi)
{
    var hepsi = c.getServer().getAllPlayers();

    for (var i = 0; i < hepsi.size(); i++) hepsi.get(i).send(yazi);
}

// Açık soru bellekte JSON olarak durur: sunucu kapanırsa silinir
function acikSoru()
{
    var ham = mappet.get("yarisma.soru");

    return ham ? JSON.parse(String(ham)) : null;
}

function main(c)
{
    var simdi = Date.now(), soru = acikSoru();

    if (soru)
    {
        if (simdi <= soru.bitis) return;

        mappet.set("yarisma.soru", null);
        duyur(c, "§7Süre doldu. Doğru cevap: §f" + soru.cevap[0]);
        return;
    }

    var son = mappet.get("yarisma.an");

    if (son === null) { mappet.set("yarisma.an", simdi); return; }
    if (simdi - Number(son) < ARA_DK * 60000 || c.getServer().getAllPlayers().size() < EN_AZ_OYUNCU) return;

    soru = soruSec();
    soru.bas = simdi;
    soru.bitis = simdi + SURE_SN * 1000;
    mappet.set("yarisma.an", simdi);
    mappet.set("yarisma.soru", JSON.stringify(soru));
    duyur(c, "§6[Yarışma] §f" + soru.soru + " §7(" + SURE_SN + " sn, " + ODUL + " TL)");
}

// Yarı yarıya: listeden soru ya da rastgele hesap
function soruSec()
{
    if (Math.random() < 0.5)
    {
        var a = 10 + Math.floor(Math.random() * 40), b = 2 + Math.floor(Math.random() * 8);

        return { soru: a + " x " + b + " kaç eder?", cevap: [String(a * b)] };
    }

    var s = SORULAR[Math.floor(Math.random() * SORULAR.length)];

    return { soru: s.soru, cevap: s.cevap };
}

// Büyük harf ve ı/i farkını yok sayar; \u0307, "İ" küçülünce i'den ayrı kalan noktadır
function sade(s)
{
    return String(s).trim().toLowerCase().replace(/ı/g, "i").replace(/\u0307/g, "");
}

function cevap(c)
{
    var p = c.getSubject(), soru = acikSoru();

    if (!p || !p.isPlayer() || !soru || Date.now() > soru.bitis) return;

    var m = sade(c.getValue("message") || "");

    // Yanlış cevap normal sohbette kalır
    if (!soru.cevap.some(function (s) { return sade(s) === m; })) return;

    mappet.set("yarisma.soru", null);                       // önce kapat: ikinci doğru ödül almasın
    c.cancel();

    p.getStates().setNumber(PARA, p.getStates().getNumber(PARA) + ODUL);
    duyur(c, "§6[Yarışma] §a" + p.getName() + " §f" + ((Date.now() - soru.bas) / 1000).toFixed(1) + " saniyede bildi: §e" + soru.cevap[0]);
}
