// İKİ KİŞİLİK XOX - Çevrimiçi bir oyuncuyu davet et, aynı tahtada iki ekrandan oynayın.
// Kurulum: main fonksiyonunu bir tuşa bağla. İki oyunculu her menü için örnek iskelettir.

var CIZGI = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
var DAVET_SN = 30;

function odaOku(no)
{
    var ham = no ? mappet.get("xox2.oda." + no) : null;

    return ham ? JSON.parse(String(ham)) : null;
}

function odaYaz(o) { mappet.set("xox2.oda." + o.no, JSON.stringify(o)); }

/* ---- Rakip seçme ve davet ---- */

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var liste = c.getServer().getAllPlayers(), adlar = [];

    for (var i = 0; i < liste.size(); i++)
    {
        var ad = String(liste.get(i).getName());

        if (ad !== String(p.getName())) adlar.push(ad);
    }

    if (adlar.length === 0) { p.send("§eOynayacak başka oyuncu yok."); return; }

    var ui = mappet.createUI(c, "davetIsle").background();
    var kutu = ui.column(5, 10);

    kutu.getCurrent().rxy(0.5, 0.5).wh(180, 160).anchor(0.5);
    kutu.label("§lKiminle oynayacaksın?").h(14);
    kutu.stringList(adlar.sort()).id("oyuncu").h(94);
    kutu.button("Davet et").id("davet").h(20).background(0x2f6fde);
    p.openUI(ui);
}

function davetIsle(c)
{
    var p = c.getSubject(), ctx = p.getUIContext();

    if (!ctx || ctx.isClosed() || String(ctx.getLast()) !== "davet") return;

    var ad = String(ctx.getData().getString("oyuncu") || ""), hedef = ad === "" ? null : c.getServer().getPlayer(ad);

    p.closeUI();

    if (!hedef) return;

    var acik = hedef.getUIContext();

    if (acik && !acik.isClosed()) { p.send("§e" + ad + " şu an başka bir menüde, sonra dene."); return; }

    mappet.set("xox2.davet." + ad, JSON.stringify({ kimden: String(p.getName()), bitis: Date.now() + DAVET_SN * 1000 }));

    var ui = mappet.createUI(c, "cevapIsle").background();
    var kutu = ui.column(5, 10);

    kutu.getCurrent().rxy(0.5, 0.5).wh(220, 62).anchor(0.5);
    kutu.label("§e" + p.getName() + "§r seni XOX oynamaya çağırıyor").h(14).labelAnchor(0.5, 0.5);

    var satir = kutu.row(5);

    satir.getCurrent().h(20);
    satir.button("Oyna").id("kabul").h(20).background(0x2f8f5b);
    satir.button("Şimdi olmaz").id("ret").h(20).background(0x5a2b2b);
    hedef.openUI(ui);
    p.send("§7Davet gönderildi: §f" + ad);
}

function cevapIsle(c)
{
    var p = c.getSubject(), ctx = p.getUIContext(), ad = String(p.getName());
    var ham = mappet.get("xox2.davet." + ad);

    if (!ctx || !ham) return;

    var kabul = !ctx.isClosed() && String(ctx.getLast()) === "kabul", davet = JSON.parse(String(ham));
    var rakip = c.getServer().getPlayer(davet.kimden);

    mappet.set("xox2.davet." + ad, null);    // davet tek kullanımlık: kapanış olayı ikinci kez işlemez

    if (!ctx.isClosed()) p.closeUI();

    if (!kabul || !rakip || davet.bitis < Date.now())
    {
        if (rakip) rakip.send("§e" + ad + " daveti kabul etmedi.");
        else p.send("§eDavet eden oyuncu çıktı.");

        return;
    }

    var acik = rakip.getUIContext();

    // Davet eden bu arada başkasıyla oyuna başladıysa onun tahtasını kapatma
    if (acik && !acik.isClosed()) { p.send("§e" + davet.kimden + " şu an başka bir menüde."); return; }

    var o = { no: String(Date.now()) + Math.floor(Math.random() * 1000), ad: [davet.kimden, ad], t: [0, 0, 0, 0, 0, 0, 0, 0, 0], sira: 0, ilk: 0, skor: [0, 0], bitti: false };

    odaYaz(o);
    tahtaAc(c, rakip, o);
    tahtaAc(c, p, o);
    herkeseCiz(c, o);
}

/* ---- Ortak tahta ---- */

