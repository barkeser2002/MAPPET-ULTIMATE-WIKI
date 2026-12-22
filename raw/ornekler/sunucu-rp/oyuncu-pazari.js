// oyuncu-pazari.js: oyuncuların birbirine eşya sattığı ilan pazarı
// Tetikleyici: player_chat -> main   Komutlar: !ilan <fiyat>, !pazar

var PARA = "rp_para", KAYIT = "rp_ilanlar";
var EN_COK_ILAN = 5;               // kişi başı
var EN_COK_TOPLAM = 100;
var KOMISYON = 0.05;               // satıcıdan kesilen pay

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var m = String(c.getValue("message") || "").trim().toLowerCase();

    if (m === "!pazar") { c.cancel(); menuAc(c, p, "§7Bir ilan seç."); }
    else if (m === "!ilan" || m.indexOf("!ilan ") === 0) { c.cancel(); ilanVer(c, p, m.substring(6).trim()); }
}

function ilanlar(c)
{
    var st = c.getServer().getStates(), ham = String(st.getString(KAYIT));

    try { return JSON.parse(ham || "[]"); }
    catch (e)
    {
        // Eşyalar bu kayıtta duruyor: üstüne yazmadan önce bir kopyasını sakla
        st.setString(KAYIT + "_bozuk", ham);
        st.reset(KAYIT);
        mappet.getLogger().error("oyuncu-pazari: kayıt bozuk, kopyası " + KAYIT + "_bozuk içinde");

        return [];
    }
}

function kaydet(c, liste)
{
    c.getServer().getStates().setString(KAYIT, JSON.stringify(liste));
}

function ilanVer(c, p, s)
{
    var fiyat = /^\d{1,9}$/.test(s) ? parseInt(s, 10) : 0;
    var esya = p.getMainItem(), liste = ilanlar(c), kimlik = String(p.getUniqueId());
    var benim = liste.filter(function (i) { return i.satici === kimlik; }).length;

    if (fiyat < 1) { p.send("§7Satacağın eşyayı eline al ve yaz: §f!ilan <fiyat>"); return; }
    if (esya.isEmpty()) { p.send("§cElin boş."); return; }
    if (benim >= EN_COK_ILAN) { p.send("§cEn çok " + EN_COK_ILAN + " ilan verebilirsin."); return; }
    if (liste.length >= EN_COK_TOPLAM) { p.send("§cPazar dolu, sonra dene."); return; }

    liste.push({
        no: Math.floor(c.getServer().getStates().add("rp_ilan_sayac", 1)),
        satici: kimlik, saticiAd: String(p.getName()), fiyat: fiyat,
        ad: String(esya.getDisplayName()).replace(/§./g, ""), adet: esya.getCount(),
        nbt: String(esya.serialize().stringify())
    });

    p.setMainItem(mappet.createItem("minecraft:air"));
    kaydet(c, liste);
    p.send("§aİlan verildi: " + fiyat + " TL. Vazgeçersen !pazar menüsünden geri al.");
}

function menuAc(c, p, not)
{
    var liste = ilanlar(c);
    var satirlar = liste.map(function (i)
    {
        return "#" + i.no + "  " + i.adet + "x " + i.ad + "  §a" + i.fiyat + " TL  §7" + i.saticiAd;
    });

    if (satirlar.length === 0) satirlar = ["(ilan yok)"];

    // Menüde görünen ilanların numaralarını sakla: liste bu arada değişebilir
    mappet.set("pazar." + p.getUniqueId(), liste.map(function (i) { return i.no; }).join(","));

    var ui = mappet.createUI(c, "handler").background();

    ui.label("§6§lOYUNCU PAZARI").rx(0.5, -150).ry(0.5, -110).wh(300, 14);
    ui.stringList(satirlar, 0).id("ilan").background(0x88000000).rx(0.5, -150).ry(0.5, -92).wh(300, 130);
    ui.button("Satın al").id("al").rx(0.5, -150).ry(0.5, 46).wh(146, 20);
    ui.button("İlanımı geri al").id("geri").rx(0.5, 4).ry(0.5, 46).wh(146, 20);
    ui.label(not).rx(0.5, -150).ry(0.5, 72).wh(300, 14);

    p.openUI(ui, true);
}

function handler(c)
{
    var p = c.getSubject(), ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var son = String(ctx.getLast() || "");

    if (son !== "al" && son !== "geri") return;

    var nolar = String(mappet.get("pazar." + p.getUniqueId()) || "").split(",");
    var no = parseInt(nolar[ctx.getData().getInt("ilan.index")], 10);

    menuAc(c, p, islem(c, p, no, son));
}

function islem(c, p, no, tur)
{
    var liste = ilanlar(c), sira = -1;

    for (var i = 0; i < liste.length; i++) if (liste[i].no === no) sira = i;

    if (sira < 0) return "§cBu ilan artık yok.";

    var ilan = liste[sira], benim = ilan.satici === String(p.getUniqueId()), st = p.getStates();

    if (tur === "geri" && !benim) return "§cBu ilan senin değil.";
    if (tur === "al" && benim) return "§cKendi ilanını alamazsın.";
    if (tur === "al" && st.getNumber(PARA) < ilan.fiyat) return "§cParan yetmiyor.";

    var esya = mappet.createItemNBT(ilan.nbt);

    if (!esya || esya.isEmpty()) return "§cEşya oluşturulamadı, yöneticiye haber ver.";

    // İlan önce silinir: aynı eşya iki kişiye verilmez
    liste.splice(sira, 1);
    kaydet(c, liste);

    if (tur === "al")
    {
        st.setNumber(PARA, st.getNumber(PARA) - ilan.fiyat);
        saticiyaOde(c, ilan);
    }

    p.giveItem(esya, true, true);

    return tur === "al" ? "§aSatın aldın: " + ilan.ad : "§aİlan geri alındı.";
}

// Satıcı çevrimdışıysa para sunucu state'inde bekler; cuzdan.js girişte aktarır
function saticiyaOde(c, ilan)
{
    var tutar = Math.floor(ilan.fiyat * (1 - KOMISYON));
    var satici = c.getServer().getEntity(ilan.satici);

    if (satici && satici.isPlayer())
    {
        satici.getStates().setNumber(PARA, satici.getStates().getNumber(PARA) + tutar);
        satici.send("§a" + ilan.ad + " satıldı: +" + tutar + " TL");
    }
    else c.getServer().getStates().add("rp_bekleyen." + ilan.satici, tutar);
}
