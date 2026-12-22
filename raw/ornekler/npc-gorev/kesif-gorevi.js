/*
 * kesif-gorevi.js
 * Haritadaki yerleri ilk kez bulan oyuncuya başlık, deneyim ve koleksiyon ödülü verir.
 *
 * Bağlama:
 *   Genel tetikleyiciler > Sunucu: tik                       -> fonksiyon "tik", Sıklık 20
 *   Haritacı NPC'nin NPC etkileşim tetikleyicisi (isteğe bağlı) -> fonksiyon "liste"
 */

var YERLER = [
    { id: "sis_vadisi",  ad: "Sis Vadisi",      not: "Gündüz bile güneş görmez",     x: 420,  y: 68, z: 150,  r: 25, xp: 20 },
    { id: "eski_deger",  ad: "Eski Değirmen",   not: "Çarkı yıllardır dönmüyor",     x: 80,   y: 66, z: -210, r: 15, xp: 15 },
    { id: "kayip_iskele", ad: "Kayıp İskele",   not: "Son gemi buradan kalktı",      x: -330, y: 63, z: 40,   r: 20, xp: 25 },
    { id: "ejder_agzi",  ad: "Ejder Ağzı",      not: "Mağaradan sıcak bir nefes geliyor", x: 15, y: 30, z: 600, r: 12, xp: 40 }
];
var HEPSI = { esya: "minecraft:elytra", adet: 1, yazi: "Haritadaki her yeri buldun!" };

function tik(c)
{
    var oyuncular = c.getServer().getAllPlayers();

    for (var i = 0; i < oyuncular.size(); i++)
    {
        var p = oyuncular.get(i);

        if (p.getDimension() !== 0 || p.getGameMode() === 3) continue;      // yalnız ana dünya, izleyici modu hariç

        var y = p.getPosition();

        for (var j = 0; j < YERLER.length; j++)
        {
            var n = YERLER[j], dx = y.x - n.x, dy = y.y - n.y, dz = y.z - n.z;

            if (dx * dx + dy * dy + dz * dz <= n.r * n.r && !p.getStates().has("kesif." + n.id)) bulundu(c, p, n);
        }
    }
}

function bulundu(c, p, n)
{
    p.getStates().setNumber("kesif." + n.id, 1);
    p.sendTitleDurations(10, 50, 20);
    p.sendSubtitle("§7" + n.not);
    p.sendTitle("§b" + n.ad);
    p.addXp(n.xp);
    p.playStaticSound("minecraft:ui.toast.in", 1, 0.8);

    var adet = bulunan(p);

    p.send("§b✦ §fYeni yer keşfedildi: §b" + n.ad + " §8(" + adet + "/" + YERLER.length + ")");

    if (adet < YERLER.length || p.getStates().getNumber("kesif_odul") === 1) return;

    p.getStates().setNumber("kesif_odul", 1);
    p.giveItem(mappet.createItem(HEPSI.esya, HEPSI.adet), true, true);
    p.playStaticSound("minecraft:ui.toast.challenge_complete", 1, 1);
    c.send("§b✦ §f" + p.getName() + " haritadaki bütün gizli yerleri buldu!");
    p.send("§a" + HEPSI.yazi);
}

function bulunan(p)
{
    var n = 0;

    for (var i = 0; i < YERLER.length; i++)
    {
        if (p.getStates().has("kesif." + YERLER[i].id)) n++;
    }

    return n;
}

function liste(c)
{
    var p = c.getPlayer();

    if (!p) return;

    p.send("§b§lKeşif defteri §r§7(" + bulunan(p) + "/" + YERLER.length + ")");

    for (var i = 0; i < YERLER.length; i++)
    {
        var n = YERLER[i];

        p.send(p.getStates().has("kesif." + n.id) ? "§a✔ §f" + n.ad + " §8" + n.not : "§8✘ ??? §7" + n.not);
    }
}