function tahtaAc(c, p, o)
{
    var ui = mappet.createUI(c, "tahtaIsle").background();

    ui.graphics().rxy(0.5, 0.5).wh(170, 214).anchor(0.5).rect(0, 0, 170, 214, 0xf0171b24);
    ui.label("").id("skor").rx(0.5, -80).ry(0.5, -100).wh(160, 12).labelAnchor(0.5, 0.5).color(0xaab2c4);
    ui.label("").id("bilgi").rx(0.5, -80).ry(0.5, -86).wh(160, 14).labelAnchor(0.5, 0.5);

    for (var i = 0; i < 9; i++) ui.button("").id("k_" + i).rx(0.5, -75 + (i % 3) * 51).ry(0.5, -66 + Math.floor(i / 3) * 49).wh(48, 46);

    ui.button("Bir el daha").id("yeni").rx(0.5, -75).ry(0.5, 84).wh(150, 16).background(0x2f6fde).visible(false);
    mappet.set("xox2.oyuncu." + p.getName(), o.no);
    p.openUI(ui);
}

// İki oyuncunun da ekranını günceller. Hamleyi yapan da buradan çizilir.
function herkeseCiz(c, o)
{
    for (var k = 0; k < 2; k++)
    {
        var p = c.getServer().getPlayer(o.ad[k]), ctx = p ? p.getUIContext() : null;

        if (!ctx || ctx.isClosed() || !ctx.get("k_0")) continue;

        for (var i = 0; i < 9; i++)
        {
            ctx.get("k_" + i).label(["", "§b§lX", "§6§lO"][o.t[i]]).background(o.cizgi && o.cizgi.indexOf(i) >= 0 ? 0x2f8f5b : 0x2b3344);
        }

        ctx.get("skor").label(o.ad[0].substring(0, 10) + " " + o.skor[0] + " - " + o.skor[1] + " " + o.ad[1].substring(0, 10));
        ctx.get("bilgi").label(durumYazisi(o, k));
        ctx.get("yeni").visible(o.bitti);
        ctx.sendToPlayer();                  // öteki oyuncunun ekranı kendiliğinden gitmez
    }
}

function durumYazisi(o, k)
{
    if (!o.bitti) return o.sira === k ? "§aSıra sende (" + ["X", "O"][k] + ")" : "§7Rakibin düşünüyor";
    if (!o.cizgi) return "§eBerabere";

    return o.t[o.cizgi[0]] === k + 1 ? "§aKazandın!" : "§cKaybettin";
}

function tahtaIsle(c)
{
    var p = c.getSubject(), ctx = p.getUIContext(), ad = String(p.getName());
    var o = odaOku(mappet.get("xox2.oyuncu." + ad));

    if (!ctx || !o) return;

    var ben = o.ad.indexOf(ad), son = String(ctx.getLast() || "");

    if (ctx.isClosed()) { ayril(c, ad, o, ben); return; }

    if (son === "yeni" && o.bitti)
    {
        o.t = [0, 0, 0, 0, 0, 0, 0, 0, 0];
        o.cizgi = null;
        o.bitti = false;
        o.ilk = 1 - o.ilk;                   // her elde öteki başlar
        o.sira = o.ilk;
    }
    else if (son.indexOf("k_") === 0 && !o.bitti && o.sira === ben)
    {
        var i = Number(son.substring(2));

        if (o.t[i] !== 0) return;

        o.t[i] = ben + 1;
        o.cizgi = cizgiBul(o.t);
        o.bitti = o.cizgi !== null || o.t.indexOf(0) < 0;
        o.sira = 1 - ben;

        if (o.cizgi) o.skor[ben]++;
    }
    else return;

    odaYaz(o);
    herkeseCiz(c, o);
}

function cizgiBul(t)
{
    for (var i = 0; i < CIZGI.length; i++)
    {
        var d = CIZGI[i];

        if (t[d[0]] !== 0 && t[d[0]] === t[d[1]] && t[d[1]] === t[d[2]]) return d;
    }

    return null;
}

function ayril(c, ad, o, ben)
{
    var rakip = o.ad[1 - ben], p = c.getServer().getPlayer(rakip);

    // Önce kayıtları sil: rakibin ekranı kapanınca bu fonksiyon yeniden çalışmasın
    mappet.set("xox2.oyuncu." + ad, null);
    mappet.set("xox2.oyuncu." + rakip, null);
    mappet.set("xox2.oda." + o.no, null);

    if (!p) return;

    p.closeUI();
    p.send("§e" + ad + " oyundan ayrıldı. Skor: " + o.skor[1 - ben] + " - " + o.skor[ben]);
}
