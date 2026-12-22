// yonetici-paneli.js: oyuncu listesi ve sık kullanılan yönetici işleri tek ekranda
// Tetikleyici: player_chat -> main (!panel)

var ISLER = [
    { id: "git",    ad: "Yanına git" },
    { id: "getir",  ad: "Yanıma getir" },
    { id: "iyi",    ad: "İyileştir" },
    { id: "dondur", ad: "Dondur / çöz" },
    { id: "para",   ad: "Para ver" },
    { id: "at",     ad: "§cSunucudan at" }
];

function yetkili(p)
{
    return p && p.isPlayer() && p.getStates().getNumber("rp_yetkili") === 1;
}

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer() || String(c.getValue("message") || "").trim().toLowerCase() !== "!panel") return;

    c.cancel();

    if (!yetkili(p)) { p.send("§cBu komut için yetkin yok."); return; }

    var hepsi = c.getServer().getAllPlayers(), adlar = [], ui = mappet.createUI(c, "handler").background();

    for (var i = 0; i < hepsi.size(); i++) adlar.push(String(hepsi.get(i).getName()));

    adlar.sort();
    mappet.set("panel.liste." + p.getUniqueId(), adlar);          // ekrandaki sıra ile aynı liste

    ui.label("§6§lYÖNETİCİ PANELİ").rx(0.5, -150).ry(0.5, -100).wh(200, 14);
    ui.stringList(adlar).id("oyuncular").background().rx(0.5, -150).ry(0.5, -82).wh(140, 160);

    for (var j = 0; j < ISLER.length; j++) ui.button(ISLER[j].ad).id("is_" + ISLER[j].id).rx(0.5, 0).ry(0.5, -82 + j * 23).wh(150, 20);

    ui.textbox("100", 9).id("tutar").tooltip("Para tutarı").rx(0.5, 0).ry(0.5, 58).wh(150, 20);
    ui.label("§7Önce listeden oyuncu seç.").id("bilgi").rx(0.5, -150).ry(0.5, 84).wh(300, 14);

    p.openUI(ui, true);
}

function handler(c)
{
    var p = c.getSubject(), ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;
    if (!yetkili(p)) { p.closeUI(); return; }                    // ekran açıkken yetkisi alınmış olabilir

    var son = String(ctx.getLast() || ""), adlar = mappet.get("panel.liste." + p.getUniqueId());

    if (son.indexOf("is_") !== 0 || !adlar) return;

    // Seçim yokken de index 0 gelir: metin boşsa listenin ilk oyuncusuna işlem yapma
    var secili = String(ctx.getData().getString("oyuncular")), ad = secili ? adlar[ctx.getData().getInt("oyuncular.index")] : null;
    var h = ad ? c.getServer().getPlayer(ad) : null;

    if (!h) { ctx.get("bilgi").label("§cOyuncu seçilmedi ya da çıktı."); return; }

    var not = uygula(c, p, h, son.slice(3), String(ctx.getData().getString("tutar")));

    if (ctx.isClosed()) return;

    ctx.get("bilgi").label(not);
}

function uygula(c, p, h, is, tutar)
{
    var ad = String(h.getName()), st = h.getStates();

    mappet.getLogger().info("panel: " + p.getName() + " " + is + " " + ad + (is === "para" ? " " + tutar : ""));

    // Ölüm ekranındaki oyuncunun canı doldurulursa yeniden doğamaz
    if (h.getHp() <= 0 && is !== "para" && is !== "at") return "§c" + ad + " şu an ölü, doğmasını bekle.";
    if (is === "git") return tasi(p, h) ? "§a" + ad + " yanına gittin." : "§cÖzel boyuta ışınlanılamıyor.";
    if (is === "getir") return tasi(h, p) ? "§a" + ad + " yanına geldi." : "§cÖzel boyuta ışınlanılamıyor.";
    if (is === "iyi") { h.setHp(h.getMaxHp()); h.setHunger(20); return "§a" + ad + " iyileştirildi."; }

    if (is === "dondur")
    {
        var don = !h.isPositionLocked(), y = h.getPosition();

        if (don) h.lockPosition(y.x, y.y, y.z);
        else h.unlockPosition();

        return "§a" + ad + (don ? " donduruldu." : " çözüldü.");
    }

    if (is === "para")
    {
        if (!/^[1-9]\d{0,8}$/.test(tutar)) return "§cTutar 1 ya da daha büyük bir tam sayı olmalı.";

        st.setNumber("rp_para", st.getNumber("rp_para") + parseInt(tutar, 10));
        h.send("§a+" + tutar + " TL");

        return "§a" + ad + " için " + tutar + " TL verildi.";
    }

    if (is === "at")
    {
        if (yetkili(h)) return "§cYetkili oyuncu atılamaz.";

        c.executeCommand("kick " + ad + " Yönetici tarafından atıldın.");

        return "§7" + ad + " atıldı.";
    }

    return "§cBilinmeyen iş.";
}

function tasi(kim, kime)
{
    var pos = kime.getPosition(), boyut = kime.getDimension();

    if (kim.getDimension() !== boyut)
    {
        if (Math.abs(boyut) > 1) return false;                    // setDimension yalnız -1, 0 ve 1 kabul eder

        kim.setDimension(boyut);
    }

    kim.dismount();                    // binekteyken oyun oyuncuyu bineğe geri çeker
    kim.setPosition(pos.x, pos.y, pos.z);
    kim.setFallDistance(0);

    // Dondurulmuş oyuncu eski kilit noktasına geri çekilir: kilidi yeni yere taşı
    if (kim.isPositionLocked()) kim.lockPosition(pos.x, pos.y, pos.z);

    return true;
}
