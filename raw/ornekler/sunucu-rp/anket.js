// anket.js: yöneticinin açtığı anket; oyuncular tıklayarak oy verir, süre bitince sonuç yazılır
// Tetikleyiciler: player_chat -> main, server_tick (Frequency 20) -> sure
// Komutlar: !anket ac <dakika> <soru> | <seçenek> | <seçenek>, !anket bitir, !anket, !oy <no>

var EN_COK_SECENEK = 5;
var KAYIT = "rp_anket", SONUC = "rp_anket_sonuc";

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ek = String(c.getValue("message") || "").trim().split(/\s+/), komut = ek[0].toLowerCase(), alt = String(ek[1] || "").toLowerCase();

    if (komut !== "!anket" && komut !== "!oy") return;

    c.cancel();

    if (komut === "!oy") oyVer(c, p, sayi(alt, 2));
    else if (alt === "ac" || alt === "aç") baslat(c, p, sayi(ek[2], 4), ek.slice(3).join(" "));
    else if (alt === "bitir") bitir(c, p);
    else goster(c, p, oku(c));
}

// En çok hane basamaklı tam sayı; değilse 0
function sayi(s, hane)
{
    s = String(s || "");

    return /^\d+$/.test(s) && s.length <= hane ? parseInt(s, 10) : 0;
}

function oku(c)
{
    var ham = String(c.getServer().getStates().getString(KAYIT));

    return ham ? JSON.parse(ham) : null;
}

function yaz(c, a)
{
    c.getServer().getStates().setString(KAYIT, JSON.stringify(a));
}

function yetkiliMi(p)
{
    if (p.getStates().getNumber("rp_yetkili") === 1) return true;

    p.send("§cBu komut için yetkin yok.");

    return false;
}

function baslat(c, p, dk, metin)
{
    if (!yetkiliMi(p)) return;
    if (oku(c)) { p.send("§cAçık bir anket var: §f!anket bitir"); return; }

    var parca = metin.split("|").map(function (s) { return s.trim(); }).filter(function (s) { return s !== ""; });

    if (dk < 1 || dk > 1440 || parca.length < 3 || parca.length > EN_COK_SECENEK + 1)
    {
        p.send("§7Kullanım: §f!anket ac 5 Hangi harita? | Orman | Çöl");
        p.send("§7Süre 1-1440 dakika, seçenek sayısı 2-" + EN_COK_SECENEK + ".");
        return;
    }

    var a = { soru: parca[0], secenek: parca.slice(1), oy: {}, bitis: Date.now() + dk * 60000 }, hepsi = c.getServer().getAllPlayers();

    yaz(c, a);

    for (var i = 0; i < hepsi.size(); i++) goster(c, hepsi.get(i), a);
}

function bitir(c, p)
{
    if (!yetkiliMi(p)) return;

    var a = oku(c);

    if (a) sonuc(c, a);
    else p.send("§7Açık anket yok.");
}

function goster(c, p, a)
{
    if (!a)
    {
        var eski = String(c.getServer().getStates().getString(SONUC));

        p.send("§7Açık anket yok." + (eski ? " Son anket:" : ""));

        if (eski) JSON.parse(eski).forEach(function (s) { p.send(s); });

        return;
    }

    p.send("§6[Anket] §f" + a.soru);

    for (var i = 0; i < a.secenek.length; i++)
    {
        var m = mappet.createCompound();

        m.setString("text", "§e " + (i + 1) + ") §f" + a.secenek[i] + (a.oy[String(p.getUniqueId())] === i ? " §a(oyun)" : ""));
        m.setNBT("clickEvent", '{action:"run_command",value:"!oy ' + (i + 1) + '"}');
        p.sendRaw(m);
    }
}

function oyVer(c, p, no)
{
    var a = oku(c);

    if (!a) { p.send("§7Açık anket yok."); return; }
    if (no < 1 || no > a.secenek.length) { p.send("§7Kullanım: §f!oy <1-" + a.secenek.length + ">"); return; }

    a.oy[String(p.getUniqueId())] = no - 1;                 // tekrar oy veren eski oyunu değiştirir
    yaz(c, a);
    p.send("§aOyun kaydedildi: §f" + a.secenek[no - 1]);
}

function sure(c)
{
    var a = oku(c);

    if (a && Date.now() > a.bitis) sonuc(c, a);
}

function sonuc(c, a)
{
    var sayilar = a.secenek.map(function () { return 0; }), toplam = 0, hepsi = c.getServer().getAllPlayers(), st = c.getServer().getStates();

    for (var id in a.oy) { sayilar[a.oy[id]]++; toplam++; }

    var satirlar = ["§6[Anket bitti] §f" + a.soru].concat(a.secenek.map(function (s, i)
    {
        return "§e " + s + "§7: §f" + sayilar[i] + " oy §7(%" + (toplam ? Math.round(sayilar[i] * 100 / toplam) : 0) + ")";
    }));

    st.reset(KAYIT);
    st.setString(SONUC, JSON.stringify(satirlar));         // süre dolduğunda çevrimiçi olmayanlar !anket ile görür

    for (var i = 0; i < hepsi.size(); i++) satirlar.forEach(function (s) { hepsi.get(i).send(s); });
}
