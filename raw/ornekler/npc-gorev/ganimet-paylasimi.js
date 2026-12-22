/*
 * ganimet-paylasimi.js
 * Boss'a verilen hasarı oyuncu oyuncu sayar, ölünce ganimeti katkıya göre dağıtır.
 *
 * Bağlama:
 *   Genel tetikleyiciler > Varlık: hasar aldı -> fonksiyon "hasar"
 *   Boss NPC'sinin NPC ölüm tetikleyicisi     -> fonksiyon "oldu"
 */

var BOSSLAR = {
    kul_lordu:    { ad: "Kül Lordu", xp: 400 },
    bataklik_devi: { ad: "Bataklık Devi", xp: 200 }
};

var EN_AZ_ORAN = 0.05;                  // toplam hasarın en az %5'ini veren pay alır

// sans: 0-1. katki: true ise şans, oyuncunun hasar payı kadar artar
var GANIMET = [
    { esya: "minecraft:diamond",      az: 2, cok: 4, sans: 1 },
    { esya: "minecraft:golden_apple", az: 1, cok: 2, sans: 0.6 },
    { esya: "minecraft:nether_star",  az: 1, cok: 1, sans: 0.1, katki: true, nadir: true }
];
var BIRINCIYE = { esya: "minecraft:totem_of_undying", adet: 1 };

function hasar(c)
{
    var npc = c.getSubject(), vuran = c.getObject();

    if (!npc || !npc.isNPC() || !vuran || !vuran.isPlayer()) return;
    if (!BOSSLAR.hasOwnProperty(String(npc.getNpcId()))) return;

    // Bu tetikleyici can düşmeden önce çalışır: kalan candan fazlası sayılmaz
    var miktar = Math.min(Number(c.getValue("damage")), npc.getHp());
    var veri = npc.getEntityData();

    if (npc.getHp() >= npc.getMaxHp()) veri.remove("katki");        // canı dolu: yeni savaş, eski hasarlar silinir

    var katki = veri.getCompound("katki");
    var ad = String(vuran.getName());

    katki.setDouble(ad, katki.getDouble(ad) + miktar);
    veri.setCompound("katki", katki);
}

function oldu(c)
{
    var npc = c.getSubject();
    var boss = npc && npc.isNPC() ? BOSSLAR[String(npc.getNpcId())] : null;

    if (!boss) return;

    var sira = siralama(npc.getEntityData().getCompound("katki"));
    var sunucu = c.getServer();

    if (sira.length === 0) return;

    c.send("§6§l" + boss.ad + " yenildi! §r§7En çok hasar verenler:");

    for (var i = 0; i < sira.length; i++)
    {
        var k = sira[i];

        if (i < 3) c.send(["§e1. ", "§72. ", "§63. "][i] + "§f" + k.ad + " §7" + Math.round(k.hasar) + " (%" + Math.round(k.pay * 100) + ")");
        if (k.pay < EN_AZ_ORAN || !sunucu.isOnline(k.ad)) continue;

        dagit(c, sunucu.getPlayer(k.ad), k.pay, i === 0, boss, npc.getPosition());
    }
}

function dagit(c, p, pay, birinci, boss, yer)
{
    p.addXp(Math.round(boss.xp * (0.5 + pay / 2)));

    for (var i = 0; i < GANIMET.length; i++)
    {
        var g = GANIMET[i];

        if (Math.random() >= g.sans + (g.katki ? pay * g.sans : 0)) continue;

        var adet = g.az + Math.floor(Math.random() * (g.cok - g.az + 1));
        var yigin = mappet.createItem(g.esya, adet);

        if (g.nadir) c.send("§d✦ " + p.getName() + " nadir bir şey buldu: §f" + yigin.getDisplayName());

        ver(c, p, yigin, yer);
    }

    if (birinci)
    {
        ver(c, p, mappet.createItem(BIRINCIYE.esya, BIRINCIYE.adet), yer);
        p.send("§eEn çok hasarı sen verdin, fazladan ganimet senin!");
    }
}

// Ölüm ekranındaki oyuncunun envanteri doğunca silinir: onun payı boss'un öldüğü yere düşer
function ver(c, p, yigin, yer)
{
    if (p.getHp() > 0) p.giveItem(yigin, true, true);
    else c.getWorld().dropItemStack(yigin, yer.x, yer.y + 0.5, yer.z);
}

function siralama(katki)
{
    var it = katki.keys().iterator(), liste = [], toplam = 0;

    while (it.hasNext())
    {
        var ad = String(it.next());

        liste.push({ ad: ad, hasar: katki.getDouble(ad), pay: 0 });
        toplam += katki.getDouble(ad);
    }

    for (var i = 0; i < liste.length; i++) liste[i].pay = liste[i].hasar / toplam;

    liste.sort(function (a, b) { return b.hasar - a.hasar; });

    return liste;
}
