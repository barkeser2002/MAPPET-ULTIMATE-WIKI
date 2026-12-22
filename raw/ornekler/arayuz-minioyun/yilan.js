// YILAN - Ok tuşları ya da WASD ile oynanan klasik yılan. Yedikçe uzar ve hızlanır.
// Kurulum: main fonksiyonunu bir tuşa bağla.

var EN = 20, BOY = 14, KARE = 12;            // tahta ölçüsü (kare) ve kare boyu (piksel)
var YAVAS = 5, HIZLI = 2;                    // iki adım arası tick: başta ve en sonda
var DUVAR = true;                            // false: kenardan çıkan karşı taraftan girer
var YON = { yukari: [0, -1], asagi: [0, 1], sol: [-1, 0], sag: [1, 0] };
var TUS = [[200, "yukari"], [17, "yukari"], [208, "asagi"], [31, "asagi"], [203, "sol"], [30, "sol"], [205, "sag"], [32, "sag"]];

function oku(ad)
{
    var ham = mappet.get("yilan." + ad);

    return ham ? JSON.parse(String(ham)) : null;
}

function yaz(ad, s) { mappet.set("yilan." + ad, JSON.stringify(s)); }

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var W = EN * KARE, H = BOY * KARE, ad = String(p.getName());
    var ui = mappet.createUI(c, "handler").background().paused(false);      // tek oyunculuda sayaçlar durmasın

    ui.graphics().rxy(0.5, 0.5).wh(W + 12, H + 48).anchor(0.5).rect(0, 0, W + 12, H + 48, 0xf0171b24);
    ui.label("").id("bilgi").rx(0.5, -W / 2).ry(0.5, -H / 2 - 18).wh(W, 12);
    ui.graphics().id("tahta").rx(0.5, -W / 2).ry(0.5, -H / 2 - 2).wh(W, H);
    ui.button("Başla").id("basla").rx(0.5, -W / 2).ry(0.5, H / 2 + 4).wh(W, 16).background(0x2f8f5b);

    for (var i = 0; i < TUS.length; i++) ui.getCurrent().keybind(TUS[i][0], TUS[i][1], "Yön");

    p.openUI(ui);

    var s = yeniOyun();

    yaz(ad, s);
    ciz(p.getUIContext(), s, p.getStates().getNumber("yilan_rekor"));
    p.getUIContext().sendToPlayer();
}

function yeniOyun()
{
    var y = Math.floor(BOY / 2), s = { g: [[6, y], [5, y], [4, y]], yon: "sag", sira: [], yem: null, jeton: "", puan: 0 };

    s.yem = yemKoy(s.g);

    return s;
}

// Yem boş bir kareye konur; tahta doluysa null döner
function yemKoy(g)
{
    var dolu = {}, bos = [], i;

    for (i = 0; i < g.length; i++) dolu[g[i][0] + "," + g[i][1]] = true;

    for (i = 0; i < EN * BOY; i++)
    {
        var x = i % EN, y = Math.floor(i / EN);

        if (!dolu[x + "," + y]) bos.push([x, y]);
    }

    return bos.length === 0 ? null : bos[Math.floor(Math.random() * bos.length)];
}

function ciz(ctx, s, rekor)
{
    var g = ctx.get("tahta");

    g.removeAll();
    g.rect(0, 0, EN * KARE, BOY * KARE, 0xff20242d);

    if (s.yem) g.rect(s.yem[0] * KARE + 2, s.yem[1] * KARE + 2, KARE - 4, KARE - 4, 0xffe5564f);

    for (var i = 0; i < s.g.length; i++) g.rect(s.g[i][0] * KARE, s.g[i][1] * KARE, KARE - 1, KARE - 1, i === 0 ? 0xffb6f2c8 : 0xff45c97a);

    ctx.get("bilgi").label("Puan: " + s.puan + "   §7Rekor: " + rekor);
}

function adim(c, ad, jeton)
{
    var p = c.getServer().getPlayer(ad), ctx = p ? p.getUIContext() : null, s = oku(ad);

    if (!ctx || ctx.isClosed() || !ctx.get("tahta") || !s || s.jeton !== jeton) return;

    if (s.sira.length > 0) s.yon = s.sira.shift();                   // her adımda en çok bir dönüş

    var bas = [s.g[0][0] + YON[s.yon][0], s.g[0][1] + YON[s.yon][1]];

    if (!DUVAR) bas = [(bas[0] + EN) % EN, (bas[1] + BOY) % BOY];

    var yedi = s.yem && bas[0] === s.yem[0] && bas[1] === s.yem[1];

    if (!yedi) s.g.pop();                    // önce kuyruk çekilir: kuyruğun boşalttığı kareye girilebilir

    if (carpti(s.g, bas)) { bitir(p, ctx, s); ctx.sendToPlayer(); return; }

    s.g.unshift(bas);

    if (yedi)
    {
        s.puan++;
        s.yem = yemKoy(s.g);
        p.playStaticSound("minecraft:entity.generic.eat", 0.6, 1.3);
    }

    yaz(ad, s);
    ciz(ctx, s, p.getStates().getNumber("yilan_rekor"));
    ctx.sendToPlayer();
    c.scheduleScript(Math.max(HIZLI, YAVAS - Math.floor(s.puan / 8)), function (x) { adim(x, ad, jeton); });
}

function carpti(g, bas)
{
    if (bas[0] < 0 || bas[1] < 0 || bas[0] >= EN || bas[1] >= BOY) return true;

    for (var i = 0; i < g.length; i++) if (g[i][0] === bas[0] && g[i][1] === bas[1]) return true;

    return false;
}

function bitir(p, ctx, s)
{
    var st = p.getStates(), rekor = st.getNumber("yilan_rekor");

    if (s.puan > rekor) st.setNumber("yilan_rekor", s.puan);

    s.jeton = "";
    yaz(String(p.getName()), s);
    ctx.get("bilgi").label("§cÇarptın! §fPuan: " + s.puan + (s.puan > rekor ? "  §eYeni rekor" : ""));
    ctx.get("basla").label("Tekrar").visible(true);
    p.playStaticSound("minecraft:block.note.bass", 0.8, 0.6);
}

function handler(c)
{
    var p = c.getSubject(), ctx = p.getUIContext(), ad = String(p.getName()), s = oku(ad);

    if (!ctx || ctx.isClosed() || !s) return;

    var tus = String(ctx.getHotkey() || "");

    if (String(ctx.getLast()) === "basla" && s.jeton === "")
    {
        s = yeniOyun();
        s.jeton = String(Math.random());
        yaz(ad, s);
        ctx.get("basla").visible(false);

        var jeton = s.jeton;

        c.scheduleScript(10, function (x) { adim(x, ad, jeton); });
    }
    else if (YON[tus] && s.jeton !== "" && s.sira.length < 2)
    {
        var son = s.sira.length > 0 ? s.sira[s.sira.length - 1] : s.yon;

        // Aynı yön ve tam geri dönüş sayılmaz
        if (YON[son][0] === YON[tus][0] || YON[son][1] === YON[tus][1]) return;

        s.sira.push(tus);
        yaz(ad, s);
    }
}
