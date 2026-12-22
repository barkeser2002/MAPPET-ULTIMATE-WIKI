// REHBER KİTABI - Solda konu listesi ve arama, sağda seçilen konunun metni.
// Kurulum: main fonksiyonunu bir kitaba (eşya tetikleyicisi), tuşa ya da NPC'ye bağla.

var W = 380, H = 210;                        // panel boyutu

// Metin satırları "\n" ile birleştirilir; § renk kodları kullanılabilir.
var SAYFALAR = [
    { baslik: "Başlangıç", metin: ["§eSunucuya hoş geldin!", "", "İlk iş olarak kuralları oku, sonra",
        "şehir merkezindeki rehber NPC ile konuş.", "", "Yardım istersen sohbete §f.yardım §7yaz."] },
    { baslik: "Kurallar", metin: ["§c1.§7 Saygılı ol, küfür etme.", "§c2.§7 Hile ve açık kullanma.",
        "§c3.§7 Rolden çıkma.", "§c4.§7 İzinsiz bina yıkma."] },
    { baslik: "Meslekler", metin: ["§aMadenci:§7 cevher çıkarır, satar.", "§aÇiftçi:§7 tarla eker, yemek yapar.",
        "§aMuhafız:§7 şehri korur, maaş alır.", "", "Meslek seçmek için belediyeye git."] },
    { baslik: "Ekonomi", metin: ["Para birimi §6altındır§7.", "", "Pazar her gün açıktır. Satış yaparken",
        "fiyatları karşılaştırmayı unutma."] }
];

function basliklar(arama)
{
    var sonuc = [], q = sade(arama);

    for (var i = 0; i < SAYFALAR.length; i++)
    {
        var havuz = sade(SAYFALAR[i].baslik + " " + SAYFALAR[i].metin.join(" "));

        if (q === "" || havuz.indexOf(q) >= 0) sonuc.push(SAYFALAR[i].baslik);
    }

    return sonuc.length > 0 ? sonuc : ["(sonuç yok)"];
}

// Türkçe harfleri sadeleştirir: "ÇİFTÇİ" araması "çiftçi" metnini de bulur
function sade(t)
{
    return String(t).replace(/İ/g, "i").replace(/I/g, "i").toLowerCase()
        .replace(/ı/g, "i").replace(/ş/g, "s").replace(/ğ/g, "g")
        .replace(/ü/g, "u").replace(/ö/g, "o").replace(/ç/g, "c").replace(/§./g, "").trim();
}

function metinBul(baslik)
{
    for (var i = 0; i < SAYFALAR.length; i++)
    {
        if (SAYFALAR[i].baslik === baslik) return "§7" + SAYFALAR[i].metin.join("\n§7");
    }

    return "§8Aramana uyan bir konu bulunamadı.";
}

function main(c)
{
    var p = c.getPlayer();                   // NPC'ye tıklanınca subject NPC'dir, bu yöntem oyuncuyu verir

    if (!p) return;

    var ui = mappet.createUI(c, "handler").background();
    var g = ui.graphics().rxy(0.5, 0.5).wh(W, H).anchor(0.5);
    var sol = -W / 2, ust = -H / 2;

    g.rect(0, 0, W, H, 0xf0211a14);
    g.rect(0, 0, 124, H, 0xf02d241b);
    g.rect(0, 0, W, 2, 0xffc9a227);
    g.text("§lREHBER", 62, 10, 0xffc9a227, 0.5, 0);

    ui.textbox("", 24).id("ara").updateDelay(200)
        .rx(0.5, sol + 8).ry(0.5, ust + 26).wh(108, 18).tooltip("Konu ya da kelime ara");
    ui.stringList(basliklar(""), 0).id("liste")
        .rx(0.5, sol + 8).ry(0.5, ust + 50).wh(108, H - 60);
    ui.label("§l" + SAYFALAR[0].baslik).id("baslik")
        .rx(0.5, sol + 136).ry(0.5, ust + 10).wh(W - 148, 12).color(0xffffff);
    ui.text(metinBul(SAYFALAR[0].baslik)).id("metin")
        .rx(0.5, sol + 136).ry(0.5, ust + 32).wh(W - 148, H - 44);

    p.openUI(ui, true);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var son = String(ctx.getLast() || "");
    var data = ctx.getData();

    if (son === "ara")
    {
        var bulunan = basliklar(data.getString("ara"));

        ctx.get("liste").setValues(bulunan).selected(0);
        goster(ctx, bulunan[0]);
    }
    else if (son === "liste") goster(ctx, String(data.getString("liste")));
}

function goster(ctx, baslik)
{
    ctx.get("baslik").label("§l" + baslik);
    ctx.get("metin").label(metinBul(baslik));
}
