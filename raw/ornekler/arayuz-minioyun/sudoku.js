// SUDOKU - Her açılışta yeni bulmaca, çakışan rakamlar kırmızı, yarım kalan oyun saklanır.
// Kurulum: main fonksiyonunu bir tuşa bağla. Fareyle kare seç, 1-9 tuşlarıyla yaz, geri silme tuşuyla sil.

var BOS = 42;                                // boşaltılan kare: 32 kolay, 42 orta, 52 zor
var KARE = 20;
var T = KARE * 9, W = T + 76, H = T + 16;

// Oyuncu durumunda saklanır: sunucu yeniden başlasa da kalır
function oku(p)
{
    var ham = String(p.getStates().getString("sudoku_oyun") || "");

    return ham === "" ? null : JSON.parse(ham);
}

function yaz(p, s) { p.getStates().setString("sudoku_oyun", JSON.stringify(s)); }

function yer(b, x, y, w, h) { return b.rx(0.5, x - W / 2).ry(0.5, y - H / 2).wh(w, h); }

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var s = oku(p), i;

    if (!s || s.bitti) s = yeniOyun();

    s.bas = Date.now();                      // süre, menü açıkken işler

    var ui = mappet.createUI(c, "handler").background();

    ui.graphics().rxy(0.5, 0.5).wh(W, H).anchor(0.5).rect(0, 0, W, H, 0xf0171b24);
    yer(ui.graphics().id("tahta"), 8, 8, T, T);
    yer(ui.click().id("tikla"), 8, 8, T, T);             // tahtanın üstünde görünmez tıklama alanı

    for (i = 0; i < 9; i++) yer(ui.button(String(i + 1)).id("n_" + (i + 1)).background(0x2b3344), T + 14 + (i % 3) * 19, 8 + Math.floor(i / 3) * 21, 17, 19);

    yer(ui.button("Sil").id("n_0").background(0x5a2b2b), T + 14, 72, 55, 17);
    yer(ui.label("").id("bilgi"), T + 14, 96, 58, 12);
    yer(ui.label("").id("durum"), T + 14, 110, 58, 12);
    yer(ui.button("Yeni").id("yeni").background(0x3a4252), T + 14, T - 9, 55, 17);

    for (i = 1; i <= 9; i++) ui.getCurrent().keybind(i + 1, "n_" + i, String(i));             // üst sıradaki 1-9
    ui.getCurrent().keybind(14, "n_0", "Sil").keybind(211, "n_0", "Sil");
    p.openUI(ui);
    yaz(p, s);
    ciz(p.getUIContext(), s);
    p.getUIContext().sendToPlayer();
}

function karistir(d)
{
    for (var i = d.length - 1; i > 0; i--)
    {
        var k = Math.floor(Math.random() * (i + 1)), t = d[i];

        d[i] = d[k];
        d[k] = t;
    }

    return d;
}

// 0-8 sırasını üçlü grupları bozmadan karıştırır: kurallar bozulmaz
function sira()
{
    var g = karistir([0, 1, 2]), s = [];

    for (var i = 0; i < 3; i++)
    {
        var ic = karistir([0, 1, 2]);

        for (var k = 0; k < 3; k++) s.push(g[i] * 3 + ic[k]);
    }

    return s;
}

// Geçerli bir taban tahtanın satır, sütun ve rakamları karıştırılır, sonra kareler boşaltılır
function yeniOyun()
{
    var satir = sira(), sutun = sira(), rakam = karistir([1, 2, 3, 4, 5, 6, 7, 8, 9]), t = [], yerler = [], sabit = [], i;

    for (i = 0; i < 81; i++)
    {
        var y = satir[Math.floor(i / 9)], x = sutun[i % 9];

        t.push(rakam[(y * 3 + Math.floor(y / 3) + x) % 9]);
        yerler.push(i);
    }

    karistir(yerler);

    for (i = 0; i < BOS; i++) t[yerler[i]] = 0;
    for (i = 0; i < 81; i++) sabit.push(t[i] !== 0 ? 1 : 0);

    return { t: t, sabit: sabit, sec: yerler[0], bitti: false, sure: 0, bas: Date.now() };
}

// Aynı satır, sütun ya da 3x3 kutuda aynı rakam var mı
function cakisir(t, i)
{
    var y = Math.floor(i / 9), x = i % 9;

    if (t[i] === 0) return false;

    for (var k = 0; k < 81; k++)
    {
        var ky = Math.floor(k / 9), kx = k % 9;

        if (k === i || t[k] !== t[i]) continue;
        if (ky === y || kx === x || (Math.floor(ky / 3) === Math.floor(y / 3) && Math.floor(kx / 3) === Math.floor(x / 3))) return true;
    }

    return false;
}

function ciz(ctx, s)
{
    var g = ctx.get("tahta"), secili = s.t[s.sec], i, bos = 0;

    g.removeAll();
    g.rect(0, 0, T, T, 0xff5b6478);          // kalın çizgilerin rengi

    for (i = 0; i < 81; i++)
    {
        var x = i % 9, y = Math.floor(i / 9), n = s.t[i], ayni = n !== 0 && n === secili;

        // 3x3 sınırlarında bir piksel fazla boşluk kalır
        g.rect(x * KARE + (x % 3 === 0 ? 2 : 1), y * KARE + (y % 3 === 0 ? 2 : 1), KARE - (x % 3 === 0 ? 2 : 1), KARE - (y % 3 === 0 ? 2 : 1),
            i === s.sec ? 0xff2f6fde : (ayni ? 0xff2a4a7f : 0xff20242d));

        if (n === 0) { bos++; continue; }

        g.text(String(n), x * KARE + 11, y * KARE + 6, cakisir(s.t, i) ? 0xffff6b60 : (s.sabit[i] ? 0xffaab2c4 : 0xffffffff), 0.5, 0);
    }

    ctx.get("bilgi").label("Boş: " + bos);
}

function handler(c)
{
    var p = c.getSubject(), ctx = p.getUIContext(), s = oku(p);

    if (!ctx || !s) return;

    if (ctx.isClosed())                      // ara verince süreyi durdur
    {
        s.sure += Date.now() - s.bas;
        yaz(p, s);
        return;
    }

    var son = String(ctx.getLast() || "") || String(ctx.getHotkey() || "");

    if (son === "yeni") { s.bitti = true; yaz(p, s); main(c); return; }
    if (s.bitti) return;

    if (son === "tikla")
    {
        var d = ctx.getData().getList("tikla");
        var x = Math.floor(d.getFloat(0) / KARE), y = Math.floor(d.getFloat(1) / KARE);

        s.sec = Math.max(0, Math.min(8, y)) * 9 + Math.max(0, Math.min(8, x));
    }
    else if (son.indexOf("n_") === 0 && !s.sabit[s.sec]) s.t[s.sec] = Number(son.substring(2));

    ciz(ctx, s);

    if (tamam(s.t))
    {
        var sn = Math.round((s.sure + Date.now() - s.bas) / 1000);

        s.bitti = true;
        ctx.get("durum").label("§aBitti! " + Math.floor(sn / 60) + ":" + (sn % 60 < 10 ? "0" : "") + (sn % 60));
        p.playStaticSound("minecraft:entity.player.levelup", 0.8, 1);
    }

    yaz(p, s);
}

// Saklanan çözüme değil kurallara bakılır: birden çok çözüm varsa hepsi kabul edilir
function tamam(t)
{
    for (var i = 0; i < 81; i++) if (t[i] === 0 || cakisir(t, i)) return false;

    return true;
}
