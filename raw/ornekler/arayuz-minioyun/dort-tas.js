// DÖRT TAŞ - Sütuna pul at, dört pulunu yan yana getir. Rakip birkaç hamle ilerisini düşünür.
// Kurulum: main fonksiyonunu bir tuşa ya da NPC'ye bağla.

var EN = 7, BOY = 6, KARE = 26;
var DERINLIK = 4;                            // rakibin baktığı hamle sayısı: 2 kolay, 4 orta, 5 zor (daha yavaş)
var SIRA = [3, 2, 4, 1, 5, 0, 6];            // önce orta sütunlar: arama daha çabuk biter
var W = EN * KARE + 16, H = BOY * KARE + 66;

function oku(ad) { return JSON.parse(String(mappet.get("dorttas." + ad))); }

function yaz(ad, s) { mappet.set("dorttas." + ad, JSON.stringify(s)); }

function yer(b, x, y, w, h) { return b.rx(0.5, x - W / 2).ry(0.5, y - H / 2).wh(w, h); }

function main(c)
{
    var p = c.getPlayer();                   // NPC'ye tıklanınca subject NPC'dir, bu yöntem oyuncuyu verir

    if (!p) return;

    var s = { t: [], bitti: false, dusunuyor: false, son: -1, jeton: String(Math.random()) }, i;

    for (i = 0; i < EN * BOY; i++) s.t.push(0);          // 0 boş, 1 oyuncu, 2 rakip

    var ui = mappet.createUI(c, "handler").background().paused(false);      // tek oyunculuda sayaçlar durmasın

    ui.graphics().rxy(0.5, 0.5).wh(W, H).anchor(0.5).rect(0, 0, W, H, 0xf0171b24);
    yer(ui.label("Sıra sende").id("bilgi").labelAnchor(0.5, 0.5), 8, 6, W - 16, 12);

    for (i = 0; i < EN; i++) yer(ui.button("v").id("s_" + i).background(0x2f6fde), 8 + i * KARE, 22, KARE - 2, 14);

    yer(ui.graphics().id("tahta"), 8, 38, EN * KARE, BOY * KARE);
    yer(ui.button("Yeni oyun").id("yeni").background(0x3a4252), 8, H - 22, W - 16, 15);
    p.openUI(ui);
    yaz(String(p.getName()), s);
    ciz(p.getUIContext(), s);
    p.getUIContext().sendToPlayer();
}

function ciz(ctx, s)
{
    var g = ctx.get("tahta");

    g.removeAll();
    g.rect(0, 0, EN * KARE - 2, BOY * KARE, 0xff1f3f86);

    for (var i = 0; i < EN * BOY; i++)
    {
        var x = (i % EN) * KARE, y = Math.floor(i / EN) * KARE;
        var renk = [0xff11151c, 0xfff0b23c, 0xffe5564f][s.t[i]];

        g.rect(x + 4, y + 3, 16, 20, renk);              // iki dikdörtgen üst üste: yuvarlak görünür
        g.rect(x + 2, y + 5, 20, 16, renk);

        if (i === s.son) g.rect(x + 9, y + 10, 6, 6, 0xffffffff);
    }
}

// Pulu atar, düştüğü karenin sırasını döner; sütun doluysa -1
function at(t, sutun, kim)
{
    for (var y = BOY - 1; y >= 0; y--)
    {
        var i = y * EN + sutun;

        if (t[i] === 0) { t[i] = kim; return i; }
    }

    return -1;
}

// Dört karelik bütün diziler bir kez hazırlanır
var DIZI = (function ()
{
    var yon = [[1, 0], [0, 1], [1, 1], [1, -1]], s = [];

    for (var y = 0; y < BOY; y++) for (var x = 0; x < EN; x++) for (var k = 0; k < 4; k++)
    {
        var ex = x + yon[k][0] * 3, ey = y + yon[k][1] * 3;

        if (ex < 0 || ex >= EN || ey < 0 || ey >= BOY) continue;

        var d = [];

        for (var n = 0; n < 4; n++) d.push((y + yon[k][1] * n) * EN + x + yon[k][0] * n);

        s.push(d);
    }

    return s;
})();

