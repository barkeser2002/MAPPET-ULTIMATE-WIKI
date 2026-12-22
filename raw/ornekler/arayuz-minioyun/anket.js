// ANKET - Tek oy, canlı sonuç çubukları. Biri oy verince açık bütün menüler yenilenir.
// Kurulum: main fonksiyonunu tuşa, NPC'ye ya da ".anket" sohbet komutuna bağla.

var ANKET = {
    no: "etkinlik1",                         // yeni ankette değiştir; eski oylar karışmaz
    soru: "Hafta sonu hangi etkinlik olsun?",
    secenek: ["Parkur yarışı", "Bina yarışması", "Zindan baskını", "Balık turnuvası"]
};

var RENK = [0xff4f8cff, 0xff45c97a, 0xfff0b23c, 0xffe5564f, 0xffa56bff];
var W = 250, SATIR = 26;
var H = 62 + ANKET.secenek.length * SATIR;

function oylar(c)
{
    var st = c.getServer().getStates(), s = [];

    for (var i = 0; i < ANKET.secenek.length; i++) s.push(st.getNumber("anket." + ANKET.no + "." + i));

    return s;
}

// 0: oy vermedi, 1 ve üstü: seçtiği satır + 1
function oyu(p) { return p.getStates().getNumber("anket." + ANKET.no); }

function main(c)
{
    var p = c.getPlayer();                   // NPC'ye tıklanınca subject NPC'dir, bu yöntem oyuncuyu verir

    if (!p) return;

    var ui = mappet.createUI(c, "handler").background();
    var g = ui.graphics().rxy(0.5, 0.5).wh(W, H).anchor(0.5);
    var verdi = oyu(p) > 0;

    g.rect(0, 0, W, H, 0xf0171b24);
    g.rect(0, 0, W, 2, RENK[0]);
    g.text("§l" + ANKET.soru, W / 2, 12, 0xffffffff, 0.5, 0);

    // Kimlik ankete özel: başka menüyle karışmaz
    sonucCiz(ui.graphics().id("anket_sonuc").rxy(0.5, 0.5).wh(W, H).anchor(0.5), oylar(c), oyu(p));

    for (var i = 0; i < ANKET.secenek.length; i++)
    {
        var b = ui.button("Oy ver").id("oy_" + i);

        b.rx(0.5, W / 2 - 56).ry(0.5, -H / 2 + 34 + i * SATIR).wh(46, 18);
        b.background(0x2f3b52).visible(!verdi);
    }

    p.openUI(ui);
}

function sonucCiz(g, sayilar, secim)
{
    var toplam = 0, i;

    for (i = 0; i < sayilar.length; i++) toplam += sayilar[i];

    g.removeAll();

    for (i = 0; i < sayilar.length; i++)
    {
        var y = 32 + i * SATIR;
        var oran = toplam > 0 ? sayilar[i] / toplam : 0;
        var boy = secim > 0 ? W - 20 : W - 76;       // oydan sonra çubuk düğmenin yerini de kaplar

        g.rect(10, y, boy, 22, 0xff232a38);

        if (secim > 0 && oran > 0) g.rect(10, y, Math.round(boy * oran), 22, (RENK[i % RENK.length] & 0xffffff) | (0x70 << 24));

        g.text((secim === i + 1 ? "§l> " : "") + ANKET.secenek[i], 16, y + 7, 0xffffffff);

        if (secim > 0) g.text("%" + Math.round(oran * 100) + " §7(" + sayilar[i] + ")", W - 16, y + 7, 0xffffffff, 1, 0);
    }

    g.text(secim > 0 ? "Toplam " + toplam + " oy" : "Sonuçlar oy verince görünür", W / 2, H - 18, 0xff8a93a6, 0.5, 0);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var son = String(ctx.getLast() || "");

    if (son.indexOf("oy_") !== 0 || oyu(p) > 0) return;      // ikinci oy sayılmaz

    var i = Number(son.substring(3));

    if (!ANKET.secenek[i]) return;

    c.getServer().getStates().add("anket." + ANKET.no + "." + i, 1);
    p.getStates().setNumber("anket." + ANKET.no, i + 1);
    p.playStaticSound("minecraft:entity.experience_orb.pickup", 0.6, 1.2);

    for (var k = 0; k < ANKET.secenek.length; k++) ctx.get("oy_" + k).visible(false);

    herkesiYenile(c);
}

// Anketi açık olan bütün oyuncuların ekranını günceller
function herkesiYenile(c)
{
    var liste = c.getServer().getAllPlayers(), sayilar = oylar(c);

    for (var i = 0; i < liste.size(); i++)
    {
        var o = liste.get(i), ctx = o.getUIContext();

        if (!ctx || ctx.isClosed() || !ctx.get("anket_sonuc")) continue;

        sonucCiz(ctx.get("anket_sonuc"), sayilar, oyu(o));
        ctx.sendToPlayer();                  // başka oyuncunun menüsü kendiliğinden gitmez
    }
}
