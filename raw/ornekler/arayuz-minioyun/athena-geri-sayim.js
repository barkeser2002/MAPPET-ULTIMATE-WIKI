// ETKİNLİK GERİ SAYIMI - Herkese aynı anda sayar: Athena varsa tuval, yoksa başlık gösterir.
// Kurulum: main -> yetkilinin tuşu ya da "/mp script exec @s ad", iptal -> ikinci tuş.
// Athena bölümü Mappet 1.3.18+ ve athena-ui 1.6.0+ ister; öteki oyuncular başlık görür.

var SANIYE = 10;
var BASLIK = "Etkinlik başlıyor";
var YETKILILER = ["yetkili1"];               // küçük harfle
var EKRAN = "gerisayim";

function bitince(c)                          // sayım sıfıra inince çalışır
{
    c.send("§a§lBAŞLADI! §fHerkese bol şans.");
}

function yetkiliMi(p) { return p && p.isPlayer() && YETKILILER.indexOf(String(p.getName()).toLowerCase()) >= 0; }

function main(c)
{
    if (!yetkiliMi(c.getSubject())) return;

    var jeton = String(Math.random());

    mappet.set("gerisayim.jeton", jeton);    // yeni sayım eskisini durdurur
    herkes(c, function (p) { if (p.hasAthenaUI()) ac(p); });
    say(c, SANIYE, jeton);
}

function iptal(c)
{
    if (!yetkiliMi(c.getSubject())) return;

    mappet.set("gerisayim.jeton", "");
    herkes(c, kapat);
    c.send("§cGeri sayım iptal edildi.");
}

function herkes(c, is)
{
    var liste = c.getServer().getAllPlayers();

    for (var i = 0; i < liste.size(); i++)
    {
        // Bir oyuncudaki hata ötekilerin ekranını kilitlemesin
        try { is(liste.get(i)); } catch (e) { mappet.getLogger().error("geri sayim: " + e); }
    }
}

function ac(p)
{
    // Handler yok: tıklanacak öğe yok. Tuval açıkken yürünmez; Esc'ye basan sayımı başlıktan izler.
    var ui = mappet.createAthenaUI().id(EKRAN).background(false).size(240, 120);

    ui.rect(0, 0, 240, 96).color("#B0101318");
    ui.text(BASLIK, 120, 12).align("center").color("dim");
    ui.label("sayi", String(SANIYE), 120, 34).align("center").scale(4);

    for (var i = 0; i < SANIYE; i++) ui.rect(20 + Math.floor(i * 200 / SANIYE), 82, Math.floor(200 / SANIYE) - 2, 5).id("k_" + i).color("accent");

    p.openAthenaUI(ui);
}

// Bizim ekranımız açıksa bağlamını verir, değilse null
function ekran(p)
{
    var ui = p.hasAthenaUI() ? p.getAthenaUI() : null;

    return ui && !ui.isClosed() && String(ui.getId()) === EKRAN ? ui : null;
}

function kapat(p)
{
    var ui = ekran(p);

    if (ui) ui.close();
}

function say(c, kalan, jeton)
{
    if (String(mappet.get("gerisayim.jeton")) !== jeton) return;

    if (kalan <= 0)
    {
        mappet.set("gerisayim.jeton", "");
        herkes(c, kapat);
        bitince(c);
        return;
    }

    herkes(c, function (p) { goster(p, kalan); });
    c.scheduleScript(19, function (x) { say(x, kalan - 1, jeton); });       // zamanlanmış fonksiyonun içinde 19, 20 tick eder
}

function goster(p, kalan)
{
    var ui = ekran(p), son = kalan <= 3;

    if (ui)
    {
        ui.text("sayi", String(kalan));
        ui.color("sayi", son ? "red" : "white");

        if (kalan < SANIYE) ui.color("k_" + kalan, "panel");         // sağdan bir kutu söndür
    }
    else
    {
        p.sendTitleDurations(0, 22, 4);
        p.sendTitle((son ? "§c" : "§f") + kalan);
        p.sendSubtitle("§7" + BASLIK);
    }

    p.playStaticSound("minecraft:block.note.pling", 0.7, son ? 1.8 : 1);
}
