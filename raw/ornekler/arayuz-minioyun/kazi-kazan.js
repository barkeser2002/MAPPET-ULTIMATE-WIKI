// KAZI KAZAN - Dokuz kutuyu kazı; üç aynı işaret çıkarsa ödül verilir. Her kart bir eşya tüketir.
// Kurulum: main fonksiyonunu bilet eşyasına ya da NPC'ye bağla.

var BILET = "minecraft:paper";               // bir kart için harcanan eşya, "" ise ücretsiz

// sans: 100 kartta ortalama kaç kez çıkar. Toplam 100'den azsa kalanı boş karttır.
var ODUL = [
    { ad: "Elmas",  renk: "§b", isaret: "◆", esya: "minecraft:diamond",      adet: 2, sans: 3 },
    { ad: "Altın",  renk: "§e", isaret: "●", esya: "minecraft:gold_ingot",   adet: 4, sans: 10 },
    { ad: "Demir",  renk: "§f", isaret: "■", esya: "minecraft:iron_ingot",   adet: 6, sans: 17 },
    { ad: "Ekmek",  renk: "§6", isaret: "▲", esya: "minecraft:bread",        adet: 8, sans: 25 }
];
var KARE = 40;

// Oyuncu durumunda saklanır: ödenmiş kart sunucu yeniden başlasa da kaybolmaz
function oku(p)
{
    var ham = String(p.getStates().getString("kazi_kart") || "");

    return ham === "" ? null : JSON.parse(ham);
}

function yaz(p, s) { p.getStates().setString("kazi_kart", JSON.stringify(s)); }

// Envanterden bir bilet eksiltir, yoksa false döner
function biletAl(p)
{
    if (BILET === "") return true;

    var env = p.getInventory();

    for (var i = 0; i < env.size(); i++)
    {
        var e = env.getStack(i);

        if (e.isEmpty() || String(e.getItem().getId()) !== BILET) continue;

        e.setCount(e.getCount() - 1);
        env.setStack(i, e);
        return true;
    }

    return false;
}

function main(c)
{
    var p = c.getPlayer();                   // NPC'ye tıklanınca subject NPC'dir, bu yöntem oyuncuyu verir

    if (!p) return;

    var s = oku(p);

    if (!s || s.bitti)                       // yarım kalan kart bedelsiz sürer
    {
        if (!biletAl(p)) { p.sendActionBar("§cKazı kazan bileti gerekir"); return; }

        s = yeniKart();
        yaz(p, s);
    }

    var ui = mappet.createUI(c, "handler").background(), boy = KARE * 3 + 20;

    ui.graphics().rxy(0.5, 0.5).wh(boy, boy + 40).anchor(0.5).rect(0, 0, boy, boy + 40, 0xf0171b24);
    ui.label("§lKAZI KAZAN").rx(0.5, -boy / 2).ry(0.5, -boy / 2 - 12).wh(boy, 12).labelAnchor(0.5, 0.5);

    for (var i = 0; i < 9; i++)
    {
        var b = ui.button("").id("k_" + i).wh(KARE - 2, KARE - 2);

        b.rx(0.5, -boy / 2 + 11 + (i % 3) * KARE).ry(0.5, -boy / 2 + 8 + Math.floor(i / 3) * KARE);
        kutu(b, s, i);
    }

    ui.label("Kutulara tıkla").id("durum").rx(0.5, -boy / 2).ry(0.5, boy / 2 - 6).wh(boy, 16).labelAnchor(0.5, 0.5);
    p.openUI(ui);
}

// Sonuç kart alınırken bellidir; kazımak yalnızca gösterir
function yeniKart()
{
    var zar = Math.random() * 100, toplam = 0, odul = -1, i;

    for (i = 0; i < ODUL.length && odul < 0; i++)
    {
        toplam += ODUL[i].sans;

        if (zar < toplam) odul = i;
    }

    // Kazanan işaretten üç, ötekilerden en çok ikişer tane: yanlışlıkla ikinci üçlü çıkmaz
    var kalan = [], kart = odul >= 0 ? [odul, odul, odul] : [];

    for (i = 0; i < ODUL.length; i++) if (i !== odul) kalan.push(i, i);

    kalan.push(-1, -1, -1, -1);              // boş kutular
    karistir(kalan);
    kart = karistir(kart.concat(kalan.slice(0, 9 - kart.length)));

    return { kart: kart, acik: 0, odul: odul, bitti: false, gorunen: [0, 0, 0, 0, 0, 0, 0, 0, 0] };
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

function kutu(b, s, i)
{
    var o = ODUL[s.kart[i]];

    if (!s.gorunen[i]) b.label("§7?").background(0x6b7280);
    else b.label(o ? o.renk + o.isaret : "").background(0x20242d);
}

function handler(c)
{
    var p = c.getSubject(), ctx = p.getUIContext(), s = oku(p);

    if (!ctx || ctx.isClosed() || !s || s.bitti) return;

    var son = String(ctx.getLast() || ""), i = Number(son.substring(2));

    if (son.indexOf("k_") !== 0 || s.gorunen[i]) return;

    s.gorunen[i] = 1;
    s.acik++;
    kutu(ctx.get(son), s, i);
    p.playStaticSound("minecraft:block.sand.break", 0.6, 1.5);

    if (s.acik === 9)
    {
        var o = ODUL[s.odul];

        s.bitti = true;                      // önce kaydet, sonra ver: iki kez ödül çıkmaz
        ctx.get("durum").label(o ? "§a" + o.adet + " " + o.ad + " kazandın!" : "§7Bu kart boş");

        if (o)
        {
            yaz(p, s);
            p.giveItem(mappet.createItem(o.esya, o.adet));
            p.playStaticSound("minecraft:entity.player.levelup", 0.8, 1.2);
        }
    }

    yaz(p, s);
}
