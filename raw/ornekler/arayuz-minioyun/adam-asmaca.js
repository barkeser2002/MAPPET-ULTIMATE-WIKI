// ADAM ASMACA - Türkçe harf tahtası, çizilen adam ve kendi kelime listen.
// Kurulum: main fonksiyonunu bir tuşa ya da NPC'ye bağla.

var KELIME = [                               // [kelime (büyük harfle), ipucu]
    ["ELMAS KAZMA", "Madencinin hayali"], ["ZOMBİ", "Güneşi sevmez"], ["ENDER İNCİSİ", "Fırlat ve ışınlan"],
    ["KÜTÜPHANE", "Sessiz ol"], ["ÇİFTLİK", "Buğday burada yetişir"], ["YAĞMUR", "Enderman bundan kaçar"],
    ["GÜÇLENDİRİCİ", "Kızıltaşı uzağa taşır"], ["İSKELET", "Ok atar"], ["DEĞİRMEN", "Un burada olur"], ["ŞÖVALYE", "Zırhı parlar"]
];
var HARF = "ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ".split("");
var HAK = 7;                                 // çizimdeki parça sayısı
var W = 330, H = 190;

// Her yanlışta bir parça: [x, y, w, h]. Önce direk, sonra adam.
var PARCA = [
    [[8, 96, 60, 4], [14, 8, 4, 88], [14, 8, 44, 4]],
    [[54, 12, 3, 12]], [[47, 24, 17, 15]], [[53, 39, 4, 26]],
    [[39, 44, 14, 3]], [[57, 44, 14, 3]], [[47, 65, 6, 3], [47, 65, 3, 18], [57, 65, 6, 3], [60, 65, 3, 18]]
];

function oku(p) { return JSON.parse(String(mappet.get("adam." + p.getName()))); }

function yaz(p, s) { mappet.set("adam." + p.getName(), JSON.stringify(s)); }

function yer(b, x, y, w, h) { return b.rx(0.5, x - W / 2).ry(0.5, y - H / 2).wh(w, h); }

function main(c)
{
    var p = c.getPlayer();                   // NPC'ye tıklanınca subject NPC'dir, bu yöntem oyuncuyu verir

    if (!p) return;

    var s = { no: Math.floor(Math.random() * KELIME.length), harfler: "", yanlis: 0, bitti: false };
    var ui = mappet.createUI(c, "handler").background();

    ui.graphics().rxy(0.5, 0.5).wh(W, H).anchor(0.5).rect(0, 0, W, H, 0xf0171b24);
    yer(ui.graphics().id("adam"), 10, 10, 84, 104);
    yer(ui.label(acik(s)).id("kelime").color(0xffffff).labelAnchor(0.5, 0.5), 100, 30, W - 110, 20);
    yer(ui.label("İpucu: " + KELIME[s.no][1]).color(0xaab2c4).labelAnchor(0.5, 0.5), 100, 56, W - 110, 14);
    yer(ui.label("").id("durum").labelAnchor(0.5, 0.5), 100, 76, W - 110, 14);
    yer(ui.button("Yeni kelime").id("yeni").background(0x2f6fde), 170, 96, 90, 18);

    for (var i = 0; i < HARF.length; i++)
    {
        yer(ui.button(HARF[i]).id("h_" + i).background(0x2b3344), 15 + (i % 10) * 30, 122 + Math.floor(i / 10) * 21, 28, 19);
    }

    p.openUI(ui);
    yaz(p, s);
    ciz(p.getUIContext(), s);
    p.getUIContext().sendToPlayer();
}

// Bulunan harfler açık, ötekiler alt çizgi: "Z O _ _ İ"
function acik(s)
{
    var k = KELIME[s.no][0], t = "";

    for (var i = 0; i < k.length; i++)
    {
        var h = k.charAt(i);

        t += (h === " " ? "  " : (s.harfler.indexOf(h) >= 0 ? h : "_")) + " ";
    }

    return t;
}

function ciz(ctx, s)
{
    var g = ctx.get("adam");

    g.removeAll();

    for (var i = 0; i < PARCA.length; i++)
    {
        for (var k = 0; k < PARCA[i].length; k++)
        {
            var d = PARCA[i][k];

            g.rect(d[0], d[1], d[2], d[3], i < s.yanlis ? 0xffe5564f : 0xff262c38);
        }
    }

    ctx.get("kelime").label(acik(s));
}

function handler(c)
{
    var p = c.getSubject(), ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var son = String(ctx.getLast() || ""), s = oku(p);

    if (son === "yeni") { main(c); return; }
    if (son.indexOf("h_") !== 0 || s.bitti) return;

    var h = HARF[Number(son.substring(2))], isabet = KELIME[s.no][0].indexOf(h) >= 0;

    if (s.harfler.indexOf(h) >= 0) return;

    s.harfler += h;

    if (!isabet) s.yanlis++;

    ctx.get(son).background(isabet ? 0x2f8f5b : 0x5a2b2b).enabled(false);
    p.playStaticSound(isabet ? "minecraft:block.note.pling" : "minecraft:block.note.bass", 0.5, isabet ? 1.5 : 0.7);

    if (acik(s).indexOf("_") < 0) { s.bitti = true; ctx.get("durum").label("§aKelimeyi buldun!"); }
    else if (s.yanlis >= HAK) { s.bitti = true; ctx.get("durum").label("§cKelime: " + KELIME[s.no][0]); }
    else ctx.get("durum").label("Kalan hak: " + (HAK - s.yanlis));

    ciz(ctx, s);
    yaz(p, s);
}
