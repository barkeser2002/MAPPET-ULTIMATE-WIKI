function menuCiz(uiContext, secili)
{
    var g = uiContext.get("panel");
    g.removeAll();

    // arka plan
    g.rect(0, 0, 420, 320, 0xff0f0f17);
    g.gradient(0, 0, 420, 320, 0xff0f0f17, 0xff070710);

    // üst bar
    g.rect(0, 0, 420, 38, 0xff1a1a2e);
    g.rect(0, 37, 420, 1, 0xff5a4aff);
    g.text("EMOTE", 210, 12, 0xffffffff, 0.5, 0.0);

    // alt bar
    g.rect(0, 280, 420, 40, 0xff1a1a2e);
    g.rect(0, 280, 420, 1, 0xff5a4aff);

    if (secili >= 0)
        g.text("Secili: " + _emoteAdi(secili), 210, 292, 0xffffcc00, 0.5, 0.0);
    else
        g.text("Bir emote sec", 210, 292, 0xff9090a0, 0.5, 0.0);

    // emote kutular — 4 sutun 3 satir = 12 slot
    var emoteIsimleri = [
        "Otur", "Yat", "Kalk", "İşaret",
        "???", "???", "???", "???",
        "???", "???", "???", "???"
    ];

    var emoteRenkler = [
        0xff5a4aff, 0xff4aff5a, 0xffff4a4a, 0xffff9f4a,
        0xff4affff, 0xffff4aff, 0xffffff4a, 0xff4a8aff,
        0xffff6a4a, 0xff4affaa, 0xffaaaaff, 0xffff4a8a
    ];

    var slotW = 90, slotH = 70, gap = 8;
    var ox = 12, oy = 48;

    for (var i = 0; i < 12; i++)
    {
        var col = i % 4;
        var row = Math.floor(i / 4);
        var x = ox + col * (slotW + gap);
        var y = oy + row * (slotH + gap);

        if (i === secili)
        {
            // seçili — parlak çerçeve
            g.rect(x - 2, y - 2, slotW + 4, slotH + 4, emoteRenkler[i]);
            g.rect(x, y, slotW, slotH, 0xff2a2a3a);
        }
        else
        {
            g.rect(x, y, slotW, slotH, 0xff1a1a28);
            g.rect(x + 1, y + 1, slotW - 2, slotH - 2, 0xff141420);
        }

        // icon yerine renkli simge
        g.rect(x + 30, y + 8, 30, 30, emoteRenkler[i]);
        g.text(emoteIsimleri[i], x + slotW / 2, y + slotH - 16, i === secili ? 0xffffffff : 0xff9090a0, 0.5, 0.0);
    }
}

function _emoteAdi(idx)
{
    var isimler = ["Otur","Yat","Kalk","İşaret","???","???","???","???","???","???","???","???"];
    if (idx >= 0 && idx < isimler.length) return isimler[idx];
    return "?";
}

function main(c)
{
    var states = c.getSubject().getStates();
    states.setString("emote_secili", "-1");

    var ui = mappet.createUI(c, "handler").background();
    var panel = ui.graphics().id("panel");
    var click = ui.click().id("click");
    var kullBtn = ui.button("KULLAN").id("kullan");
    var cikis = ui.icon("close").id("kapat");

    panel.rxy(0.5, 0.5).wh(420, 320).anchor(0.5);
    click.rxy(0.5, 0.5).wh(420, 320).anchor(0.5);
    kullBtn.rx(0.5, -40).ry(0.5, 138).wh(80, 22);
    cikis.rx(0.5, 188).ry(0.5, -157).wh(20, 20).tooltip("Kapat", 1);

    // ilk çizim
    panel.rect(0, 0, 420, 320, 0xff0f0f17);
    panel.gradient(0, 0, 420, 320, 0xff0f0f17, 0xff070710);
    panel.rect(0, 0, 420, 38, 0xff1a1a2e);
    panel.rect(0, 37, 420, 1, 0xff5a4aff);
    panel.text("EMOTE", 210, 12, 0xffffffff, 0.5, 0.0);
    panel.rect(0, 280, 420, 40, 0xff1a1a2e);
    panel.rect(0, 280, 420, 1, 0xff5a4aff);
    panel.text("Bir emote sec", 210, 292, 0xff9090a0, 0.5, 0.0);

    var emoteRenkler = [0xff5a4aff,0xff4aff5a,0xffff4a4a,0xffff9f4a,0xff4affff,0xffff4aff,0xffffff4a,0xff4a8aff,0xffff6a4a,0xff4affaa,0xffaaaaff,0xffff4a8a];
    var emoteIsimleri = ["Otur","Yat","Kalk","İşaret","???","???","???","???","???","???","???","???"];
    var slotW = 90, slotH = 70, gap = 8, ox = 12, oy = 48;

    for (var i = 0; i < 12; i++)
    {
        var col = i % 4;
        var row = Math.floor(i / 4);
        var x = ox + col * (slotW + gap);
        var y = oy + row * (slotH + gap);
        panel.rect(x, y, slotW, slotH, 0xff1a1a28);
        panel.rect(x+1, y+1, slotW-2, slotH-2, 0xff141420);
        panel.rect(x+30, y+8, 30, 30, emoteRenkler[i]);
        panel.text(emoteIsimleri[i], x + slotW/2, y + slotH - 16, 0xff9090a0, 0.5, 0.0);
    }

    c.getSubject().openUI(ui);
}

function handler(c)
{
    var uiContext = c.getSubject().getUIContext();
    if (!uiContext || uiContext.isClosed()) return;

    var last = uiContext.getLast();
    var states = c.getSubject().getStates();

    if (last === "kapat") { c.getSubject().closeUI(); return; }

    if (last === "kullan")
    {
        var secili = parseInt(states.getString("emote_secili"));
        if (secili < 0) return;

        var isimler = ["Otur","Yat","Kalk","İşaret","???","???","???","???","???","???","???","???"];
        var emoteEventler = ["Otur","Yat","Kalk","Isaret","emote_electro","emote_groove","emote_wiggle","emote_bestmates","emote_fresh","emote_dab","emote_default","emote_rockout"];

        c.getSubject().closeUI();
        c.executeCommand("mp event trigger " + c.getSubject().getName() + " " + emoteEventler[secili]);
        return;
    }

    if (last === "click")
    {
        var data = uiContext.getData();
        var list = data.getList("click");
        var mx = Math.floor(list.getFloat(0));
        var my = Math.floor(list.getFloat(1));

        var slotW = 90, slotH = 70, gap = 8, ox = 12, oy = 48;

        if (my >= oy && my <= oy + 3 * (slotH + gap))
        {
            var col = Math.floor((mx - ox) / (slotW + gap));
            var row = Math.floor((my - oy) / (slotH + gap));

            if (col >= 0 && col < 4 && row >= 0 && row < 3)
            {
                var idx = row * 4 + col;
                if (idx < 12)
                {
                    states.setString("emote_secili", "" + idx);
                    menuCiz(uiContext, idx);
                }
            }
        }
    }
}