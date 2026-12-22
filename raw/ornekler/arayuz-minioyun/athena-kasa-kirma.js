// ATHENA KASA KIRMA - Dört haneli şifreyi ipuçlarıyla bul (Mastermind). Kapı ya da kasa açar.
// Gerekir: Mappet 1.3.18+ ve oyuncuda athena-ui 1.6.0+.
// Kurulum: main fonksiyonunu kasa bloğunun tıklama tetikleyicisine bağla.

var HANE = 4;                                // şifredeki rakam sayısı
var RAKAM = 6;                               // 1'den kaça kadar
var HAK = 7;                                 // deneme sayısı
var CEZA_SN = 30;                            // son denemeden sonra yeniden açmak için bekleme
var TEK_SEFER = true;                        // true: her oyuncu kasayı bir kez açabilir

function basarili(c, p)                      // şifre bulununca ne olsun
{
    p.send("§aKasa açıldı!");
    p.giveItem(mappet.createItem("minecraft:gold_ingot", 3));
}

function basarisiz(c, p)                     // hak bitince ne olsun
{
    p.send("§cAlarm çaldı!");
    p.getWorld().playSound("minecraft:block.note.bell", p.getPosition().x, p.getPosition().y, p.getPosition().z, 2, 0.6);
}

function oku(ad)
{
    var ham = mappet.get("kasa." + ad);

    return ham ? JSON.parse(String(ham)) : null;
}

function yaz(ad, s) { mappet.set("kasa." + ad, JSON.stringify(s)); }

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;
    if (!p.hasAthenaUI()) { p.send("§cKasa arayüzü Athena UI 1.6.0 ister."); return; }

    if (TEK_SEFER && p.getStates().getNumber("kasa_acildi") === 1) { p.sendActionBar("§7Bu kasa boş"); return; }

    var ad = String(p.getName()), eski = oku(ad);

    if (eski && eski.ceza > Date.now())
    {
        p.sendActionBar("§cKasa kilitli: " + Math.ceil((eski.ceza - Date.now()) / 1000) + " sn");
        return;
    }

    var s = { sifre: [], secim: [], deneme: 0, bitti: false, ceza: 0 }, i;
    var ui = mappet.createAthenaUI(c, "handler").id("kasa").title("Kasa").size(300, 160);

    for (i = 0; i < HANE; i++)
    {
        s.sifre.push(1 + Math.floor(Math.random() * RAKAM));
        s.secim.push(1);
        ui.button("arti_" + i, "+", 12 + i * 32, 12, 26, 16);
        ui.rect(12 + i * 32, 32, 26, 30);
        ui.label("r_" + i, "1", 25 + i * 32, 38).align("center").scale(2);
        ui.button("eksi_" + i, "-", 12 + i * 32, 66, 26, 16);
    }

    ui.button("dene", "Dene", 12, 92, 122, 20).primary();
    ui.label("hak", "Kalan hak: " + HAK, 12, 122);
    ui.text("+ doğru yerde   o yanlış yerde", 12, 140).color("dim").scale(0.75);

    for (i = 0; i < HAK; i++) ui.label("g_" + i, "", 156, 14 + i * 18).color("dim");

    if (p.openAthenaUI(ui)) yaz(ad, s);
}

// Doğru yerdeki ve yanlış yerdeki rakamları sayar. Her rakam bir kez eşleşir.
function karsilastir(sifre, tahmin)
{
    var yerinde = 0, baska = 0, kalanS = [], kalanT = [], i;

    for (i = 0; i < sifre.length; i++)
    {
        if (sifre[i] === tahmin[i]) yerinde++;
        else { kalanS.push(sifre[i]); kalanT.push(tahmin[i]); }
    }

    for (i = 0; i < kalanT.length; i++)
    {
        var k = kalanS.indexOf(kalanT[i]);

        if (k >= 0) { baska++; kalanS.splice(k, 1); }
    }

    return { yerinde: yerinde, baska: baska };
}

function handler(c)
{
    if (String(c.getValue("kind")) !== "button") return;

    var p = c.getSubject(), ad = String(p.getName()), s = oku(ad), ui = p.getAthenaUI();
    var id = String(c.getValue("id"));

    if (!s || s.bitti) return;

    if (id === "dene") dene(c, p, ui, s);
    else
    {
        var i = Number(id.substring(5)), yon = id.indexOf("arti") === 0 ? 1 : -1;

        s.secim[i] = (s.secim[i] - 1 + yon + RAKAM) % RAKAM + 1;     // 6'dan sonra 1, 1'den önce 6
        ui.text("r_" + i, String(s.secim[i]));
        p.playStaticSound("minecraft:block.note.hat", 0.4, 1 + s.secim[i] * 0.1);
    }

    yaz(ad, s);
}

function dene(c, p, ui, s)
{
    var sonuc = karsilastir(s.sifre, s.secim);
    var isaret = new Array(sonuc.yerinde + 1).join("+") + new Array(sonuc.baska + 1).join("o");

    ui.text("g_" + s.deneme, s.secim.join(" ") + "    " + (isaret === "" ? "yok" : isaret));
    ui.color("g_" + s.deneme, sonuc.yerinde === HANE ? "green" : "text");
    s.deneme++;
    s.ceza = Date.now() + CEZA_SN * 1000;    // ekranı kapatıp açarak yeni hak alınamaz
    ui.text("hak", "Kalan hak: " + (HAK - s.deneme));

    if (sonuc.yerinde === HANE)
    {
        s.bitti = true;
        p.getStates().setNumber("kasa_acildi", 1);
        ui.close();
        p.playStaticSound("minecraft:block.iron_door.open", 1, 1);
        basarili(c, p);
    }
    else if (s.deneme >= HAK)
    {
        s.bitti = true;
        ui.close();
        basarisiz(c, p);
    }
    else p.playStaticSound("minecraft:block.note.bass", 0.6, 0.8);
}
