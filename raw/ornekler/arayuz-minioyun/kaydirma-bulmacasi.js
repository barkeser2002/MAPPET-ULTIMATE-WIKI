// KAYDIRMA BULMACASI - Taşları boşluğa kaydırıp 1'den 15'e sırala. Fareyle ya da ok tuşlarıyla.
// Kurulum: main fonksiyonunu bir tuşa ya da bloğa bağla.

var N = 4;                                   // 3: kolay, 4: klasik, 5: zor
var KARE = 34;
var W = N * KARE + 16, H = W + 44;

function oku(ad)
{
    var ham = mappet.get("kaydirma." + ad);

    return ham ? JSON.parse(String(ham)) : null;
}

function yaz(ad, s) { mappet.set("kaydirma." + ad, JSON.stringify(s)); }

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ad = String(p.getName()), s = oku(ad);

    if (!s || s.bitti || s.t.length !== N * N) s = yeniTahta();      // yarım kalan oyun sürer

    s.bas = Date.now();                      // süre, menü açıkken işler

    var ui = mappet.createUI(c, "handler").background(), i;

    ui.graphics().rxy(0.5, 0.5).wh(W, H).anchor(0.5).rect(0, 0, W, H, 0xf0171b24);
    ui.label("").id("bilgi").rx(0.5, -W / 2 + 8).ry(0.5, -H / 2 + 8).wh(W - 16, 12).labelAnchor(0.5, 0.5);

    for (i = 0; i < N * N; i++)
    {
        ui.button("").id("t_" + i).rx(0.5, -W / 2 + 8 + (i % N) * KARE).ry(0.5, -H / 2 + 24 + Math.floor(i / N) * KARE).wh(KARE - 2, KARE - 2);
    }

    ui.button("Karıştır").id("yeni").rx(0.5, -W / 2 + 8).ry(0.5, H / 2 - 20).wh(W - 16, 14).background(0x3a4252);
    ui.getCurrent().keybind(200, "yukari", "Yukarı").keybind(208, "asagi", "Aşağı").keybind(203, "sol", "Sol").keybind(205, "sag", "Sağ");
    p.openUI(ui);
    yaz(ad, s);
    ciz(p.getUIContext(), s);
    p.getUIContext().sendToPlayer();
}

// Çözülmüş tahtadan rastgele geçerli hamlelerle karıştırılır: her tahta çözülebilir kalır
function yeniTahta()
{
    var s = { t: [], hamle: 0, bitti: false, sure: 0, bas: Date.now() }, i, onceki = -1;

    for (i = 0; i < N * N; i++) s.t.push((i + 1) % (N * N));

    for (i = 0; i < N * N * 20; i++)
    {
        var bos = s.t.indexOf(0), k = komsular(bos), sec = k[Math.floor(Math.random() * k.length)];

        if (sec === onceki) continue;        // yaptığını hemen geri alma

        s.t[bos] = s.t[sec];
        s.t[sec] = 0;
        onceki = bos;
    }

    return s;
}

function komsular(i)
{
    var x = i % N, y = Math.floor(i / N), s = [];

    if (x > 0) s.push(i - 1);
    if (x < N - 1) s.push(i + 1);
    if (y > 0) s.push(i - N);
    if (y < N - 1) s.push(i + N);

    return s;
}

function ciz(ctx, s)
{
    for (var i = 0; i < N * N; i++)
    {
        var n = s.t[i], yerinde = n === i + 1;

        ctx.get("t_" + i).label(n === 0 ? "" : String(n)).background(n === 0 ? 0x11151c : (yerinde ? 0x2f8f5b : 0x2f4a8f));
    }

    ctx.get("bilgi").label("Hamle: " + s.hamle);
}

function handler(c)
{
    var p = c.getSubject(), ctx = p.getUIContext(), ad = String(p.getName()), s = oku(ad);

    if (!ctx || !s) return;

    if (ctx.isClosed()) { s.sure += Date.now() - s.bas; yaz(ad, s); return; }        // ara verince süreyi durdur

    var son = String(ctx.getLast() || ""), tus = String(ctx.getHotkey() || "");

    if (son === "yeni") { s = yeniTahta(); yaz(ad, s); ciz(ctx, s); return; }
    if (s.bitti) return;

    var bos = s.t.indexOf(0), i = -1;

    if (son.indexOf("t_") === 0) i = Number(son.substring(2));
    else if (tus === "yukari") i = bos + N;  // ok yönü taşın gideceği yöndür
    else if (tus === "asagi") i = bos - N;
    else if (tus === "sol") i = bos + 1;
    else if (tus === "sag") i = bos - 1;

    if (komsular(bos).indexOf(i) < 0) return;

    s.t[bos] = s.t[i];
    s.t[i] = 0;
    s.hamle++;
    p.playStaticSound("minecraft:block.stone.step", 0.6, 1.4);
    s.bitti = cozuldu(s.t);
    ciz(ctx, s);

    if (s.bitti)
    {
        ctx.get("bilgi").label("§aBitti! " + s.hamle + " hamle, " + Math.round((s.sure + Date.now() - s.bas) / 1000) + " sn");
        p.playStaticSound("minecraft:entity.player.levelup", 0.8, 1);
    }

    yaz(ad, s);
}

function cozuldu(t)
{
    for (var i = 0; i < t.length - 1; i++) if (t[i] !== i + 1) return false;

    return true;
}