// Rakip için artı, oyuncu için eksi puan. Dörtlü varsa çok büyük sayı.
function degerle(t)
{
    var puan = 0, agirlik = [0, 1, 6, 40, 100000];

    for (var i = 0; i < DIZI.length; i++)
    {
        var d = DIZI[i], bir = 0, iki = 0;

        for (var n = 0; n < 4; n++)
        {
            if (t[d[n]] === 1) bir++;
            else if (t[d[n]] === 2) iki++;
        }

        if (bir === 0) puan += agirlik[iki];
        else if (iki === 0) puan -= agirlik[bir];
    }

    return puan;
}

// Alfa-beta araması: iki taraf da en iyi hamlesini oynarsa ne olur?
function ara(t, derin, alfa, beta, rakipSirasi)
{
    var deger = degerle(t);

    if (derin === 0 || Math.abs(deger) > 50000) return deger + (deger > 0 ? derin : -derin);

    var enIyi = rakipSirasi ? -1e9 : 1e9, oynandi = false;

    for (var k = 0; k < EN && alfa < beta; k++)
    {
        var i = at(t, SIRA[k], rakipSirasi ? 2 : 1);

        if (i < 0) continue;

        oynandi = true;

        var v = ara(t, derin - 1, alfa, beta, !rakipSirasi);

        t[i] = 0;                            // hamleyi geri al

        if (rakipSirasi) { enIyi = Math.max(enIyi, v); alfa = Math.max(alfa, v); }
        else { enIyi = Math.min(enIyi, v); beta = Math.min(beta, v); }
    }

    return oynandi ? enIyi : 0;
}

function hamleBul(t)
{
    var enIyi = -1e9, sutun = -1;

    for (var k = 0; k < EN; k++)
    {
        var i = at(t, SIRA[k], 2);

        if (i < 0) continue;

        var v = ara(t, DERINLIK - 1, -1e9, 1e9, false);

        t[i] = 0;

        if (v > enIyi) { enIyi = v; sutun = SIRA[k]; }
    }

    return sutun;
}

function rakip(c, ad, jeton)
{
    var p = c.getServer().getPlayer(ad), ctx = p ? p.getUIContext() : null, s = oku(ad);

    if (!ctx || ctx.isClosed() || !ctx.get("tahta") || s.jeton !== jeton) return;

    s.son = at(s.t, hamleBul(s.t), 2);
    s.dusunuyor = false;
    sonucBak(p, ctx, s);
    ctx.sendToPlayer();
}

function sonucBak(p, ctx, s)
{
    var v = degerle(s.t), yazi = s.dusunuyor ? "Rakip düşünüyor..." : "Sıra sende";

    if (v < -50000) yazi = "§aKazandın!";
    else if (v > 50000) yazi = "§cRakip kazandı";
    else if (s.t.indexOf(0) < 0) yazi = "§eBerabere";

    s.bitti = Math.abs(v) > 50000 || s.t.indexOf(0) < 0;
    ctx.get("bilgi").label(yazi);
    ciz(ctx, s);
    yaz(String(p.getName()), s);
    p.playStaticSound("minecraft:block.wood.place", 0.7, 1.2);
}

function handler(c)
{
    var p = c.getSubject(), ctx = p.getUIContext(), ad = String(p.getName());

    if (!ctx || ctx.isClosed()) return;

    var son = String(ctx.getLast() || "");

    if (son === "yeni") { main(c); return; }

    var s = oku(ad);

    if (son.indexOf("s_") !== 0 || s.bitti || s.dusunuyor) return;

    var i = at(s.t, Number(son.substring(2)), 1);

    if (i < 0) return;                       // sütun dolu

    s.son = i;
    s.dusunuyor = true;
    sonucBak(p, ctx, s);

    if (s.bitti) return;

    var jeton = s.jeton;

    c.scheduleScript(10, function (x) { rakip(x, ad, jeton); });
}
