// hediye-kodu.js: yöneticinin oluşturduğu tek ya da çok kullanımlık kodlar
// Tetikleyici: player_chat -> main
// Komutlar: !kod <kod>, !kod olustur <kod> <para> <kişi sayısı> [gün], !kod liste, !kod sil <kod>

var PARA = "rp_para", KAYIT = "rp_kodlar";
var DENEME_ARASI = 5000;           // kod tahmin etmeyi zorlaştırır
var KOMUTLAR = ["OLUSTUR", "LISTE", "SIL"];

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ek = sade(String(c.getValue("message") || "").trim()).split(/\s+/);

    if (ek[0] !== "!KOD") return;

    c.cancel();

    if (KOMUTLAR.indexOf(ek[1]) >= 0) yonet(c, p, ek);
    else if (ek[1]) kullan(c, p, ek[1]);
    else p.send("§7Kullanım: §f!kod <kod>");
}

// Büyük harf ve Türkçe harf farkını yok sayar: "yılbaşı" ile "YILBASI" aynı kod
function sade(s)
{
    return s.toUpperCase().replace(/[İŞĞÜÖÇ]/g, function (h) { return "ISGUOC".charAt("İŞĞÜÖÇ".indexOf(h)); });
}

function oku(c)
{
    try { return JSON.parse(String(c.getServer().getStates().getString(KAYIT)) || "{}"); }
    catch (e) { return {}; }
}

function yaz(c, k)
{
    c.getServer().getStates().setString(KAYIT, JSON.stringify(k));
}

function kullan(c, p, kod)
{
    var st = p.getStates(), hepsi = oku(c), isaret = "rp_kod." + kod;

    if (st.getNumber("rp_kod_an") + DENEME_ARASI > Date.now()) { p.send("§cBiraz bekle."); return; }

    st.setNumber("rp_kod_an", Date.now());

    var k = hepsi.hasOwnProperty(kod) ? hepsi[kod] : null;

    // Yanlış, bitmiş ve süresi geçmiş kod için aynı yanıt
    if (!k || k.sayi >= k.sinir || (k.bitis && Date.now() > k.bitis)) { p.send("§cBu kod geçersiz."); return; }

    // Kullanan listesi sunucuda büyümesin: işaret oyuncunun kendi state'inde durur
    if (st.getNumber(isaret) === k.no) { p.send("§cBu kodu zaten kullandın."); return; }

    st.setNumber(isaret, k.no);
    k.sayi++;
    yaz(c, hepsi);
    st.setNumber(PARA, st.getNumber(PARA) + k.para);
    p.send("§aKod kabul edildi: §f+" + k.para + " TL");
    p.playStaticSound("minecraft:entity.player.levelup", 0.7, 1.3);
}

function yonet(c, p, ek)
{
    if (p.getStates().getNumber("rp_yetkili") !== 1) { p.send("§cBu komut için yetkin yok."); return; }

    var hepsi = oku(c), kod = String(ek[2] || "");

    if (ek[1] === "OLUSTUR") { olustur(c, p, hepsi, ek); return; }

    if (ek[1] === "SIL")
    {
        if (!hepsi.hasOwnProperty(kod)) { p.send("§cBöyle bir kod yok."); return; }

        delete hepsi[kod];
        yaz(c, hepsi);
        p.send("§7Silindi: " + kod);
        return;
    }

    for (var ad in hepsi)
    {
        var k = hepsi[ad];

        p.send("§e" + ad + " §7" + k.para + " TL, " + k.sayi + "/" + k.sinir + (k.bitis && Date.now() > k.bitis ? " §c(süresi doldu)" : ""));
    }

    if (!Object.keys(hepsi).length) p.send("§7Kod yok.");
}

function olustur(c, p, hepsi, ek)
{
    var kod = String(ek[2] || ""), para = sayi(ek[3], 7), sinir = sayi(ek[4], 4), gun = ek[5] ? sayi(ek[5], 3) : 0;

    if (!/^[A-Z0-9]{4,16}$/.test(kod) || KOMUTLAR.indexOf(kod) >= 0 || !para || !sinir || (ek[5] && !gun))
    {
        p.send("§7Kullanım: §f!kod olustur <kod> <para> <kişi sayısı> [gün]");
        p.send("§7Kod 4-16 harf ya da rakam olmalı.");
        return;
    }

    // Üstüne yazmak kodu kullanmış oyunculara ikinci hak verirdi
    if (hepsi.hasOwnProperty(kod)) { p.send("§cBu kod zaten var. Önce sil: §f!kod sil " + kod); return; }

    hepsi[kod] = { no: Date.now(), para: para, sinir: sinir, sayi: 0, bitis: gun ? Date.now() + gun * 86400000 : 0 };
    yaz(c, hepsi);
    p.send("§aKod hazır: §f" + kod + (gun ? " §7(" + gun + " gün)" : ""));
}

// En çok hane basamaklı tam sayı; değilse 0
function sayi(s, hane)
{
    s = String(s || "");

    return /^\d+$/.test(s) && s.length <= hane ? parseInt(s, 10) : 0;
}
