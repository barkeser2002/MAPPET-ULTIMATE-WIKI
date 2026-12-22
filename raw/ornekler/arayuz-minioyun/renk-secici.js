// RENK SEÇİCİ - Kırmızı, yeşil, mavi ve opaklık ayarı; script kodunu sohbete yazar.
// Kurulum: main fonksiyonunu bir tuşa bağla. Menü çizerken renk kodu bulmak için kullan.

var W = 250, H = 176;
var KANAL = ["kirmizi", "yesil", "mavi", "opak"];
var HAZIR = [0xe5564f, 0xf0b23c, 0xfff176, 0x45c97a, 0x26c6da, 0x4f8cff, 0xa56bff, 0xff6fb5, 0xffffff, 0x8a93a6, 0x2b3344, 0x101318];

function onalti(n, uzunluk)
{
    var t = Number(n).toString(16);

    while (t.length < uzunluk) t = "0" + t;

    return t;
}

function yer(b, x, y, w, h) { return b.rx(0.5, x - W / 2).ry(0.5, y - H / 2).wh(w, h); }

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ui = mappet.createUI(c, "handler").background();
    var g = ui.graphics().rxy(0.5, 0.5).wh(W, H).anchor(0.5);
    var etiket = ["Kırmızı", "Yeşil", "Mavi", "Opaklık"], ilk = [79, 140, 255, 255], i;

    g.rect(0, 0, W, H, 0xf0171b24);
    g.text("§lRENK SEÇİCİ", 12, 10, 0xffffffff);

    for (i = 0; i < 4; i++)
    {
        yer(ui.label(etiket[i]).color(0xaab2c4).labelAnchor(0, 0.5), 12, 28 + i * 20, 56, 16);
        yer(ui.trackpad(ilk[i]).id(KANAL[i]).limit(0, 255, true).updateDelay(60), 70, 28 + i * 20, 76, 16);
    }

    yer(ui.graphics().id("onizleme"), 156, 28, 82, 76);
    yer(ui.label("").id("kod").labelAnchor(0.5, 0.5).color(0xffffff), 12, 110, W - 24, 14);

    for (i = 0; i < HAZIR.length; i++) yer(ui.button("").id("h_" + i), 12 + i * 19, 128, 17, 14).background(HAZIR[i]);

    yer(ui.button("Kodu sohbete yaz").id("yaz").background(0x2f6fde), 12, 150, 140, 18);
    yer(ui.button("Kapat").id("kapat").background(0x3a4252), 158, 150, 80, 18);

    p.openUI(ui, true);
    goster(p.getUIContext(), ilk);           // menü açıldıktan sonra da aynı fonksiyon çizer
    p.getUIContext().sendToPlayer();
}

function goster(ctx, k)
{
    var g = ctx.get("onizleme");
    var argb = ((k[3] << 24) | (k[0] << 16) | (k[1] << 8) | k[2]) >>> 0;    // >>> 0: eksi sayı çıkmasın

    g.removeAll();

    for (var i = 0; i < 24; i++)             // damalı zemin saydamlığı gösterir
    {
        var sutun = i % 6, satir = Math.floor(i / 6);

        g.rect(sutun * 14, satir * 19, sutun === 5 ? 12 : 14, 19, (sutun + satir) % 2 === 0 ? 0xff9a9a9a : 0xff6a6a6a);
    }

    g.rect(0, 0, 82, 76, argb);
    ctx.get("kod").label("0x" + onalti(argb, 8) + "  §8|§r  #" + onalti(argb & 0xffffff, 6));
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var son = String(ctx.getLast() || ""), data = ctx.getData(), k = [], i;

    if (son === "kapat") { p.closeUI(); return; }

    if (son.indexOf("h_") === 0)             // hazır renk: üç kaydırıcıya da yaz
    {
        var rgb = HAZIR[Number(son.substring(2))];
        var parca = [(rgb >> 16) & 255, (rgb >> 8) & 255, rgb & 255];

        for (i = 0; i < 3; i++)
        {
            ctx.get(KANAL[i]).value(parca[i]);
            data.setInt(KANAL[i], parca[i]); // sunucudaki kopyayı da değiştir
        }
    }

    for (i = 0; i < 4; i++) k.push(data.getInt(KANAL[i]));

    goster(ctx, k);

    if (son === "yaz")
    {
        var alt = onalti(((k[0] << 16) | (k[1] << 8) | k[2]) >>> 0, 6);

        p.send("§7Grafik (ARGB): §f0x" + onalti(k[3], 2) + alt + " §7| Düğme (RGB): §f0x" + alt + " §7| Athena: §f#" + alt);
    }
}
