function envanterCiz(uiContext, states, oyuncu)
{
    var g = uiContext.get("panel");
    g.removeAll();
    g.rect(0, 0, 320, 280, 0xff1e1e28);
    g.rect(0, 0, 320, 30, 0xff262633);
    g.rect(0, 29, 320, 1, 0xff3a3a4a);
    g.text("Item Kopyalama", 160, 9, 0xfff0f0f8, 0.5, 0.0);

    var secili = parseInt(states.getString("secili_slot"));
    var inv = oyuncu.getInventory();

    // 36 slot — 4 satır 9 sütun
    for (var i = 0; i < 36; i++)
    {
        var col = i % 9;
        var row = Math.floor(i / 9);
        var x = 10 + col * 33;
        var y = 38 + row * 33;

        // seçili slot vurgusu
        if (i === secili)
            g.rect(x - 2, y - 2, 30, 30, 0xff5aa9ff);
        else
            g.rect(x - 1, y - 1, 28, 28, 0xff2a2a3a);

        g.rect(x, y, 26, 26, 0xff1a1a24);

        var item = inv.getStack(i);
        if (item && !item.isEmpty())
        {
            g.text(item.getItem().getId().split(":")[1].substring(0, 4), x + 13, y + 8, 0xffffffff, 0.5, 0.0);
            g.text("x" + item.getCount(), x + 13, y + 17, 0xffffcc00, 0.5, 0.0);
        }
    }

    // seçili item bilgisi
    g.rect(10, 173, 300, 20, 0xff111118);
    if (secili >= 0)
    {
        var item = oyuncu.getInventory().getStack(secili);
        if (item && !item.isEmpty())
            g.text("Secili: " + item.getItem().getId() + " x" + item.getCount(), 160, 178, 0xff44ff88, 0.5, 0.0);
        else
            g.text("Bir item secin", 160, 178, 0xff9090a0, 0.5, 0.0);
    }
    else
    {
        g.text("Bir item secin", 160, 178, 0xff9090a0, 0.5, 0.0);
    }
}

function main(c)
{
    var oyuncu = c.getSubject();
    var states = oyuncu.getStates();
    states.setString("secili_slot", "-1");

    var ui = mappet.createUI(c, "handler").background().notClosable();
    var panel = ui.graphics().id("panel");
    var click = ui.click().id("click");
    var kopyalaBtn = ui.button("Kopyala").id("kopyala");
    var cikis = ui.icon("close").id("kapat");

    panel.rxy(0.5, 0.5).wh(320, 280).anchor(0.5);
    click.rxy(0.5, 0.5).wh(320, 280).anchor(0.5);
    kopyalaBtn.rx(0.5, -50).ry(0.5, 110).wh(100, 24);
    cikis.rx(0.5, 138).ry(0.5, -137).wh(20, 20).tooltip("Kapat", 1);

    // ilk çizim
    panel.rect(0, 0, 320, 280, 0xff1e1e28);
    panel.rect(0, 0, 320, 30, 0xff262633);
    panel.rect(0, 29, 320, 1, 0xff3a3a4a);
    panel.text("Item Kopyalama", 160, 9, 0xfff0f0f8, 0.5, 0.0);
    panel.rect(10, 173, 300, 20, 0xff111118);
    panel.text("Bir item secin", 160, 178, 0xff9090a0, 0.5, 0.0);

    var inv = oyuncu.getInventory();
    for (var i = 0; i < 36; i++)
    {
        var col = i % 9;
        var row = Math.floor(i / 9);
        var x = 10 + col * 33;
        var y = 38 + row * 33;
        panel.rect(x - 1, y - 1, 28, 28, 0xff2a2a3a);
        panel.rect(x, y, 26, 26, 0xff1a1a24);
        var item = inv.getStack(i);
        if (item && !item.isEmpty())
        {
            panel.text(item.getItem().getId().split(":")[1].substring(0, 4), x + 13, y + 8, 0xffffffff, 0.5, 0.0);
            panel.text("x" + item.getCount(), x + 13, y + 17, 0xffffcc00, 0.5, 0.0);
        }
    }

    oyuncu.openUI(ui);
}

function handler(c)
{
    var uiContext = c.getSubject().getUIContext();
    if (!uiContext || uiContext.isClosed()) return;

    var last = uiContext.getLast();
    var oyuncu = c.getSubject();
    var states = oyuncu.getStates();

    if (last === "kapat") { oyuncu.closeUI(); return; }

    if (last === "click")
    {
        var data = uiContext.getData();
        var list = data.getList("click");
        var mx = Math.floor(list.getFloat(0));
        var my = Math.floor(list.getFloat(1));

        // slot hesapla
        if (my >= 38 && my <= 170)
        {
            var col = Math.floor((mx - 10) / 33);
            var row = Math.floor((my - 38) / 33);

            if (col >= 0 && col < 9 && row >= 0 && row < 4)
            {
                var slot = row * 9 + col;
                var item = oyuncu.getInventory().getStack(slot);

                if (item && !item.isEmpty())
                {
                    states.setString("secili_slot", "" + slot);
                    envanterCiz(uiContext, states, oyuncu);
                }
            }
        }
        return;
    }

    if (last === "kopyala")
    {
        var secili = parseInt(states.getString("secili_slot"));
        if (secili < 0)
        {
            var g = uiContext.get("panel");
            g.removeAll();
            envanterCiz(uiContext, states, oyuncu);
            return;
        }

        var inv = oyuncu.getInventory();
        var item = inv.getStack(secili);

        if (!item || item.isEmpty())
        {
            states.setString("secili_slot", "-1");
            envanterCiz(uiContext, states, oyuncu);
            return;
        }

        // boş slot bul
        var bosSlot = -1;
        for (var i = 0; i < 36; i++)
        {
            if (i === secili) continue;
            var s = inv.getStack(i);
            if (!s || s.isEmpty()) { bosSlot = i; break; }
        }

        if (bosSlot === -1)
        {
            var g = uiContext.get("panel");
            g.removeAll();
            envanterCiz(uiContext, states, oyuncu);
            // envanter dolu mesajı
            var panel2 = uiContext.get("panel");
            panel2.text("Envanter dolu!", 160, 178, 0xffff4444, 0.5, 0.0);
            return;
        }

        // kopyala — aynı item aynı count ile
        var kopyaItem = mappet.createItemNBT(item.serialize());
        inv.setStack(bosSlot, kopyaItem);

        states.setString("secili_slot", "-1");
        envanterCiz(uiContext, states, oyuncu);
    }
}