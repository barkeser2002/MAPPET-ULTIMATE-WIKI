// ev-listesi.js: adlı birden çok ev, menüden gitme, ekleme ve silme
// Tetikleyici: player_chat -> main (!evler)

var KAYIT = "rp_evler";
var EN_COK_EV = 3;
var BEKLE_SN = 3, ARA_MS = 30000;  // ışınlanma öncesi bekleme, iki ışınlanma arası süre

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;
    if (String(c.getValue("message") || "").trim().toLowerCase() !== "!evler") return;

    c.cancel();
    menuAc(c, p, "§7En çok " + EN_COK_EV + " ev kaydedebilirsin.");
}

function evler(p)
{
    try { return JSON.parse(String(p.getStates().getString(KAYIT)) || "[]"); }
    catch (e) { return []; }
}

function kaydet(p, liste)
{
    p.getStates().setString(KAYIT, JSON.stringify(liste));
}

function menuAc(c, p, not)
{
    var liste = evler(p), ui = mappet.createUI(c, "handler").background();

    ui.label("§6§lEVLERİM §7" + liste.length + "/" + EN_COK_EV).rx(0.5, -120).ry(0.5, -90).wh(240, 14);

    for (var i = 0; i < liste.length; i++)
    {
        var e = liste[i], y = -70 + i * 24;

        ui.label("§f" + e.ad + " §8(" + Math.floor(e.x) + ", " + Math.floor(e.z) + ")").rx(0.5, -120).ry(0.5, y + 6).wh(130, 14);
        ui.button("Git").id("git_" + e.ad).rx(0.5, 14).ry(0.5, y).wh(50, 20);
        ui.button("§cSil").id("sil_" + e.ad).rx(0.5, 70).ry(0.5, y).wh(50, 20);
    }

    var alt = -70 + EN_COK_EV * 24 + 8;

    ui.textbox("", 16).id("ad").tooltip("Yeni evin adı").rx(0.5, -120).ry(0.5, alt).wh(130, 20);
    ui.button("Buraya ekle").id("ekle").enabled(liste.length < EN_COK_EV).rx(0.5, 14).ry(0.5, alt).wh(106, 20);
    ui.label(not).rx(0.5, -120).ry(0.5, alt + 28).wh(240, 14);

    p.openUI(ui, true);
}

function handler(c)
{
    var p = c.getSubject(), ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var son = String(ctx.getLast() || ""), liste = evler(p);
    var ev = liste.filter(function (e) { return e.ad === son.slice(4); })[0];      // "sil_Dağ evi" -> Dağ evi

    if (son === "ekle") menuAc(c, p, ekle(p, liste, String(ctx.getData().getString("ad")).trim()));
    else if (son.indexOf("sil_") === 0 && ev)
    {
        liste.splice(liste.indexOf(ev), 1);
        kaydet(p, liste);
        menuAc(c, p, "§7" + ev.ad + " silindi.");
    }
    else if (son.indexOf("git_") === 0 && ev) { p.closeUI(); git(c, p, ev); }
}

function ekle(p, liste, ad)
{
    var pos = p.getPosition(), boyut = p.getDimension();

    if (liste.length >= EN_COK_EV) return "§cEv sınırına ulaştın.";
    if (!/^[A-Za-z0-9çğıöşüÇĞİÖŞÜ ]{2,16}$/.test(ad)) return "§cAd 2-16 harf ya da rakam olmalı.";
    if (liste.some(function (e) { return e.ad.toLowerCase() === ad.toLowerCase(); })) return "§cBu adda bir evin var.";

    liste.push({ ad: ad, x: pos.x, y: pos.y, z: pos.z, boyut: boyut });
    kaydet(p, liste);

    return "§a" + ad + " kaydedildi.";
}

function git(c, p, ev)
{
    var st = p.getStates(), kalan = st.getNumber("rp_ev_an") + ARA_MS - Date.now();

    if (kalan > 0) { p.send("§c" + Math.ceil(kalan / 1000) + " saniye sonra tekrar dene."); return; }
    if (p.getDimension() !== ev.boyut) { p.send("§cBu ev başka bir boyutta."); return; }

    var ad = String(p.getName()), bas = p.getPosition();

    p.send("§7" + BEKLE_SN + " saniye kıpırdama...");

    c.scheduleScript(BEKLE_SN * 20, function (e)
    {
        var q = e.getServer().getPlayer(ad);

        if (!q) return;

        var s = q.getPosition(), dx = s.x - bas.x, dz = s.z - bas.z;

        if (dx * dx + dz * dz > 1 || q.getDimension() !== ev.boyut) { q.send("§cKıpırdadın, iptal."); return; }

        q.getStates().setNumber("rp_ev_an", Date.now());
        q.dismount();                              // binekteyken oyun oyuncuyu bineğe geri çeker
        q.setPosition(ev.x, ev.y, ev.z);
        q.setFallDistance(0);
        q.send("§aHoş geldin: " + ev.ad);
    });
}
