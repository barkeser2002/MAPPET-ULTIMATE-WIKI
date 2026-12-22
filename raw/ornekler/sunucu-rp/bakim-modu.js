// bakim-modu.js: açıkken yalnız yetkililer girebilir; içeridekilere geri sayım
// Tetikleyiciler: player_chat -> main (!bakim ac [saniye], !bakim kapat), player_login -> giris

var ANAHTAR = "rp_bakim";
var MESAJ = "Sunucu bakımda, biraz sonra tekrar dene.";    // kick komutuna gider: kullanıcı metni koyma

function yetkili(p)
{
    return p.getStates().getNumber("rp_yetkili") === 1;
}

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ek = String(c.getValue("message") || "").trim().toLowerCase().split(/\s+/);

    if (ek[0] !== "!bakim") return;

    c.cancel();

    if (!yetkili(p)) { p.send("§cBu komut için yetkin yok."); return; }

    var st = c.getServer().getStates();

    if (ek[1] === "kapat")
    {
        st.reset(ANAHTAR);
        p.send("§aBakım bitti, herkes girebilir.");
    }
    else if (ek[1] === "ac" && /^\d{1,4}$/.test(ek[2] || "30"))
    {
        var tur = (Number(mappet.get("bakim.tur")) || 0) + 1;

        mappet.set("bakim.tur", tur);
        st.setNumber(ANAHTAR, 1);                                 // geri sayım sürerken de yeni giriş olmaz
        say(c, parseInt(ek[2] || "30", 10), tur);
    }
    else p.send("§7Kullanım: §f!bakim ac [saniye] §7ya da §f!bakim kapat");
}

// Her saniye bir azalır; bakım kapatılırsa ya da yeni bir geri sayım başlarsa eskisi durur
function say(c, kalan, tur)
{
    if (c.getServer().getStates().getNumber(ANAHTAR) !== 1 || Number(mappet.get("bakim.tur")) !== tur) return;

    if (kalan <= 0) { bosalt(c); return; }

    if (kalan % 10 === 0 || kalan <= 5)
    {
        var hepsi = c.getServer().getAllPlayers();

        for (var i = 0; i < hepsi.size(); i++) hepsi.get(i).send("§c[Bakım] §f" + kalan + " saniye sonra sunucu bakıma giriyor.");
    }

    c.scheduleScript(20, function (e) { say(e, kalan - 1, tur); });
}

function bosalt(c)
{
    var hepsi = c.getServer().getAllPlayers(), adlar = [];

    // Atma sırasında liste değişir: önce adları topla
    for (var i = 0; i < hepsi.size(); i++) if (!yetkili(hepsi.get(i))) adlar.push(String(hepsi.get(i).getName()));

    adlar.forEach(function (ad) { c.executeCommand("kick " + ad + " " + MESAJ); });
}

function giris(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer() || c.getServer().getStates().getNumber(ANAHTAR) !== 1) return;

    if (yetkili(p)) { p.send("§c[Bakım] §7Bakım modu açık."); return; }

    var ad = String(p.getName());

    // Giriş tamamlanmadan atma; bu arada bakım bitmiş olabilir
    c.scheduleScript(10, function (e)
    {
        var acik = e.getServer().getStates().getNumber(ANAHTAR) === 1;

        if (acik && e.getServer().getPlayer(ad)) e.executeCommand("kick " + ad + " " + MESAJ);
    });
}
