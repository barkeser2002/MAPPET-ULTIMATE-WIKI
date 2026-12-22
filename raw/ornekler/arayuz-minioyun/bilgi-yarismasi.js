// BİLGİ YARIŞMASI - Süreli, çoktan seçmeli sorular. Hızlı cevap daha çok puan getirir.
// Kurulum: main fonksiyonunu bir tuşa ya da NPC'ye bağla. Soruları SORU listesine yaz.

// İlk seçenek her zaman doğru cevaptır; ekranda karıştırılır.
var SORU = [
    ["Büyüsüz elmas kazma obsidyeni kaç saniyede kırar?", "Yaklaşık 9", "Yaklaşık 2", "Yaklaşık 30", "Kırılmaz"],
    ["Bir yığında en çok kaç ender incisi durur?", "16", "64", "1", "8"],
    ["Hangi yaratık kedilerden kaçar?", "Creeper", "Zombi", "Örümcek", "İskelet"],
    ["Nether portalı için en az kaç obsidyen gerekir?", "10", "14", "12", "8"],
    ["Hangi blok suyu çeker?", "Sünger", "Kum", "Kil", "Yün"],
    ["Işık seviyesi en fazla kaç olur?", "15", "16", "10", "20"],
    ["Tavuk hangi eşyayla ürer?", "Tohum", "Buğday", "Havuç", "Elma"]
];
var SORU_SAYISI = 5;
var SURE = 12;                               // saniye
var W = 300, H = 168;

function oku(ad)
{
    var ham = mappet.get("bilgi." + ad);

    return ham ? JSON.parse(String(ham)) : null;
}

function yaz(ad, s) { mappet.set("bilgi." + ad, JSON.stringify(s)); }

function yer(b, x, y, w, h) { return b.rx(0.5, x - W / 2).ry(0.5, y - H / 2).wh(w, h); }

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

function main(c)
{
    var p = c.getPlayer();                   // NPC'ye tıklanınca subject NPC'dir, bu yöntem oyuncuyu verir

    if (!p) return;

    var hepsi = [], i;

    for (i = 0; i < SORU.length; i++) hepsi.push(i);

    var s = { sorular: karistir(hepsi).slice(0, SORU_SAYISI), no: -1, puan: 0, dogru: 0, sira: [], bas: 0, bekle: true, jeton: "" };
    var ui = mappet.createUI(c, "handler").background().paused(false);      // tek oyunculuda sayaçlar durmasın

    ui.graphics().rxy(0.5, 0.5).wh(W, H).anchor(0.5).rect(0, 0, W, H, 0xf0171b24);
    yer(ui.label("").id("ust").color(0xaab2c4), 12, 10, W - 24, 12);
    yer(ui.graphics().id("sure"), 12, 24, W - 24, 4);
    yer(ui.text("").id("soru"), 12, 36, W - 24, 30);

    for (i = 0; i < 4; i++) yer(ui.button("").id("c_" + i), 12, 70 + i * 23, W - 24, 20);

    p.openUI(ui);
    sonraki(c, String(p.getName()), s);
}

function baglam(c, ad)
{
    var p = c.getServer().getPlayer(ad), ctx = p ? p.getUIContext() : null;

    return ctx && !ctx.isClosed() && ctx.get("soru") ? ctx : null;
}

function sonraki(c, ad, s)
{
    var ctx = baglam(c, ad);

    if (!ctx) return;

    s.no++;

    if (s.no >= s.sorular.length) { bitir(c, ad, ctx, s); return; }

    var q = SORU[s.sorular[s.no]];

    s.sira = karistir([1, 2, 3, 4]);
    s.bas = Date.now();
    s.bekle = false;
    s.jeton = String(Math.random());
    yaz(ad, s);
    ctx.get("soru").label("§l" + q[0]);

    for (var i = 0; i < 4; i++) ctx.get("c_" + i).label(q[s.sira[i]]).background(0x2b3344);

    sayac(c, ad, s.jeton);
}

function sayac(c, ad, jeton)
{
    var ctx = baglam(c, ad), s = oku(ad);

    if (!ctx || !s || s.jeton !== jeton || s.bekle) return;

    var kalan = Math.max(0, SURE - (Date.now() - s.bas) / 1000), g = ctx.get("sure");

    g.removeAll();
    g.rect(0, 0, W - 24, 4, 0xff20242d);
    g.rect(0, 0, Math.round((W - 24) * kalan / SURE), 4, kalan < 4 ? 0xffe5564f : 0xff4f8cff);
    ctx.get("ust").label("Soru " + (s.no + 1) + " / " + s.sorular.length + "   Puan: " + s.puan);
    ctx.sendToPlayer();

    if (kalan <= 0) { cevapla(c, ad, -1); return; }

    c.scheduleScript(5, function (x) { sayac(x, ad, jeton); });
}

// secim: 0-3 basılan düğme, -1 süre doldu
function cevapla(c, ad, secim)
{
    var ctx = baglam(c, ad), s = oku(ad);

    if (!ctx || !s || s.bekle) return;

    var dogruYer = s.sira.indexOf(1), dogru = secim === dogruYer;
    var kalan = Math.max(0, SURE - (Date.now() - s.bas) / 1000);

    if (dogru) { s.dogru++; s.puan += 50 + Math.round(50 * kalan / SURE); }

    s.bekle = true;                          // sonuç gösterilirken ikinci basış sayılmaz
    yaz(ad, s);
    ctx.get("c_" + dogruYer).background(0x2f8f5b);

    if (secim >= 0 && !dogru) ctx.get("c_" + secim).background(0xb3473f);

    ctx.sendToPlayer();
    c.getServer().getPlayer(ad).playStaticSound(dogru ? "minecraft:block.note.pling" : "minecraft:block.note.bass", 0.7, dogru ? 1.6 : 0.6);
    c.scheduleScript(30, function (x)
    {
        var y = oku(ad);

        if (y && y.jeton === s.jeton) sonraki(x, ad, y);     // bu arada yeni yarışma açıldıysa karışma
    });
}

function bitir(c, ad, ctx, s)
{
    var st = c.getServer().getPlayer(ad).getStates(), rekor = st.getNumber("bilgi_rekor");

    if (s.puan > rekor) st.setNumber("bilgi_rekor", s.puan);

    s.bekle = true;
    s.jeton = "";
    yaz(ad, s);
    ctx.get("ust").label("Yarışma bitti");
    ctx.get("soru").label("§l" + s.dogru + " doğru, " + s.puan + " puan" + (s.puan > rekor ? "  §eYeni rekor!" : "  §7Rekor: " + rekor));
    ctx.get("c_0").label("Tekrar oyna").background(0x2f6fde);

    for (var i = 1; i < 4; i++) ctx.get("c_" + i).visible(false);

    ctx.sendToPlayer();
}

function handler(c)
{
    var p = c.getSubject(), ctx = p.getUIContext(), ad = String(p.getName()), s = oku(ad);

    if (!ctx || ctx.isClosed() || !s) return;

    var son = String(ctx.getLast() || "");

    if (son.indexOf("c_") !== 0) return;

    if (s.jeton === "") { if (son === "c_0") main(c); return; }

    cevapla(c, ad, Number(son.substring(2)));
}
