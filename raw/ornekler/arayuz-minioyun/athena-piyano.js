// ATHENA PİYANO - On üç tuş, kayıt ve geri çalma.
// Gerekir: Mappet 1.3.18+ ve oyuncuda athena-ui 1.6.0+. Kurulum: main fonksiyonunu bir tuşa ya da nota bloğuna bağla.

var CALGI = "minecraft:block.note.harp";     // block.note.pling, .bass, .chime, .bell, .flute de olur
var DUYULMA = true;                          // true: çevredekiler de duyar
var EN_COK_NOTA = 80;                        // kayıt sınırı

// Sıra: perde numarası (0-12), 6 numara doğal perdedir
var BEYAZ = [[0, "Do"], [2, "Re"], [4, "Mi"], [5, "Fa"], [7, "Sol"], [9, "La"], [11, "Si"], [12, "Do"]];
var SIYAH = [[1, 0], [3, 1], [6, 3], [8, 4], [10, 5]];       // [perde, solundaki beyaz tuşun sırası]

function oku(ad)
{
    var ham = mappet.get("piyano." + ad);

    return ham ? JSON.parse(String(ham)) : { kayit: false, bas: 0, notalar: [], calan: 0 };
}

function yaz(ad, s) { mappet.set("piyano." + ad, JSON.stringify(s)); }

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;
    if (!p.hasAthenaUI()) { p.send("§cPiyano Athena UI 1.6.0 ister."); return; }

    var ui = mappet.createAthenaUI(c, "handler").id("piyano").title("Piyano").size(300, 150), i;

    for (i = 0; i < SIYAH.length; i++) ui.button("n_" + SIYAH[i][0], "#", 30 + SIYAH[i][1] * 35, 10, 26, 34);

    for (i = 0; i < BEYAZ.length; i++) ui.button("n_" + BEYAZ[i][0], BEYAZ[i][1], 11 + i * 35, 48, 32, 52).primary();

    ui.button("kayit", "Kaydet", 11, 110, 70, 18);
    ui.button("cal", "Çal", 86, 110, 70, 18);
    ui.button("kapat", "Kapat", 219, 110, 70, 18);
    ui.label("bilgi", "Bir tuşa bas", 11, 135).color("dim");

    if (!p.openAthenaUI(ui)) return;

    var ad = String(p.getName()), s = oku(ad);

    s.kayit = false;                         // kayıt sürerken kapatıldıysa yarım kalmasın
    yaz(ad, s);
}

function nota(p, perde)
{
    var ton = Math.pow(2, (perde - 6) / 12);                 // bir oktav = iki kat frekans
    var k = p.getPosition();

    if (DUYULMA) p.getWorld().playSound(CALGI, k.x, k.y, k.z, 1, ton);
    else p.playStaticSound(CALGI, 1, ton);
}

function handler(c)
{
    if (String(c.getValue("kind")) !== "button") return;

    var p = c.getSubject(), ad = String(p.getName()), ui = p.getAthenaUI();
    var id = String(c.getValue("id")), s = oku(ad);

    if (id === "kapat") { p.closeAthenaUI(); return; }

    if (id.indexOf("n_") === 0)
    {
        var perde = Number(id.substring(2));

        nota(p, perde);

        if (!s.kayit) return;

        if (s.notalar.length === 0) s.bas = Date.now();      // süre ilk notayla başlar

        s.notalar.push([Math.round((Date.now() - s.bas) / 50), perde]);      // 50 ms = 1 tick
        ui.text("bilgi", "Kayıt: " + s.notalar.length + " / " + EN_COK_NOTA + " nota");

        if (s.notalar.length >= EN_COK_NOTA) { s.kayit = false; ui.text("kayit", "Kaydet"); }
    }
    else if (id === "kayit")
    {
        s.kayit = !s.kayit;
        s.calan++;                                           // süren çalmayı durdur

        if (s.kayit) s.notalar = [];

        ui.text("kayit", s.kayit ? "Durdur" : "Kaydet");
        ui.text("bilgi", s.kayit ? "Kayıt başladı, çal!" : s.notalar.length + " nota kaydedildi");
    }
    else if (id === "cal")
    {
        if (s.notalar.length === 0) { ui.text("bilgi", "Önce bir şey kaydet"); return; }

        s.kayit = false;
        s.calan++;
        ui.text("kayit", "Kaydet");
        ui.text("bilgi", "Çalıyor...");
        yaz(ad, s);
        sirayla(c, ad, s.notalar, 0, s.calan);
        return;
    }

    yaz(ad, s);
}

// Aynı anda tek zamanlayıcı: her nota bir sonrakini zamanlar
function sirayla(c, ad, notalar, i, kimlik)
{
    var p = c.getServer().getPlayer(ad);

    if (!p || oku(ad).calan !== kimlik) return;

    nota(p, notalar[i][1]);

    if (i + 1 >= notalar.length)
    {
        var ui = p.getAthenaUI();

        if (ui && !ui.isClosed() && String(ui.getId()) === "piyano") ui.text("bilgi", "Bitti");

        return;
    }

    c.scheduleScript(Math.max(0, notalar[i + 1][0] - notalar[i][0] - 1), function (x) { sirayla(x, ad, notalar, i + 1, kimlik); });
}
