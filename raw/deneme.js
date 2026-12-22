// =====================================================
//  MAPPET - BASİT GUI (Menü)
//  Giriş fonksiyonu: main   |   Buton fonksiyonu: handler
//
//  Butonlar: Canı Doldur | Gündüz Yap | Elmas Ver | Mesaj Gönder | Kapat
// =====================================================

function main(c)
{
    var ui = mappet.createUI(c, "handler").background();

    var baslik = ui.label("Basit Menü").id("baslik");
    baslik.rxy(0.5, 0.5).ry(0.5, -80).wh(180, 20).anchor(0.5, 0.5).labelAnchor(0.5, 0.5);
    baslik.color(0xffffff).background(0x88000000);

    var b1 = ui.button("Canı Doldur").id("can");
    b1.rxy(0.5, 0.5).ry(0.5, -50).wh(180, 20).anchor(0.5, 0.5);

    var b2 = ui.button("Gündüz Yap").id("gunduz");
    b2.rxy(0.5, 0.5).ry(0.5, -26).wh(180, 20).anchor(0.5, 0.5);

    var b3 = ui.button("Elmas Ver").id("elmas");
    b3.rxy(0.5, 0.5).ry(0.5, -2).wh(180, 20).anchor(0.5, 0.5);

    var kutu = ui.textbox("", 100).id("mesaj");
    kutu.rxy(0.5, 0.5).ry(0.5, 30).wh(180, 20).anchor(0.5, 0.5);
    kutu.tooltip("Sohbete yazılacak mesaj", 0);

    var b4 = ui.button("Mesaj Gönder").id("gonder");
    b4.rxy(0.5, 0.5).ry(0.5, 54).wh(180, 20).anchor(0.5, 0.5);

    var b5 = ui.button("Kapat").id("kapat");
    b5.rxy(0.5, 0.5).ry(0.5, 84).wh(180, 20).anchor(0.5, 0.5);

    c.getSubject().openUI(ui, true);
}

function handler(c)
{
    var player = c.getSubject();
    var ctx = player.getUIContext();
    var last = String(ctx.getLast());

    if (last === "can")
    {
        player.setHp(player.getMaxHp());
        player.send("§aCanın dolduruldu!");
    }
    else if (last === "gunduz")
    {
        c.getServer().executeCommand("time set day");
        player.send("§eGündüz yapıldı!");
    }
    else if (last === "elmas")
    {
        player.giveItem(mappet.createItem("minecraft:diamond", 1), true, true);
        player.send("§b1 elmas verildi!");
    }
    else if (last === "gonder")
    {
        var m = String(ctx.getData().getString("mesaj")).trim();

        if (m.length > 0) player.send("§7[Menü] §f" + m);
        else player.send("§cMesaj boş!");
    }
    else if (last === "kapat")
    {
        player.closeUI();
    }
}