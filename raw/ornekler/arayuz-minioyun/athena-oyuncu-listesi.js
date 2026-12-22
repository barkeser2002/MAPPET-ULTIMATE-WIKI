// ATHENA OYUNCU LİSTESİ - Sayfalı liste, sağda seçilen oyuncunun bilgisi.
// Gerekir: Mappet 1.3.18+ ve oyuncuda athena-ui 1.6.0+. Kurulum: main fonksiyonunu bir tuşa bağla.

var SATIR = 7;                               // bir sayfadaki oyuncu sayısı
var YETKILILER = ["yetkili1"];               // "Yanına git" düğmesini kullanabilenler (küçük harfle)
var KIPLER = ["Hayatta kalma", "Yaratıcı", "Macera", "İzleyici"];

function yetkiliMi(p) { return YETKILILER.indexOf(String(p.getName()).toLowerCase()) >= 0; }

function adlar(c)
{
    var liste = c.getServer().getAllPlayers(), s = [];

    for (var i = 0; i < liste.size(); i++) s.push(String(liste.get(i).getName()));

    return s.sort();
}

function oku(p)
{
    var ham = mappet.get("aoyuncu." + p.getName());

    return ham ? JSON.parse(String(ham)) : { sayfa: 0, secili: "" };
}

function yaz(p, s) { mappet.set("aoyuncu." + p.getName(), JSON.stringify(s)); }

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;
    if (!p.hasAthenaUI()) { p.send("§cBu liste Athena UI 1.6.0 ister."); return; }

    var ui = mappet.createAthenaUI(c, "handler").id("oyuncular").title("Oyuncular").size(320, 190);

    for (var i = 0; i < SATIR; i++) ui.button("s_" + i, "", 8, 8 + i * 21, 130, 18);

    ui.button("geri", "<", 8, 162, 30, 18);
    ui.label("sayfa", "", 73, 167).align("center").color("dim");
    ui.button("ileri", ">", 108, 162, 30, 18);

    ui.rect(148, 8, 164, 147);
    ui.label("b_ad", "", 158, 16).scale(1.5);

    for (i = 0; i < 4; i++) ui.label("b_" + i, "", 158, 42 + i * 16).color("dim");

    if (yetkiliMi(p)) ui.button("git", "Yanına git", 158, 128, 144, 18).primary();

    ui.button("yenile", "Yenile", 148, 162, 80, 18);
    ui.button("kapat", "Kapat", 232, 162, 80, 18);

    if (!p.openAthenaUI(ui)) return;

    yaz(p, { sayfa: 0, secili: String(p.getName()) });
    doldur(c, p);
}

// Düğmeler bir kez çizilir; sayfa değişince yalnızca yazıları değişir
function doldur(c, p)
{
    var ui = p.getAthenaUI(), s = oku(p), liste = adlar(c);
    var son = Math.max(0, Math.ceil(liste.length / SATIR) - 1);

    s.sayfa = Math.max(0, Math.min(son, s.sayfa));
    yaz(p, s);

    for (var i = 0; i < SATIR; i++)
    {
        var ad = liste[s.sayfa * SATIR + i] || "";

        ui.text("s_" + i, ad === "" ? "-" : (ad === s.secili ? "> " + ad : ad));
    }

    ui.text("sayfa", (s.sayfa + 1) + " / " + (son + 1));

    var o = s.secili === "" ? null : c.getServer().getPlayer(s.secili);

    ui.text("b_ad", o ? s.secili : "Çevrimdışı");
    ui.text("b_0", o ? "Can: " + Math.ceil(o.getHp()) + " / " + Math.ceil(o.getMaxHp()) : "");
    ui.text("b_1", o ? "Seviye: " + o.getXpLevel() : "");
    ui.text("b_2", o ? "Kip: " + (KIPLER[o.getGameMode()] || "?") : "");
    ui.text("b_3", o ? "Uzaklık: " + uzaklik(p, o) : "");
}

function uzaklik(p, o)
{
    if (o.getDimension() !== p.getDimension()) return "başka boyutta";

    var a = p.getPosition(), b = o.getPosition();
    var dx = a.x - b.x, dy = a.y - b.y, dz = a.z - b.z;

    return Math.round(Math.sqrt(dx * dx + dy * dy + dz * dz)) + " blok";
}

function handler(c)
{
    if (String(c.getValue("kind")) !== "button") return;

    var p = c.getSubject(), id = String(c.getValue("id")), s = oku(p);

    if (id === "kapat") { p.closeAthenaUI(); return; }

    if (id === "geri") s.sayfa--;
    else if (id === "ileri") s.sayfa++;
    else if (id.indexOf("s_") === 0)
    {
        var ad = adlar(c)[s.sayfa * SATIR + Number(id.substring(2))];

        if (!ad) return;

        s.secili = ad;
    }
    else if (id === "git" && yetkiliMi(p))
    {
        var o = c.getServer().getPlayer(s.secili);

        if (!o || o.getDimension() !== p.getDimension()) return;

        var k = o.getPosition();

        p.closeAthenaUI();
        p.setPosition(k.x, k.y, k.z);
        return;
    }

    yaz(p, s);
    doldur(c, p);
}
