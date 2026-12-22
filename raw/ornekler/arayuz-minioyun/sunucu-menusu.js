// SUNUCU MENÜSÜ - Tek listeden kurulan ana menü: komut, mesaj, script ya da bağlantı satırı.
// Kurulum: main fonksiyonunu bir tuşa ya da ".menu" sohbet komutuna bağla.

var BASLIK = "SUNUCU MENÜSÜ";

// tur: "komut" oyuncunun yetkisiyle, "sunucu" sunucu yetkisiyle çalışır,
//      "mesaj" sohbete yazar, "script" başka bir Mappet scriptini açar.
// {ad} yerine oyuncunun adı yazılır. yetki: yalnızca YETKILILER basabilir.
// birKez: her oyuncu bir kez alır; yazdığın ad kayıt anahtarıdır, satırın yeri değişse de aynı kalmalıdır.
var MENU = [
    { yazi: "Doğuş noktası", ipucu: "Spawn'a döner",         renk: 0x2e7d32, tur: "komut",  deger: "/spawn" },
    { yazi: "Kurallar",      ipucu: "Kuralları sohbete yazar", renk: 0x37474f, tur: "mesaj",
      deger: "§e1.§f Saygılı ol.\n§e2.§f Hile yasak.\n§e3.§f Rolden çıkma." },
    { yazi: "Discord",       ipucu: "Davet adresini yazar",  renk: 0x5865f2, tur: "mesaj",  deger: "§9discord.gg/ornek" },
    { yazi: "Gündüz yap",    ipucu: "Yalnızca yetkililer",   renk: 0xb7791f, tur: "sunucu", deger: "/time set day", yetki: true },
    { yazi: "Başlangıç seti", ipucu: "Bir kez alınır",       renk: 0x8e44ad, tur: "sunucu", deger: "/give {ad} minecraft:bread 16", birKez: "baslangic_seti" },
    { yazi: "Mini oyunlar",  ipucu: "Oyun listesini açar",   renk: 0xc0392b, tur: "script", deger: "oyunlar" }
];

var YETKILILER = ["yetkili1", "yetkili2"];       // küçük harfle
var SUTUN = 2, BW = 130, BH = 24, ARA = 6;       // düğme düzeni

function yetkiliMi(p) { return YETKILILER.indexOf(String(p.getName()).toLowerCase()) >= 0; }

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var satir = Math.ceil(MENU.length / SUTUN);
    var W = SUTUN * (BW + ARA) + ARA + 8;
    var H = satir * (BH + ARA) + ARA + 34;
    var ui = mappet.createUI(c, "handler").background();
    var g = ui.graphics().rxy(0.5, 0.5).wh(W, H).anchor(0.5);

    g.gradient(0, 0, W, H, 0xee1b2233, 0xee0f141f);
    g.rect(0, 0, W, 2, 0xff4f8cff);
    g.text("§l" + BASLIK, W / 2, 10, 0xffffffff, 0.5, 0);

    for (var i = 0; i < MENU.length; i++)
    {
        var x = Math.round(-W / 2 + ARA + 4 + (i % SUTUN) * (BW + ARA));
        var y = Math.round(-H / 2 + 28 + Math.floor(i / SUTUN) * (BH + ARA));
        var b = ui.button(MENU[i].yazi).id("m_" + i);

        b.rx(0.5, x).ry(0.5, y).wh(BW, BH).tooltip(MENU[i].ipucu);
        b.background(MENU[i].renk);

        if (MENU[i].yetki && !yetkiliMi(p)) b.enabled(false);
        if (MENU[i].birKez && p.getStates().getNumber("menu_alindi_" + MENU[i].birKez) === 1) b.enabled(false);
    }

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var son = String(ctx.getLast() || "");

    if (son.indexOf("m_") !== 0) return;

    var sira = Number(son.substring(2));

    if (MENU[sira]) calistir(c, p, MENU[sira]);
}

function calistir(c, p, m)
{
    // Kontrol burada yeniden yapılır: soluk düğme tek başına koruma değildir
    if (m.yetki && !yetkiliMi(p)) return;

    if (m.birKez)
    {
        if (p.getStates().getNumber("menu_alindi_" + m.birKez) === 1) return;

        p.getStates().setNumber("menu_alindi_" + m.birKez, 1);
    }

    var deger = m.deger.replace(/\{ad\}/g, String(p.getName()));

    if (m.tur === "script") { p.executeScript(deger); return; }     // yeni menü bunun yerini alır

    p.closeUI();

    if (m.tur === "komut") p.executeCommand(deger);
    else if (m.tur === "sunucu") c.executeCommand(deger);
    else
    {
        var satirlar = deger.split("\n");

        for (var i = 0; i < satirlar.length; i++) p.send(satirlar[i]);
    }
}
