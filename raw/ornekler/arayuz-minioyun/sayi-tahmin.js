// SAYI TAHMİN - Yazı kutusu, ipucu ve her tahminde daralan çubuk.
// Kurulum: main fonksiyonunu bir tuşa ya da NPC'ye bağla.

var UST = 100;                               // 1 ile UST arasında sayı tutulur
var HAK = 7;                                 // 100 için 7 hak, ortadan bölerek her zaman yeter
var W = 250;                                 // çubuğun genişliği

function oku(p) { return JSON.parse(String(mappet.get("sayi." + p.getName()))); }

function yaz(p, s) { mappet.set("sayi." + p.getName(), JSON.stringify(s)); }

function main(c)
{
    var p = c.getPlayer();                   // NPC'ye tıklanınca subject NPC'dir, bu yöntem oyuncuyu verir

    if (!p) return;

    yaz(p, { sayi: 1 + Math.floor(Math.random() * UST), alt: 1, ust: UST, hak: HAK, bitti: false });

    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.column(5, 10);

    kutu.getCurrent().rxy(0.5, 0.5).wh(W + 20, 122).anchor(0.5);
    kutu.label("§lSayı tahmin").h(14);
    kutu.label("1-" + UST + " arası bir sayı tuttum. " + HAK + " hakkın var.").id("ipucu").h(14);
    kutu.graphics().id("cubuk").h(14);

    var satir = kutu.row(5);

    satir.getCurrent().h(20);
    satir.textbox("", 5).id("tahmin").h(20);
    satir.button("Dene").id("dene").wh(70, 20).background(0x2f6fde);
    kutu.button("Yeni oyun").id("yeni").h(20).background(0x3a4252);

    p.openUI(ui);

    var ctx = p.getUIContext();

    cubukCiz(ctx.get("cubuk"), 1, UST);
    ctx.sendToPlayer();
}

// Sayının olabileceği aralığı yeşil gösterir
function cubukCiz(g, alt, ust)
{
    var x = Math.floor((alt - 1) * W / UST), son = Math.ceil(ust * W / UST);

    g.removeAll();
    g.rect(0, 0, W, 14, 0xff20242d);
    g.rect(x, 0, Math.max(2, son - x), 14, 0xff2f8f5b);
    g.text(alt + " - " + ust, 4, 3, 0xffffffff);
}

function handler(c)
{
    var p = c.getSubject(), ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var son = String(ctx.getLast() || "");

    if (son === "yeni") { main(c); return; }
    if (son !== "dene") return;

    var s = oku(p), n = Number(String(ctx.getData().getString("tahmin")).trim());

    if (s.bitti) return;
    if (!(n >= 1 && n <= UST && n % 1 === 0)) { ctx.get("ipucu").label("§e1 ile " + UST + " arasında tam sayı yaz."); return; }

    s.hak--;

    if (n < s.sayi) s.alt = Math.max(s.alt, n + 1);
    if (n > s.sayi) s.ust = Math.min(s.ust, n - 1);

    var yazi = n + (n < s.sayi ? " küçük, daha büyük söyle. " : " büyük, daha küçük söyle. ") + "Kalan hak: " + s.hak;

    if (n === s.sayi) { yazi = "§aBildin! " + (HAK - s.hak) + ". denemede buldun."; s.alt = s.ust = n; s.bitti = true; }
    else if (s.hak === 0) { yazi = "§cHakkın bitti. Sayı " + s.sayi + " idi."; s.bitti = true; }

    ctx.get("ipucu").label(yazi);
    ctx.get("tahmin").label("");
    ctx.getData().setString("tahmin", "");   // sunucudaki kopya da boşalsın
    cubukCiz(ctx.get("cubuk"), s.alt, s.ust);
    p.playStaticSound("minecraft:block.note.pling", 0.5, n === s.sayi ? 2 : 0.8);
    yaz(p, s);
}
