/*
 * gunluk-gorev-panosu.js
 * Her gün havuzdan üç görev seçen ilan panosu. Görevler herkes için aynıdır, sayaçlar kişiseldir.
 *
 * Bağlama (Genel tetikleyiciler):
 *   Blok: oyuncu etkileşime girdi -> fonksiyon "pano"
 *   Varlık: öldü                  -> fonksiyon "olum"
 *   Blok: oyuncu tarafından kırıldı -> fonksiyon "kir"
 */

var PANO = { x: 100, y: 65, z: 200 };                   // sağ tıklanan tabela ya da blok
var GUNLUK_ADET = 3;

var HAVUZ = [
    { tur: "olum", hedef: ["minecraft:zombie"],    adet: 15, yazi: "15 zombi temizle",       esya: "minecraft:emerald", odul: 3 },
    { tur: "olum", hedef: ["minecraft:skeleton"],  adet: 10, yazi: "10 iskelet avla",        esya: "minecraft:emerald", odul: 3 },
    { tur: "olum", hedef: ["minecraft:spider", "minecraft:cave_spider"], adet: 8, yazi: "8 örümcek ez", esya: "minecraft:emerald", odul: 2 },
    { tur: "olum", hedef: ["haydut"],              adet: 5,  yazi: "5 haydut yakala",        esya: "minecraft:emerald", odul: 5 },
    { tur: "kir",  hedef: ["minecraft:coal_ore"],  adet: 20, yazi: "20 kömür madeni kaz",    esya: "minecraft:iron_ingot", odul: 8 },
    { tur: "kir",  hedef: ["minecraft:log", "minecraft:log2"], adet: 32, yazi: "32 kütük kes", esya: "minecraft:bread", odul: 16 },
    { tur: "kir",  hedef: ["minecraft:wheat"],     adet: 40, yazi: "40 buğday biç",          esya: "minecraft:golden_carrot", odul: 6 }
];

function bugun()
{
    return Math.floor((Date.now() + 3 * 3600000) / 86400000);       // Türkiye saatiyle gün numarası
}

// Gün numarasından türetilen karıştırma: herkes aynı günde aynı görevleri görür
function bugunkuler()
{
    var tohum = bugun() * 7919 + 17;
    var kalan = HAVUZ.slice(0), sonuc = [];

    while (sonuc.length < GUNLUK_ADET && kalan.length > 0)
    {
        tohum = (tohum * 1103 + 12345) % 1000003;
        sonuc.push(kalan.splice(tohum % kalan.length, 1)[0]);
    }

    return sonuc;
}

// Gün değiştiyse oyuncunun sayaçlarını siler
function kayit(p)
{
    var st = p.getStates();

    if (st.getNumber("pano.gun") !== bugun())
    {
        st.resetMasked("pano.*");
        st.setNumber("pano.gun", bugun());
    }

    return st;
}

function olum(c)
{
    var olen = c.getSubject(), vuran = c.getObject();

    if (olen && vuran && vuran.isPlayer()) say(vuran, "olum", String(olen.isNPC() ? olen.getNpcId() : olen.getEntityId()));
}

function kir(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer() || p.getGameMode() === 1) return;               // yaratıcı modda sayma

    var blok = String(c.getValue("block"));

    if (blok === "minecraft:wheat" && c.getValue("meta") !== 7) return;     // yalnız olgun buğday

    say(p, "kir", blok);
}

function say(p, tur, kimlik)
{
    var liste = bugunkuler();

    for (var i = 0; i < liste.length; i++)
    {
        var g = liste[i];

        if (g.tur !== tur || g.hedef.indexOf(kimlik) < 0) continue;

        var st = kayit(p);

        if (st.getNumber("pano." + i + ".sayi") >= g.adet) continue;

        var n = st.add("pano." + i + ".sayi", 1);

        p.sendActionBar((n >= g.adet ? "§a✔ " : "§e") + g.yazi + " §7" + n + "/" + g.adet);

        if (n >= g.adet) p.playStaticSound("minecraft:entity.player.levelup", 0.7, 1.4);
    }
}

function pano(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;
    if (c.getValue("x") !== PANO.x || c.getValue("y") !== PANO.y || c.getValue("z") !== PANO.z) return;
    if (String(c.getValue("hand")) === "off") return;       // tıklama her el için bir kez gelir

    ac(c, p);
}

function ac(c, p)
{
    var st = kayit(p);
    var liste = bugunkuler();
    var ui = mappet.createUI(c, "handler").background();
    var yuk = 40 + liste.length * 40;
    var ust = -Math.floor(yuk / 2);
    var g = ui.graphics();

    g.rx(0.5, -130).ry(0.5, ust).wh(260, yuk);
    g.rect(0, 0, 260, yuk, 0xee3a2a1a);
    g.text("§6§lGÜNLÜK İLANLAR", 130, 12, 0xffffff, 0.5, 0.5);

    for (var i = 0; i < liste.length; i++)
    {
        var y = 28 + i * 40;
        var n = Math.min(liste[i].adet, st.getNumber("pano." + i + ".sayi"));
        var alindi = st.getNumber("pano." + i + ".alindi") === 1;

        g.rect(8, y, 244, 34, 0x55000000);
        g.text(liste[i].yazi, 14, y + 5, 0xffe8c8);
        g.rect(14, y + 20, 150, 6, 0xff1c140c);
        g.rect(14, y + 20, Math.floor(150 * n / liste[i].adet), 6, alindi ? 0xff777777 : 0xff66bb6a);
        g.text(n + "/" + liste[i].adet, 170, y + 19, 0xcccccc);

        ui.button(alindi ? "Alındı" : "Ödül").id("al_" + i)
            .rx(0.5, 72).ry(0.5, ust + y + 7).wh(44, 20).enabled(!alindi && n >= liste[i].adet);
    }

    p.openUI(ui, true);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var son = String(ctx.getLast() || "");

    if (son.indexOf("al_") !== 0) return;

    var i = parseInt(son.substring(3), 10);
    var g = bugunkuler()[i];
    var st = kayit(p);                                       // pencere gece yarısı açık kalmış olabilir

    if (!g || st.getNumber("pano." + i + ".alindi") === 1 || st.getNumber("pano." + i + ".sayi") < g.adet) return;

    st.setNumber("pano." + i + ".alindi", 1);
    p.giveItem(mappet.createItem(g.esya, g.odul), true, true);
    p.playStaticSound("minecraft:entity.experience_orb.pickup", 1, 1);
    ac(c, p);
}
