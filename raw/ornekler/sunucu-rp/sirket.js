// sirket.js: oyuncu şirketi, ortak kasa, üyeler ve maaş dağıtma
// Tetikleyici: player_chat -> main   Komut: !sirket

var PARA = "rp_para", KAYIT = "rp_sirket.";
var KURMA_BEDELI = 5000, EN_COK_UYE = 10;

var YARDIM = [
    "§6§lŞirket komutları",
    "§f!sirket kur <ad> §7- " + KURMA_BEDELI + " TL",
    "§f!sirket davet <oyuncu> §7| §f!sirket katil §7| §f!sirket ayril",
    "§f!sirket yatir <tutar> §7| §f!sirket maas <tutar> §7(sahip, çevrimiçi her üyeye)",
    "§f!sirket bilgi §7| §f!sirket at <oyuncu> §7(sahip)"
];

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ek = String(c.getValue("message") || "").trim().split(/\s+/);

    if (ek[0].toLowerCase() !== "!sirket") return;

    c.cancel();

    var isler = { kur: kur, davet: davet, katil: katil, ayril: ayril, yatir: yatir, maas: maas, bilgi: bilgi, at: at };
    var alt = String(ek[1] || "").toLowerCase();

    if (isler.hasOwnProperty(alt)) isler[alt](c, p, ek[2]);
    else YARDIM.forEach(function (s) { p.send(s); });
}

function oku(c, id)
{
    var ham = id ? String(c.getServer().getStates().getString(KAYIT + id)) : "";

    try { return ham ? JSON.parse(ham) : null; }
    catch (e) { return null; }
}

function yaz(c, s)
{
    c.getServer().getStates().setString(KAYIT + s.id, JSON.stringify(s));
}

// Oyuncunun şirketi; atılmışsa ya da şirket kapandıysa kendi kaydını temizler
function sirketi(c, p)
{
    var st = p.getStates(), s = oku(c, String(st.getString("rp_sirket")));

    if (s && s.uyeler.hasOwnProperty(String(p.getUniqueId()))) return s;
    if (st.has("rp_sirket")) st.reset("rp_sirket");

    return null;
}

function sahipMi(s, p)
{
    return s.sahip === String(p.getUniqueId());
}

function tutarOku(s)
{
    return /^\d{1,9}$/.test(String(s || "")) ? parseInt(s, 10) : 0;
}

function duyur(c, s, metin)
{
    var hepsi = c.getServer().getAllPlayers();

    for (var i = 0; i < hepsi.size(); i++)
    {
        if (s.uyeler.hasOwnProperty(String(hepsi.get(i).getUniqueId()))) hepsi.get(i).send("§6[" + s.ad + "] §f" + metin);
    }
}

function kur(c, p, ad)
{
    var st = p.getStates();

    if (sirketi(c, p)) { p.send("§cZaten bir şirkettesin."); return; }
    if (!/^[A-Za-z0-9çğıöşüÇĞİÖŞÜ_]{3,16}$/.test(String(ad || ""))) { p.send("§cAd 3-16 harf ve rakam olmalı, boşluksuz."); return; }

    var id = ad.toLowerCase();

    if (oku(c, id)) { p.send("§cBu adda bir şirket var."); return; }
    if (st.getNumber(PARA) < KURMA_BEDELI) { p.send("§cKurmak için " + KURMA_BEDELI + " TL gerekiyor."); return; }

    var s = { id: id, ad: ad, sahip: String(p.getUniqueId()), kasa: 0, uyeler: {} };

    s.uyeler[s.sahip] = String(p.getName());
    st.setNumber(PARA, st.getNumber(PARA) - KURMA_BEDELI);
    st.setString("rp_sirket", id);
    yaz(c, s);
    p.send("§a" + ad + " kuruldu.");
}

function davet(c, p, ad)
{
    var s = sirketi(c, p), hedef = ad ? c.getServer().getPlayer(ad) : null;

    if (!s || !sahipMi(s, p)) { p.send("§cYalnız şirket sahibi davet edebilir."); return; }
    if (!hedef) { p.send("§cOyuncu çevrimdışı."); return; }

    mappet.set("sirket_davet." + hedef.getUniqueId(), s.id);
    p.send("§7Davet gönderildi.");
    hedef.send("§6" + s.ad + " §7seni işe çağırıyor. Kabul için: §f!sirket katil");
}

