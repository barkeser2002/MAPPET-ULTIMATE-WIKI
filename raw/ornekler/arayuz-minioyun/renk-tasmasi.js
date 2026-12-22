// RENK TAŞMASI - Sol üst köşeden başla, renk seçerek bütün tahtayı tek renge boya.
// Kurulum: main fonksiyonunu bir tuşa bağla.

var N = 12, KARE = 13;                       // tahta kenarı ve kare boyu
var HAK = 22;                                // 12x12 ve 6 renk için dengeli; azaltırsan zorlaşır
var RENK = [0xe5564f, 0x45c97a, 0x4f8cff, 0xf0b23c, 0xa56bff, 0x26c6da];
var W = N * KARE + 24, H = N * KARE + 78;

function oku(ad) { return JSON.parse(String(mappet.get("tasma." + ad))); }

function yaz(ad, s) { mappet.set("tasma." + ad, JSON.stringify(s)); }

function yer(b, x, y, w, h) { return b.rx(0.5, x - W / 2).ry(0.5, y - H / 2).wh(w, h); }

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var s = { t: [], hamle: 0, bitti: false }, i;

    for (i = 0; i < N * N; i++) s.t.push(Math.floor(Math.random() * RENK.length));

    var ui = mappet.createUI(c, "handler").background();

    ui.graphics().rxy(0.5, 0.5).wh(W, H).anchor(0.5).rect(0, 0, W, H, 0xf0171b24);
    yer(ui.label("").id("bilgi").labelAnchor(0.5, 0.5), 12, 8, W - 24, 12);
    yer(ui.graphics().id("tahta"), 12, 24, N * KARE, N * KARE);

    for (i = 0; i < RENK.length; i++) yer(ui.button("").id("r_" + i).background(RENK[i]), 12 + i * 26, N * KARE + 30, 24, 20);

    yer(ui.button("Yeni oyun").id("yeni").background(0x3a4252), 12, H - 22, W - 24, 14);
    p.openUI(ui);
    yaz(String(p.getName()), s);
    ciz(p.getUIContext(), s);
    p.getUIContext().sendToPlayer();
}

function ciz(ctx, s)
{
    var g = ctx.get("tahta");

    g.removeAll();

    for (var y = 0; y < N; y++)
    {
        // Yan yana aynı renkler tek dikdörtgen olur: daha az çizim, daha küçük paket
        for (var x = 0; x < N; )
        {
            var son = x, r = s.t[y * N + x];

            while (son < N && s.t[y * N + son] === r) son++;

            g.rect(x * KARE, y * KARE, (son - x) * KARE, KARE, (0xff000000 | RENK[r]) >>> 0);
            x = son;
        }
    }

    ctx.get("bilgi").label("Hamle: " + s.hamle + " / " + HAK);
}

// Sol üstteki bölgeyi yeni renge boyar. Yığın kullanır, kendini çağırmaz.
function boya(t, yeni)
{
    var eski = t[0], yigin = [0];

    if (eski === yeni) return false;

    while (yigin.length > 0)
    {
        var i = yigin.pop(), x = i % N;

        if (t[i] !== eski) continue;

        t[i] = yeni;

        if (x > 0) yigin.push(i - 1);
        if (x < N - 1) yigin.push(i + 1);
        if (i >= N) yigin.push(i - N);
        if (i < N * N - N) yigin.push(i + N);
    }

    return true;
}

function tekRenk(t)
{
    for (var i = 1; i < t.length; i++) if (t[i] !== t[0]) return false;

    return true;
}

function handler(c)
{
    var p = c.getSubject(), ctx = p.getUIContext(), ad = String(p.getName());

    if (!ctx || ctx.isClosed()) return;

    var son = String(ctx.getLast() || "");

    if (son === "yeni") { main(c); return; }

    var s = oku(ad);

    if (son.indexOf("r_") !== 0 || s.bitti || !boya(s.t, Number(son.substring(2)))) return;

    s.hamle++;
    ciz(ctx, s);
    p.playStaticSound("minecraft:block.slime.place", 0.5, 1 + s.hamle * 0.03);

    if (tekRenk(s.t)) { s.bitti = true; ctx.get("bilgi").label("§aBitirdin! " + s.hamle + " hamle"); }
    else if (s.hamle >= HAK) { s.bitti = true; ctx.get("bilgi").label("§cHamlen bitti"); }

    yaz(ad, s);
}
