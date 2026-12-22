// rapor-sistemi.js: oyuncudan yetkiliye rapor, yetkiliye liste ekranı
// Tetikleyici: player_chat -> main   Komutlar: !rapor <oyuncu> <sebep>, !raporlar

var KAYIT = "rp_raporlar";
var ARA_MS = 60000, EN_COK = 100;

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ek = String(c.getValue("message") || "").trim().split(/\s+/), komut = ek[0].toLowerCase();

    if (komut !== "!rapor" && komut !== "!raporlar") return;

    c.cancel();

    if (komut === "!rapor") raporla(c, p, ek[1], ek.slice(2).join(" "));
    else if (yetkili(p)) menuAc(c, p, "§7Bir rapor seç.");
    else p.send("§cBu komut için yetkin yok.");
}

function yetkili(p)
{
    return p.getStates().getNumber("rp_yetkili") === 1;
}

function oku(c)
{
    try { return JSON.parse(String(c.getServer().getStates().getString(KAYIT)) || "[]"); }
    catch (e) { return []; }
}

function yaz(c, l)
{
    c.getServer().getStates().setString(KAYIT, JSON.stringify(l));
}

function raporla(c, p, ad, sebep)
{
    var st = p.getStates(), h = ad ? c.getServer().getPlayer(ad) : null;

    if (!h || sebep.length < 5) { p.send("§7Kullanım: §f!rapor <çevrimiçi oyuncu> <sebep>"); return; }
    if (h.isSame(p)) { p.send("§cKendini raporlayamazsın."); return; }
    if (Date.now() - st.getNumber("rp_rapor_an") < ARA_MS) { p.send("§cDakikada bir rapor gönderebilirsin."); return; }

    st.setNumber("rp_rapor_an", Date.now());

    var pos = h.getPosition(), l = oku(c), onceki = l[l.length - 1];

    // Aynı milisaniyede gelen iki rapor aynı numarayı almasın
    var no = onceki ? Math.max(Date.now(), onceki.no + 1) : Date.now();

    l.push({ no: no, eden: String(p.getName()), kim: String(h.getName()), sebep: sebep.slice(0, 120), x: pos.x, y: pos.y, z: pos.z, boyut: h.getDimension() });

    if (l.length > EN_COK) l.shift();

    yaz(c, l);
    p.send("§aRaporun yetkililere iletildi.");

    var hepsi = c.getServer().getAllPlayers();

    for (var i = 0; i < hepsi.size(); i++)
    {
        if (!yetkili(hepsi.get(i))) continue;

        hepsi.get(i).send("§c[Rapor] §f" + p.getName() + " §7-> §f" + h.getName() + "§7: " + sebep.slice(0, 120) + " §8(!raporlar)");
        hepsi.get(i).playStaticSound("minecraft:block.note.pling", 1, 0.8);
    }
}

function menuAc(c, p, not)
{
    var l = oku(c), ui = mappet.createUI(c, "handler").background();
    var satirlar = l.map(function (r) { return r.kim + " (" + r.eden + ")"; });

    mappet.set("rapor.sira." + p.getUniqueId(), l.map(function (r) { return r.no; }));

    ui.label("§6§lRAPORLAR §7" + l.length).rx(0.5, -150).ry(0.5, -100).wh(200, 14);
    ui.stringList(satirlar).id("liste").background().rx(0.5, -150).ry(0.5, -82).wh(140, 150);
    ui.text(not).id("ayrinti").rx(0.5, 0).ry(0.5, -82).wh(150, 90);
    ui.button("Olay yerine git").id("git").rx(0.5, 0).ry(0.5, 24).wh(150, 20);
    ui.button("§aÇözüldü, sil").id("kapat").rx(0.5, 0).ry(0.5, 48).wh(150, 20);

    p.openUI(ui, true);
}

function handler(c)
{
    var p = c.getSubject(), ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;
    if (!yetkili(p)) { p.closeUI(); return; }                    // ekran açıkken yetkisi alınmış olabilir

    // Seçim yokken de index 0 gelir: metin boşsa ilk raporu seçilmiş sanma
    if (!String(ctx.getData().getString("liste"))) { ctx.get("ayrinti").label("§eÖnce listeden bir rapor seç."); return; }

    // Liste ekran açıkken değişmiş olabilir: sıraya değil rapor numarasına bak
    var son = String(ctx.getLast() || ""), no = (mappet.get("rapor.sira." + p.getUniqueId()) || [])[ctx.getData().getInt("liste.index")];
    var l = oku(c), r = l.filter(function (q) { return q.no === no; })[0];

    if (!r) { menuAc(c, p, "§7Bu rapor artık yok."); return; }

    if (son === "liste")
    {
        var dk = Math.round((Date.now() - r.no) / 60000);

        ctx.get("ayrinti").label("§e" + r.kim + "§r\n§7Bildiren: §f" + r.eden + "\n§7" + dk + " dakika önce\n\n§f" + r.sebep);
    }
    else if (son === "git")
    {
        // setDimension yalnız -1, 0 ve 1 kabul eder
        if (p.getDimension() !== r.boyut && Math.abs(r.boyut) > 1) { ctx.get("ayrinti").label("§cOlay özel bir boyutta, ışınlanılamıyor."); return; }
        if (p.getDimension() !== r.boyut) p.setDimension(r.boyut);

        p.closeUI();
        p.dismount();
        p.setPosition(r.x, r.y, r.z);
        p.setFallDistance(0);
    }
    else if (son === "kapat")
    {
        yaz(c, l.filter(function (q) { return q.no !== no; }));
        mappet.getLogger().info("rapor: " + p.getName() + " kapatti: " + r.kim + " / " + r.sebep);
        menuAc(c, p, "§aRapor kapatıldı.");
    }
}
