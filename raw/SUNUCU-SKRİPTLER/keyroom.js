function panelCiz(uiContext, girilen, mesaj, mesajRenk)
{
    var g = uiContext.get("panel");
    g.removeAll();
    g.rect(0, 0, 200, 310, 0xff111118);
    g.rect(0, 0, 200, 40, 0xff1e1e28);
    g.rect(0, 39, 200, 1, 0xff3a3a4a);
    g.text("KONSEY KAPISI", 100, 10, 0xff5aa9ff, 0.5, 0.0);
    g.text("Sifre Giriniz", 100, 24, 0xff9090a0, 0.5, 0.0);
    g.rect(20, 50, 160, 30, 0xff0a0a12);
    var yildiz = "";
    for (var i = 0; i < girilen.length; i++) yildiz += "*";
    g.text(yildiz, 100, 60, 0xffffffff, 0.5, 0.0);
    if (mesaj !== "")
    {
        g.rect(20, 85, 160, 18, 0xff1a1a28);
        g.text(mesaj, 100, 89, mesajRenk, 0.5, 0.0);
    }
    var tuslar = ["1","2","3","4","5","6","7","8","9","*","0","#"];
    for (var i = 0; i < 12; i++)
    {
        var col = i % 3;
        var row = Math.floor(i / 3);
        var x = 20 + col * 55;
        var y = 110 + row * 40;
        g.rect(x, y, 45, 32, 0xff262633);
        g.rect(x+1, y+1, 43, 30, 0xff2e2e3e);
        g.text(tuslar[i], x + 22, y + 10, 0xfff0f0f8, 0.5, 0.0);
    }
    g.rect(20, 270, 70, 28, 0xff1a3a1a);
    g.text("OK", 55, 279, 0xff44ff88, 0.5, 0.0);
    g.rect(110, 270, 70, 28, 0xff3a1a1a);
    g.text("SIL", 145, 279, 0xffff4444, 0.5, 0.0);
}

function main(c)
{
    var states = c.getSubject().getStates();
    states.setString("girilen", "");
    states.setString("yanlis", "0");

    var ui = mappet.createUI(c, "handler").background().notClosable();

    var panel = ui.graphics().id("panel");
    var click = ui.click().id("click");
    var cikis = ui.icon("close").id("kapat");

    panel.rxy(0.5, 0.5).wh(200, 310).anchor(0.5);
    click.rxy(0.5, 0.5).wh(200, 310).anchor(0.5);
    cikis.rx(0.5, 80).ry(0.5, -152).wh(20, 20).tooltip("Kapat", 1);

    panel.rect(0, 0, 200, 310, 0xff111118);
    panel.rect(0, 0, 200, 40, 0xff1e1e28);
    panel.rect(0, 39, 200, 1, 0xff3a3a4a);
    panel.text("KONSEY KAPISI", 100, 10, 0xff5aa9ff, 0.5, 0.0);
    panel.text("Sifre Giriniz", 100, 24, 0xff9090a0, 0.5, 0.0);
    panel.rect(20, 50, 160, 30, 0xff0a0a12);

    var tuslar = ["1","2","3","4","5","6","7","8","9","*","0","#"];
    for (var i = 0; i < 12; i++)
    {
        var col = i % 3;
        var row = Math.floor(i / 3);
        var x = 20 + col * 55;
        var y = 110 + row * 40;
        panel.rect(x, y, 45, 32, 0xff262633);
        panel.rect(x+1, y+1, 43, 30, 0xff2e2e3e);
        panel.text(tuslar[i], x + 22, y + 10, 0xfff0f0f8, 0.5, 0.0);
    }

    panel.rect(20, 270, 70, 28, 0xff1a3a1a);
    panel.text("OK", 55, 279, 0xff44ff88, 0.5, 0.0);
    panel.rect(110, 270, 70, 28, 0xff3a1a1a);
    panel.text("SIL", 145, 279, 0xffff4444, 0.5, 0.0);

    c.getSubject().openUI(ui);
}

function handler(c)
{
    var uiContext = c.getSubject().getUIContext();
    if (!uiContext || uiContext.isClosed()) return;

    var last = uiContext.getLast();
    var states = c.getSubject().getStates();

    if (last === "kapat") { c.getSubject().closeUI(); return; }

    if (last === "click")
    {
        var data = uiContext.getData();
        var list = data.getList("click");
        var mx = Math.floor(list.getFloat(0));
        var my = Math.floor(list.getFloat(1));

        var girilen = states.getString("girilen");
        var yanlis = parseInt(states.getString("yanlis"));

        var tuslar = ["1","2","3","4","5","6","7","8","9","*","0","#"];
        var tiklananTus = "";

        if (my >= 110 && my <= 270)
        {
            var row = Math.floor((my - 110) / 40);
            var col = Math.floor((mx - 20) / 55);
            if (row >= 0 && row < 4 && col >= 0 && col < 3)
            {
                var idx = row * 3 + col;
                if (idx < 12) tiklananTus = tuslar[idx];
            }
        }

        // OK butonu
        if (my >= 270 && my <= 298 && mx >= 20 && mx <= 90)
        {
            if (girilen === "9121")
            {
                c.executeCommand("mp event trigger " + c.getSubject().getName() + " keyroom");
                c.getSubject().closeUI();
            }
            else
            {
                yanlis++;
                states.setString("yanlis", "" + yanlis);
                states.setString("girilen", "");

                if (yanlis >= 3)
                {
                    c.executeCommand("mp event trigger " + c.getSubject().getName() + " keyroomalarm");
                    c.getSubject().closeUI();
                    return;
                }

                panelCiz(uiContext, "", "Yanlis! " + (3 - yanlis) + " hak kaldi", 0xffff4444);
            }
            return;
        }

        // SIL butonu
        if (my >= 270 && my <= 298 && mx >= 110 && mx <= 180)
        {
            if (girilen.length > 0)
                girilen = girilen.substring(0, girilen.length - 1);
            states.setString("girilen", girilen);
            panelCiz(uiContext, girilen, "", 0xffffffff);
            return;
        }

        // rakam tuşu
        if (tiklananTus !== "" && tiklananTus !== "*" && tiklananTus !== "#")
        {
            if (girilen.length < 8)
                girilen += tiklananTus;
            states.setString("girilen", girilen);
            panelCiz(uiContext, girilen, "", 0xffffffff);
        }
    }
}