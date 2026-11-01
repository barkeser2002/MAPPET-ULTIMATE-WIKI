function main(c)
{
    var source = c.getSubject();
    var result = source.rayTrace(64);

    if (!result || !result.isEntity()) return;
    var target = result.getEntity();
    if (!target || !target.isPlayer()) return;
    if (target.isSame(source)) return;

    // hedef oyuncunun adını kaydet
    source.getStates().setString("hedef_oyuncu", target.getName());

    var inv = target.getInventory();
    var ui = mappet.createUI(c, "handler").background().notClosable();
    var panel = ui.graphics().id("panel");
    var click = ui.click().id("click");
    var alBtn = ui.button("Al").id("al");
    var cikis = ui.icon("close").id("kapat");

    panel.rxy(0.5, 0.5).wh(340, 220).anchor(0.5);
    click.rxy(0.5, 0.5).wh(340, 220).anchor(0.5);
    alBtn.rx(0.5, -40).ry(0.5, 95).wh(80, 22);
    cikis.rx(0.5, 148).ry(0.5, -107).wh(20, 20).tooltip("Kapat", 1);

    // panel çiz
    panel.rect(0, 0, 340, 220, 0xff111118);
    panel.rect(0, 0, 340, 28, 0xff1e1e28);
    panel.rect(0, 27, 340, 1, 0xff3a3a4a);
    panel.text(target.getName() + " - Envanter", 170, 8, 0xfff0f0f8, 0.5, 0.0);

    // 36 slot çiz — 4 satır 9 sütun
    for (var i = 0; i < 36; i++)
    {
        var col = i % 9;
        var row = Math.floor(i / 9);
        var x = 10 + col * 36;
        var y = 34 + row * 36;

        panel.rect(x, y, 32, 32, 0xff2a2a3a);
        panel.rect(x + 1, y + 1, 30, 30, 0xff1a1a24);

        var item = inv.getStack(i);
        if (item && !item.isEmpty())
        {
            var isim = item.getItem().getId().split(":")[1];
            if (isim.length > 5) isim = isim.substring(0, 5);
            panel.text(isim, x + 16, y + 8, 0xffffffff, 0.5, 0.0);
            panel.text("x" + item.getCount(), x + 16, y + 18, 0xffffcc00, 0.5, 0.0);
        }
    }

    panel.rect(10, 170, 320, 1, 0xff3a3a4a);
    panel.text("Bir iteme tıkla, sonra Al butonuna bas", 170, 178, 0xff9090a0, 0.5, 0.0);

    source.getStates().setString("secili_slot", "-1");
    source.openUI(ui);
}

function handler(c)
{
    var uiContext = c.getSubject().getUIContext();
    if (!uiContext || uiContext.isClosed()) return;

    var last = uiContext.getLast();
    var source = c.getSubject();
    var states = source.getStates();

    if (last === "kapat") { source.closeUI(); return; }

    if (last === "click")
    {
        var data = uiContext.getData();
        var list = data.getList("click");
        var mx = Math.floor(list.getFloat(0));
        var my = Math.floor(list.getFloat(1));

        if (my >= 34 && my <= 170)
        {
            var col = Math.floor((mx - 10) / 36);
            var row = Math.floor((my - 34) / 36);

            if (col >= 0 && col < 9 && row >= 0 && row < 4)
            {
                var slot = row * 9 + col;
                var hedefAdi = states.getString("hedef_oyuncu");
                var target = c.getServer().getPlayer(hedefAdi);

                if (target)
                {
                    var item = target.getInventory().getStack(slot);
                    if (item && !item.isEmpty())
                    {
                        states.setString("secili_slot", "" + slot);

                        // seçili slotu vurgula
                        var panel = uiContext.get("panel");
                        panel.removeAll();
                        panel.rect(0, 0, 340, 220, 0xff111118);
                        panel.rect(0, 0, 340, 28, 0xff1e1e28);
                        panel.rect(0, 27, 340, 1, 0xff3a3a4a);
                        panel.text(target.getName() + " - Envanter", 170, 8, 0xfff0f0f8, 0.5, 0.0);

                        var inv = target.getInventory();
                        for (var i = 0; i < 36; i++)
                        {
                            var c2 = i % 9;
                            var r = Math.floor(i / 9);
                            var x = 10 + c2 * 36;
                            var y = 34 + r * 36;

                            if (i === slot)
                                panel.rect(x, y, 32, 32, 0xff5aa9ff);
                            else
                                panel.rect(x, y, 32, 32, 0xff2a2a3a);

                            panel.rect(x + 1, y + 1, 30, 30, 0xff1a1a24);

                            var it = inv.getStack(i);
                            if (it && !it.isEmpty())
                            {
                                var isim = it.getItem().getId().split(":")[1];
                                if (isim.length > 5) isim = isim.substring(0, 5);
                                panel.text(isim, x + 16, y + 8, 0xffffffff, 0.5, 0.0);
                                panel.text("x" + it.getCount(), x + 16, y + 18, 0xffffcc00, 0.5, 0.0);
                            }
                        }

                        panel.rect(10, 170, 320, 1, 0xff3a3a4a);
                        var secIsim = item.getItem().getId().split(":")[1];
                        panel.text("Secili: " + secIsim + " x" + item.getCount(), 170, 178, 0xff44ff88, 0.5, 0.0);
                    }
                }
            }
        }
        return;
    }

    if (last === "al")
    {
        var slot = parseInt(states.getString("secili_slot"));
        if (slot < 0) return;

        var hedefAdi = states.getString("hedef_oyuncu");
        var target = c.getServer().getPlayer(hedefAdi);

        if (target)
        {
            var item = target.getInventory().getStack(slot);
            if (item && !item.isEmpty())
            {
                var kopyaItem = mappet.createItemNBT(item.serialize());
                target.getInventory().setStack(slot, mappet.createItem("minecraft:air"));
                source.giveItem(kopyaItem);
                states.setString("secili_slot", "-1");
                source.closeUI();
            }
        }
        return;
    }
}