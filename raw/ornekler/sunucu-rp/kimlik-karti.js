// kimlik-karti.js: roleplay adı, yaş ve kimlik numarası; yakındakilere gösterme
// Tetikleyici: player_chat -> main   Komutlar: !kimlik, !kimlik goster

var UZAKLIK = 5;                   // kimliği kaç blok içindekiler görür
var DEGISTIRME_BEDELI = 1000;      // ilk kayıt ücretsizdir

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var m = String(c.getValue("message") || "").trim().toLowerCase();

    if (m === "!kimlik") { c.cancel(); form(c, p); }
    else if (m === "!kimlik goster" || m === "!kimlik göster") { c.cancel(); goster(c, p); }
}

function form(c, p)
{
    var st = p.getStates(), ui = mappet.createUI(c, "handler").background();
    var kayitli = st.has("rp_kimlik_no");

    ui.label("§6§lNÜFUS MÜDÜRLÜĞÜ").rx(0.5, -90).ry(0.5, -80).wh(180, 14);
    ui.label("§7Ad").rx(0.5, -90).ry(0.5, -62).wh(180, 10);
    ui.textbox(String(st.getString("rp_ad")), 16).id("ad").rx(0.5, -90).ry(0.5, -52).wh(180, 18);
    ui.label("§7Soyad").rx(0.5, -90).ry(0.5, -30).wh(180, 10);
    ui.textbox(String(st.getString("rp_soyad")), 16).id("soyad").rx(0.5, -90).ry(0.5, -20).wh(180, 18);
    ui.label("§7Yaş").rx(0.5, -90).ry(0.5, 2).wh(180, 10);
    ui.trackpad(st.getNumber("rp_yas") || 25).id("yas").limit(18, 90, true).rx(0.5, -90).ry(0.5, 12).wh(180, 18);
    ui.button(kayitli ? "Güncelle (" + DEGISTIRME_BEDELI + " TL)" : "Kaydol").id("kaydet").rx(0.5, -90).ry(0.5, 40).wh(180, 20);
    ui.label("").id("not").rx(0.5, -90).ry(0.5, 66).wh(180, 14);

    p.openUI(ui, true);
}

// "aYŞE" -> "Ayşe"; harf dışı karakter varsa boş döner
function adDuzelt(s)
{
    s = String(s || "").trim();

    if (!/^[A-Za-zçğıöşüÇĞİÖŞÜ]{2,16}$/.test(s)) return "";

    var ilk = s.charAt(0), kalan = s.substring(1);

    ilk = ilk === "i" ? "İ" : ilk === "ı" ? "I" : ilk.toUpperCase();

    return ilk + kalan.replace(/I/g, "ı").replace(/İ/g, "i").toLowerCase();
}

function handler(c)
{
    var p = c.getSubject(), ctx = p.getUIContext();

    if (!ctx || ctx.isClosed() || String(ctx.getLast()) !== "kaydet") return;

    var d = ctx.getData(), st = p.getStates(), kayitli = st.has("rp_kimlik_no");
    var ad = adDuzelt(d.getString("ad")), soyad = adDuzelt(d.getString("soyad")), yas = Math.floor(d.getDouble("yas"));

    if (!ad || !soyad) { ctx.get("not").label("§cAd ve soyad 2-16 harf olmalı."); return; }
    if (!(yas >= 18 && yas <= 90)) { ctx.get("not").label("§cYaş 18 ile 90 arasında olmalı."); return; }

    if (kayitli)
    {
        if (st.getNumber("rp_para") < DEGISTIRME_BEDELI) { ctx.get("not").label("§cParan yetmiyor."); return; }

        st.setNumber("rp_para", st.getNumber("rp_para") - DEGISTIRME_BEDELI);
    }
    else st.setNumber("rp_kimlik_no", 10000 + c.getServer().getStates().add("rp_kimlik_sayac", 1));

    st.setString("rp_ad", ad);
    st.setString("rp_soyad", soyad);
    st.setNumber("rp_yas", yas);
    p.closeUI();
    p.send("§aKimliğin hazır. Göstermek için: §f!kimlik goster");
}

function goster(c, p)
{
    var st = p.getStates();

    if (!st.has("rp_kimlik_no")) { p.send("§cKimliğin yok. Çıkarmak için: §f!kimlik"); return; }

    var pos = p.getPosition(), yakin = c.getWorld().getEntities(pos.x, pos.y, pos.z, UZAKLIK);
    var satirlar = [
        "§8§m                              ",
        "§6§lKİMLİK KARTI §7No: §f" + Math.floor(st.getNumber("rp_kimlik_no")),
        "§7Ad Soyad: §f" + st.getString("rp_ad") + " " + st.getString("rp_soyad"),
        "§7Yaş: §f" + Math.floor(st.getNumber("rp_yas")) + "   §7Meslek: §f" + (String(st.getString("rp_meslek")) || "yok"),
        "§8§m                              "
    ];

    for (var i = 0; i < yakin.size(); i++)
    {
        var e = yakin.get(i);

        if (e.isPlayer()) satirlar.forEach(function (s) { e.send(s); });
    }
}
