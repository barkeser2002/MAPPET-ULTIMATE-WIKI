// ATHENA PROFİL KARTI - Can, tokluk ve seviye çubukları ekran kapanmadan canlı değişir.
// Gerekir: Mappet 1.3.18+ ve oyuncuda athena-ui 1.6.0+. Kurulum: main fonksiyonunu bir tuşa bağla.

var PARCA = 12;                              // bir çubuktaki kutu sayısı
var ARALIK = 10;                             // tick
var CUBUK = [
    { id: "can",    ad: "Can",    renk: "red",   oran: function (p) { return p.getHp() / p.getMaxHp(); },
      yazi: function (p) { return Math.ceil(p.getHp()) + " / " + Math.ceil(p.getMaxHp()); } },
    { id: "tok",    ad: "Tokluk", renk: "amber", oran: function (p) { return p.getHunger() / 20; },
      yazi: function (p) { return p.getHunger() + " / 20"; } },
    { id: "seviye", ad: "Seviye", renk: "green", oran: function (p) { return (p.getXpLevel() % 10) / 10; },
      yazi: function (p) { return String(p.getXpLevel()); } }
];

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;
    if (!p.hasAthenaUI()) { p.send("§cBu kart Athena UI 1.6.0 ister."); return; }

    var ui = mappet.createAthenaUI(c, "handler").id("profil").title("Profil").size(260, 140);

    ui.text(String(p.getName()), 12, 10).scale(1.5);
    ui.label("yer", "", 248, 14).align("right").color("dim");

    for (var i = 0; i < CUBUK.length; i++)
    {
        var y = 36 + i * 24;

        ui.text(CUBUK[i].ad, 12, y + 2).color("dim");

        // Dikdörtgenin boyu sonradan değişmez, rengi değişir: çubuk küçük kutulardan yapılır
        for (var k = 0; k < PARCA; k++) ui.rect(62 + k * 11, y, 9, 12).id(CUBUK[i].id + "_" + k).color("panel");

        ui.label(CUBUK[i].id + "_yazi", "", 248, y + 2).align("right");
    }

    ui.button("kapat", "Kapat", 90, 114, 80, 18);

    if (!p.openAthenaUI(ui)) return;

    var ad = String(p.getName()), jeton = String(Math.random());

    mappet.set("profil." + ad, jeton);       // kart yeniden açılınca eski döngü durur
    dongu(c, ad, jeton, {});
}

// eski: ekranda şu an ne olduğu. Yalnızca değişen öğe gönderilir.
function dongu(c, ad, jeton, eski)
{
    var p = c.getServer().getPlayer(ad), ui = p ? p.getAthenaUI() : null;

    if (!ui || ui.isClosed() || String(ui.getId()) !== "profil" || String(mappet.get("profil." + ad)) !== jeton) return;

    for (var i = 0; i < CUBUK.length; i++)
    {
        var b = CUBUK[i], dolu = Math.round(Math.max(0, Math.min(1, b.oran(p))) * PARCA);

        for (var k = 0; k < PARCA; k++) degistir(ui, eski, b.id + "_" + k, "renk", k < dolu ? b.renk : "panel");

        degistir(ui, eski, b.id + "_yazi", "yazi", b.yazi(p));
    }

    var konum = p.getPosition();

    degistir(ui, eski, "yer", "yazi", Math.floor(konum.x) + ", " + Math.floor(konum.y) + ", " + Math.floor(konum.z));
    // Döngü içinden n yazınca n + 1 tick beklenir
    c.scheduleScript(ARALIK - 1, function (x) { dongu(x, ad, jeton, eski); });
}

function degistir(ui, eski, id, tur, deger)
{
    if (eski[id] === deger) return;

    eski[id] = deger;

    if (tur === "renk") ui.color(id, deger);
    else ui.text(id, deger);
}

function handler(c)
{
    if (String(c.getValue("id")) === "kapat") c.getSubject().closeAthenaUI();
}
