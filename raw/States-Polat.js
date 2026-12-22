// ==========================================
// State Kaldirma Menusu (v1)
// Mappet 0.9 / Minecraft 1.12.2
// ==========================================
//
// Scripti calistirinca ortada "States Kaldir" baslikli, 2 butonlu bir
// GUI acilir:
// - "Kendininkini Kaldir": SADECE basan oyuncunun kendi state'lerini siler.
// - "Herkesinkini Kaldir": Sunucudaki TUM oyuncularin (basan oyuncu dahil)
//   state'lerini siler.
//
// NOT: Bu, oyuncularin kendi state'lerini (getStates()) siler; sunucu
// genelindeki global "server state" farkli bir seydir ve bu script ona
// dokunmaz - sadece istediginiz gibi oyuncu state'lerini hedefler.

function main(c)
{
    var oyuncu = c.getSubject();

    if (!oyuncu || !oyuncu.isPlayer())
    {
        return;
    }

    menuAc(c, oyuncu);
}

function menuAc(c, oyuncu)
{
    var ui = mappet.createUI(c, "handler").background();

    var baslik = ui.label("States Kaldır").id("baslik");
    baslik.rx(0.5).ry(0.5, -50).wh(220, 20).anchorX(0.5).labelAnchor(0.5);

    var kendiBtn = ui.button("Kendininkini Kaldır").id("kendi_sil");
    kendiBtn.rx(0.5).ry(0.5, -15).wh(200, 26).anchorX(0.5);

    var herkesBtn = ui.button("Herkesinkini Kaldır").id("herkes_sil");
    herkesBtn.rx(0.5).ry(0.5, 20).wh(200, 26).anchorX(0.5);

    oyuncu.openUI(ui);
}

function handler(c)
{
    var oyuncu = c.getSubject();
    var uiContext = oyuncu.getUIContext();
    var son = uiContext.getLast();

    if (son === "kendi_sil")
    {
        oyuncu.closeUI();

        oyuncu.getStates().clear();

        oyuncu.send("§aKendi state'leriniz silindi!");
    }
    else if (son === "herkes_sil")
    {
        oyuncu.closeUI();

        var pos = oyuncu.getPosition();
        var dunya = c.getWorld();
        var yakindakiler = dunya.getEntities(pos.x, pos.y, pos.z, 1000000);
        var sayac = 0;

        for (var i = 0; i < yakindakiler.length; i++)
        {
            var hedef = yakindakiler[i];

            if (hedef && hedef.isPlayer())
            {
                hedef.getStates().clear();
                sayac++;
            }
        }

        oyuncu.send("§cSunucudaki tüm oyuncuların (" + sayac + " kişi) state'leri silindi!");
    }
}