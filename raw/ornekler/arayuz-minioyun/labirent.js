// LABİRENT - Her seferinde yeni bir labirent. Ok tuşlarıyla çıkışa ulaş; sis açıksa yalnızca çevreni görürsün.
// Kurulum: main fonksiyonunu bir tuşa bağla.

var EN = 29, BOY = 17;                       // tek sayı olmalı (duvarlar da kare sayılır)
var KARE = 11;
var SIS = 4;                                 // görüş uzaklığı, 0: sis yok
var TUS = [[200, 0, -1], [17, 0, -1], [208, 0, 1], [31, 0, 1], [203, -1, 0], [30, -1, 0], [205, 1, 0], [32, 1, 0]];

function oku(ad)
{
    var ham = mappet.get("labirent." + ad);

    return ham ? JSON.parse(String(ham)) : null;
}

function yaz(ad, s) { mappet.set("labirent." + ad, JSON.stringify(s)); }

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var W = EN * KARE, H = BOY * KARE, sol = -Math.floor(W / 2), ust = -Math.floor(H / 2), ad = String(p.getName());
    var ui = mappet.createUI(c, "handler").background();

    ui.graphics().rxy(0.5, 0.5).wh(W + 12, H + 26).anchor(0.5).rect(0, 0, W + 12, H + 26, 0xf0171b24);
    ui.label("").id("bilgi").rx(0.5, sol).ry(0.5, ust - 8).wh(W - 70, 12);
    ui.button("Yeni").id("yeni").rx(0.5, sol + W - 60).ry(0.5, ust - 10).wh(60, 13).background(0x3a4252);
    ui.graphics().id("harita").rx(0.5, sol).ry(0.5, ust + 7).wh(W, H);

    for (var i = 0; i < TUS.length; i++) ui.getCurrent().keybind(TUS[i][0], "yon_" + i, "Yürü");

    p.openUI(ui);

    var s = { d: uret(), x: 1, y: 1, adim: 0, bas: Date.now(), bitti: false };

    yaz(ad, s);
    ciz(p.getUIContext(), s);
    p.getUIContext().sendToPlayer();
}

// Derinlik öncelikli kazma: duvarla başla, iki kare atlayarak yol aç, tıkanınca geri dön.
// Her satır bir yazıdır: "#" duvar, "." yol.
function uret()
{
    var d = [], x, y, yigin = [[1, 1]], yonler = [[2, 0], [-2, 0], [0, 2], [0, -2]];

    for (y = 0; y < BOY; y++)
    {
        d.push([]);

        for (x = 0; x < EN; x++) d[y].push("#");
    }

    d[1][1] = ".";

    while (yigin.length > 0)
    {
        var k = yigin[yigin.length - 1], acik = [];

        for (var i = 0; i < 4; i++)
        {
            x = k[0] + yonler[i][0];
            y = k[1] + yonler[i][1];

            if (x > 0 && y > 0 && x < EN - 1 && y < BOY - 1 && d[y][x] === "#") acik.push([x, y]);
        }

        if (acik.length === 0) { yigin.pop(); continue; }

        var sec = acik[Math.floor(Math.random() * acik.length)];

        d[(k[1] + sec[1]) / 2][(k[0] + sec[0]) / 2] = ".";           // aradaki duvarı kaldır
        d[sec[1]][sec[0]] = ".";
        yigin.push(sec);
    }

    for (y = 0; y < BOY; y++) d[y] = d[y].join("");

    return d;
}

function gorunur(s, x, y) { return SIS === 0 || s.bitti || Math.max(Math.abs(x - s.x), Math.abs(y - s.y)) <= SIS; }

function ciz(ctx, s)
{
    var g = ctx.get("harita");

    g.removeAll();
    g.rect(0, 0, EN * KARE, BOY * KARE, 0xff0c0f14);

    for (var y = 0; y < BOY; y++)
    {
        for (var x = 0; x < EN; )
        {
            var tur = gorunur(s, x, y) ? s.d[y].charAt(x) : " ", bas = x;

            while (x < EN && (gorunur(s, x, y) ? s.d[y].charAt(x) : " ") === tur) x++;       // yan yana aynıları birleştir

            if (tur !== " ") g.rect(bas * KARE, y * KARE, (x - bas) * KARE, KARE, tur === "#" ? 0xff3c4a66 : 0xff1a1f29);
        }
    }

    g.rect((EN - 2) * KARE + 2, (BOY - 2) * KARE + 2, KARE - 4, KARE - 4, 0xff45c97a);       // çıkış sisin ardından da görünür
    g.rect(s.x * KARE + 2, s.y * KARE + 2, KARE - 4, KARE - 4, 0xfff0b23c);
    ctx.get("bilgi").label("Adım: " + s.adim);
}

function handler(c)
{
    var p = c.getSubject(), ctx = p.getUIContext(), ad = String(p.getName()), s = oku(ad);

    if (!ctx || ctx.isClosed() || !s) return;

    if (String(ctx.getLast()) === "yeni") { main(c); return; }

    var tus = String(ctx.getHotkey() || "");

    if (tus.indexOf("yon_") !== 0 || s.bitti) return;

    var t = TUS[Number(tus.substring(4))], x = s.x + t[1], y = s.y + t[2];

    if (s.d[y].charAt(x) === "#") return;

    // Koridorda düz git: yol ayrımına ya da köşeye kadar tek basış yeter
    do
    {
        s.x = x;
        s.y = y;
        s.adim++;
        x += t[1];
        y += t[2];
    }
    while (s.d[y].charAt(x) === "." && !ayrim(s, t));

    s.bitti = s.x === EN - 2 && s.y === BOY - 2;
    ciz(ctx, s);

    if (s.bitti)
    {
        var sn = Math.round((Date.now() - s.bas) / 100) / 10, st = p.getStates(), rekor = st.getNumber("labirent_rekor");

        if (rekor === 0 || sn < rekor) st.setNumber("labirent_rekor", sn);

        ctx.get("bilgi").label("§aÇıktın! " + s.adim + " adım, " + sn + " sn" + (rekor === 0 || sn < rekor ? " §eRekor" : ""));
        p.playStaticSound("minecraft:entity.player.levelup", 0.8, 1);
    }

    yaz(ad, s);
}

// Bulunduğu karede yana açılan yol var mı
function ayrim(s, t)
{
    return s.d[s.y + t[1]].charAt(s.x + t[2]) === "." || s.d[s.y - t[1]].charAt(s.x - t[2]) === ".";
}
