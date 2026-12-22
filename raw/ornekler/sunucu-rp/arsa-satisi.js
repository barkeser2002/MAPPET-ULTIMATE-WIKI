// arsa-satisi.js: tanımlı arsaları satma, sahibine ve ortaklarına inşaat izni verme
// Tetikleyiciler: block_break -> koru, block_place -> koru, player_chat -> main
// Komutlar: !arsa, !arsa al, !arsa sat, !arsa ortak <oyuncu>, !arsa ayril <oyuncu>

var PARA = "rp_para", KAYIT = "rp_arsalar";
var KISI_SINIRI = 2;               // bir oyuncu en çok kaç arsa alabilir
var IADE_ORANI = 0.7;              // geri satışta ödenen pay
var ORTAK_SINIRI = 8;              // bir arsada en çok kaç ortak olabilir

// Arsalar: x ve z sınırları (dahil), yükseklik sınırsız
var ARSALAR = {
    a1: { ad: "Çarşı 1", fiyat: 5000, boyut: 0, x1: 100, z1: 100, x2: 115, z2: 115 },
    a2: { ad: "Çarşı 2", fiyat: 5000, boyut: 0, x1: 120, z1: 100, x2: 135, z2: 115 },
    b1: { ad: "Sahil",   fiyat: 12000, boyut: 0, x1: 100, z1: 140, x2: 130, z2: 170 }
};

// { a1: { sahip: uuid, ad: "Ali", odenen: 5000, ortak: ["veli"] } }
function oku(c)
{
    try { return JSON.parse(String(c.getServer().getStates().getString(KAYIT)) || "{}"); }
    catch (e) { return {}; }
}

function yaz(c, k)
{
    c.getServer().getStates().setString(KAYIT, JSON.stringify(k));
}

function arsaBul(boyut, x, z)
{
    for (var id in ARSALAR)
    {
        var a = ARSALAR[id];

        if (a.boyut === boyut && x >= a.x1 && x <= a.x2 && z >= a.z1 && z <= a.z2) return id;
    }

    return null;
}

function koru(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer() || p.getStates().getNumber("rp_yetkili") === 1) return;

    var id = arsaBul(p.getDimension(), Number(c.getValue("x")), Number(c.getValue("z")));

    if (!id) return;

    var k = oku(c)[id];

    if (k && (k.sahip === String(p.getUniqueId()) || k.ortak.indexOf(String(p.getName()).toLowerCase()) >= 0)) return;

    c.cancel();
    p.sendActionBar(k ? "§cBu arsa " + k.ad + " adlı oyuncunun." : "§eSatılık arsa: §f!arsa");
}

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ek = String(c.getValue("message") || "").trim().split(/\s+/);

    if (ek[0].toLowerCase() !== "!arsa") return;

    c.cancel();

    var pos = p.getPosition(), id = arsaBul(p.getDimension(), Math.floor(pos.x), Math.floor(pos.z)), is = String(ek[1] || "").toLowerCase();

    if (!id) { p.send("§7Bir arsanın içinde değilsin."); return; }

    if (is === "al") al(c, p, id);
    else if (is === "sat") sat(c, p, id);
    else if (is === "ortak" || is === "ayril") ortak(c, p, id, is, ek[2]);
    else bilgi(c, p, id);
}

function bilgi(c, p, id)
{
    var a = ARSALAR[id], k = oku(c)[id];

    p.send("§6" + a.ad + " §8(" + (a.x2 - a.x1 + 1) + "x" + (a.z2 - a.z1 + 1) + ")");
    p.send(k ? "§7Sahibi: §f" + k.ad + " §7Ortaklar: §f" + (k.ortak.join(", ") || "yok") : "§7Satılık: §a" + a.fiyat + " TL §7(§f!arsa al§7)");
}

function al(c, p, id)
{
    var hepsi = oku(c), a = ARSALAR[id], st = p.getStates(), uuid = String(p.getUniqueId());

    if (hepsi[id]) { p.send("§cBu arsa satılmış."); return; }

    var kac = Object.keys(hepsi).filter(function (k) { return hepsi[k].sahip === uuid; }).length;

    if (kac >= KISI_SINIRI) { p.send("§cEn çok " + KISI_SINIRI + " arsa alabilirsin."); return; }
    if (st.getNumber(PARA) < a.fiyat) { p.send("§cYetersiz para. Fiyat: " + a.fiyat + " TL"); return; }

    st.setNumber(PARA, st.getNumber(PARA) - a.fiyat);
    hepsi[id] = { sahip: uuid, ad: String(p.getName()), odenen: a.fiyat, ortak: [] };
    yaz(c, hepsi);
    p.send("§a" + a.ad + " artık senin.");
}

function benimMi(p, k)
{
    if (k && k.sahip === String(p.getUniqueId())) return true;

    p.send("§cBu arsa senin değil.");

    return false;
}

function sat(c, p, id)
{
    var hepsi = oku(c);

    if (!benimMi(p, hepsi[id])) return;

    var iade = Math.floor(hepsi[id].odenen * IADE_ORANI);         // güncel fiyat değil, ödediği tutar

    delete hepsi[id];
    yaz(c, hepsi);
    p.getStates().setNumber(PARA, p.getStates().getNumber(PARA) + iade);
    p.send("§7Arsa satıldı, §a" + iade + " TL §7iade edildi. İçindekileri taşımayı unutma.");
}

function ortak(c, p, id, is, ad)
{
    var hepsi = oku(c), k = hepsi[id];

    if (!benimMi(p, k)) return;
    if (!/^\w{3,16}$/.test(String(ad || ""))) { p.send("§7Kullanım: §f!arsa " + is + " <oyuncu>"); return; }

    var kucuk = ad.toLowerCase();

    k.ortak = k.ortak.filter(function (o) { return o !== kucuk; });

    if (is === "ortak")
    {
        if (k.ortak.length >= ORTAK_SINIRI) { p.send("§cEn çok " + ORTAK_SINIRI + " ortak ekleyebilirsin."); return; }

        k.ortak.push(kucuk);
    }

    yaz(c, hepsi);
    p.send("§aOrtaklar: §f" + (k.ortak.join(", ") || "yok"));
}
