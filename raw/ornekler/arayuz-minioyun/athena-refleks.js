// ATHENA REFLEKS TESTİ - Düğme "BAS!" olunca tıkla; beş turun ortalaması rekora yazılır.
// Gerekir: Mappet 1.3.18+ ve oyuncuda athena-ui 1.6.0+. Kurulum: main fonksiyonunu bir tuşa bağla.

var TUR = 5;
var EN_AZ = 25, EN_COK = 90;                 // yeşil olana kadar beklenen süre (tick)
var ERKEN_CEZA = 500;                        // erken basınca yazılan süre (ms)

function oku(ad)
{
    var ham = mappet.get("refleks." + ad);

    return ham ? JSON.parse(String(ham)) : null;
}

function yaz(ad, s) { mappet.set("refleks." + ad, JSON.stringify(s)); }

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;
    if (!p.hasAthenaUI()) { p.send("§cBu test Athena UI 1.6.0 ister."); return; }

    var ui = mappet.createAthenaUI(c, "handler").id("refleks").title("Refleks testi").size(240, 150);

    ui.rect(20, 14, 200, 8).id("isik").color("panel");
    ui.button("bas", "BAŞLA", 20, 26, 200, 46).primary();

    for (var i = 0; i < TUR; i++) ui.label("t_" + i, "-", 40 + i * 40, 86).align("center").color("dim");

    ui.label("sonuc", "", 120, 108).align("center").scale(1.25);
    ui.label("rekor", rekorYazisi(p), 120, 130).align("center").color("dim");

    if (p.openAthenaUI(ui)) yaz(String(p.getName()), { evre: "hazir", sureler: [], yesil: 0, jeton: Math.floor(Math.random() * 1e9) });
}

function rekorYazisi(p)
{
    var r = p.getStates().getNumber("refleks_rekor");

    return r > 0 ? "En iyi ortalama: " + r + " ms" : "Henüz rekor yok";
}

function bekle(c, p, s)
{
    var ad = String(p.getName()), ui = p.getAthenaUI();
    var jeton = ++s.jeton;                   // aşağıda saklanır; erken basılırsa eski bekleme geçersiz olur

    s.evre = "bekle";
    ui.color("isik", "red");
    ui.text("bas", "BEKLE...");
    c.scheduleScript(EN_AZ + Math.floor(Math.random() * (EN_COK - EN_AZ)), function (x) { yesilYak(x, ad, jeton); });
}

function yesilYak(c, ad, jeton)
{
    var p = c.getServer().getPlayer(ad), s = oku(ad), ui = p ? p.getAthenaUI() : null;

    if (!ui || ui.isClosed() || !s || s.evre !== "bekle" || s.jeton !== jeton) return;

    ui.color("isik", "green");
    ui.text("bas", "BAS!");
    s.evre = "yesil";
    s.yesil = Date.now();
    yaz(ad, s);
}

function handler(c)
{
    var p = c.getSubject(), ad = String(p.getName()), s = oku(ad), ui = p.getAthenaUI();

    if (String(c.getValue("id")) !== "bas" || !s) return;

    if (s.evre === "hazir")
    {
        s.sureler = [];
        ui.text("sonuc", "");

        for (var i = 0; i < TUR; i++) { ui.text("t_" + i, "-"); ui.color("t_" + i, "dim"); }

        bekle(c, p, s);
    }
    else
    {
        var erken = s.evre === "bekle";
        var ms = erken ? ERKEN_CEZA : Date.now() - s.yesil;
        var no = s.sureler.length;

        s.sureler.push(ms);
        ui.text("t_" + no, erken ? "erken" : String(ms));
        ui.color("t_" + no, erken ? "red" : (ms < 300 ? "green" : "text"));
        p.playStaticSound(erken ? "minecraft:block.note.bass" : "minecraft:block.note.pling", 0.6, erken ? 0.6 : 1.5);

        if (s.sureler.length < TUR) bekle(c, p, s);
        else bitir(p, ui, s);
    }

    yaz(ad, s);
}

function bitir(p, ui, s)
{
    var toplam = 0, st = p.getStates();

    for (var i = 0; i < s.sureler.length; i++) toplam += s.sureler[i];

    var ort = Math.round(toplam / s.sureler.length), rekor = st.getNumber("refleks_rekor");

    if (rekor === 0 || ort < rekor) st.setNumber("refleks_rekor", ort);

    s.evre = "hazir";
    s.jeton++;
    ui.color("isik", "panel");
    ui.text("bas", "TEKRAR");
    ui.text("sonuc", "Ortalama: " + ort + " ms");
    ui.text("rekor", rekorYazisi(p));
}
