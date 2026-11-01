function main(c)
{
    var player = c.getSubject();

    if (player == null || !player.isPlayer())
    {
        return;
    }

    var ui = mappet.createUI(c, "handler").background();

    ui.label("FarawayDusman ekle")
        .rx(0.5)
        .ry(0.5, -45)
        .wh(180, 20)
        .anchor(0.5)
        .labelAnchor(0.5);

    ui.textbox("", 32)
        .id("target")
        .rx(0.5)
        .ry(0.5, -15)
        .wh(180, 20)
        .anchor(0.5);

    ui.button("Ekle")
        .id("add")
        .rx(0.5)
        .ry(0.5, 15)
        .wh(80, 20)
        .anchor(0.5);

    player.openUI(ui);
}

function handler(c)
{
    var player = c.getSubject();

    if (player == null || !player.isPlayer())
    {
        return;
    }

    var ui = player.getUIContext();

    if (ui == null || ui.getLast() !== "add")
    {
        return;
    }

    var name = ui.getData().getString("target").trim();

    if (name === "")
    {
        player.send("Bir oyuncu adi yaz.");
        return;
    }

    var target = c.getServer().getPlayer(name);

    if (target == null)
    {
        player.send("Oyuncu online degil: " + name);
        return;
    }

    target.getStates().setString("FarawayDusman", "true");

    player.send(target.getName() + " artik FarawayDusman.");

    player.closeUI();
}