function katil(c, p)
{
    var anahtar = "sirket_davet." + p.getUniqueId(), s = oku(c, String(mappet.get(anahtar) || ""));

    if (!s) { p.send("§cBekleyen davetin yok."); return; }
    if (sirketi(c, p)) { p.send("§cÖnce şimdiki şirketinden ayrıl."); return; }
    if (Object.keys(s.uyeler).length >= EN_COK_UYE) { p.send("§cŞirket dolu."); return; }

    mappet.set(anahtar, "");
    s.uyeler[String(p.getUniqueId())] = String(p.getName());
    p.getStates().setString("rp_sirket", s.id);
    yaz(c, s);
    duyur(c, s, p.getName() + " işe başladı.");
}

// Sahip ayrılırsa kasa ona ödenir ve şirket kapanır
function ayril(c, p)
{
    var s = sirketi(c, p), st = p.getStates();

    if (!s) { p.send("§cBir şirkette değilsin."); return; }

    duyur(c, s, sahipMi(s, p) ? "Şirket kapandı." : p.getName() + " işten ayrıldı.");
    st.reset("rp_sirket");

    if (!sahipMi(s, p)) { delete s.uyeler[String(p.getUniqueId())]; yaz(c, s); return; }

    c.getServer().getStates().reset(KAYIT + s.id);
    st.setNumber(PARA, st.getNumber(PARA) + s.kasa);
}

function yatir(c, p, t)
{
    var s = sirketi(c, p), n = tutarOku(t), st = p.getStates();

    if (!s) { p.send("§cBir şirkette değilsin."); return; }
    if (n < 1 || st.getNumber(PARA) < n) { p.send("§cGeçersiz tutar ya da yetersiz para."); return; }

    st.setNumber(PARA, st.getNumber(PARA) - n);
    s.kasa += n;
    yaz(c, s);
    duyur(c, s, p.getName() + " kasaya " + n + " TL koydu. Kasa: " + s.kasa + " TL");
}

function maas(c, p, t)
{
    var s = sirketi(c, p), n = tutarOku(t), alanlar = [], hepsi = c.getServer().getAllPlayers();

    if (!s || !sahipMi(s, p)) { p.send("§cYalnız şirket sahibi maaş dağıtabilir."); return; }

    for (var i = 0; i < hepsi.size(); i++)
    {
        var u = hepsi.get(i);

        if (s.uyeler.hasOwnProperty(String(u.getUniqueId())) && !u.isSame(p)) alanlar.push(u);
    }

    if (n < 1 || alanlar.length === 0) { p.send("§7Kullanım: §f!sirket maas <kişi başı tutar> §7(çevrimiçi üye olmalı)"); return; }
    if (s.kasa < n * alanlar.length) { p.send("§cKasada " + n * alanlar.length + " TL olmalı, " + s.kasa + " TL var."); return; }

    s.kasa -= n * alanlar.length;
    yaz(c, s);
    alanlar.forEach(function (u) { u.getStates().setNumber(PARA, u.getStates().getNumber(PARA) + n); });
    duyur(c, s, "Maaşlar ödendi: kişi başı " + n + " TL. Kasa: " + s.kasa + " TL");
}

function bilgi(c, p)
{
    var s = sirketi(c, p);

    if (!s) { p.send("§cBir şirkette değilsin."); return; }

    var adlar = Object.keys(s.uyeler).map(function (k) { return s.uyeler[k] + (k === s.sahip ? " (sahip)" : ""); });

    p.send("§6" + s.ad + " §7- kasa: §a" + s.kasa + " TL");
    p.send("§7Üyeler: §f" + adlar.join(", "));
}

function at(c, p, ad)
{
    var s = sirketi(c, p);

    if (!s || !sahipMi(s, p)) { p.send("§cYalnız şirket sahibi çıkarabilir."); return; }

    for (var k in s.uyeler)
    {
        if (k === s.sahip || s.uyeler[k].toLowerCase() !== String(ad || "").toLowerCase()) continue;

        duyur(c, s, s.uyeler[k] + " işten çıkarıldı.");
        delete s.uyeler[k];
        yaz(c, s);
        return;
    }

    p.send("§cBu adda bir üye yok.");
}
