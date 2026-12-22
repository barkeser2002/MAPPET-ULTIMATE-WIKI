/*
 * dalga-savasi.js
 * Köyü dalga dalga gelen düşmanlardan koruma savaşı: dinlenme araları, son dalga ödülü, temizlik.
 *
 * Bağlama: Komutan NPC'sinin NPC etkileşim tetikleyicisi -> Script "dalga-savasi", fonksiyon "basla"
 * İsteğe bağlı: düşman NPC'lerin NPC tik tetikleyicisi -> fonksiyon "artik", Sıklık 100
 * Elle bitirmek için: /mp script exec @s dalga-savasi durdur
 */

var MERKEZ = { x: 0.5, y: 65, z: 0.5, r: 40 };          // savunulan alan
var DOGUSLAR = [{ x: 30, y: 65, z: 0 }, { x: -30, y: 65, z: 0 }, { x: 0, y: 65, z: 30 }];
var ARA_SN = 10;

// Her dalga: [NPC panel kimliği, adet] çiftleri
var DALGALAR = [
    { ad: "Öncüler",        dusman: [["haydut", 4]] },
    { ad: "Okçular geliyor", dusman: [["haydut", 4], ["haydut_okcu", 3]] },
    { ad: "Reis",           dusman: [["haydut", 6], ["haydut_reisi", 1]] }
];
var ODUL = { esya: "minecraft:diamond", adet: 5, xp: 200 };

function basla(c)
{
    var npc = c.getSubject(), p = c.getPlayer();

    if (!npc || !npc.isNPC() || !p) return;
    if (oku()) { p.send("§6[Komutan] §fSavaş sürüyor, yerini al!"); return; }

    yaz({ dalga: -1, bekle: ARA_SN, dusman: [], toplam: 0 });
    c.send("§c⚔ " + p.getName() + " savunma çanını çaldı! Köyü korumak isteyen meydana gelsin.");
    dongu(c);
}

// Saniyede bir çalışır; savaş bitince kendini yeniden planlamaz
function dongu(c)
{
    var s = oku();

    if (!s) return;

    var ekip = savunanlar(c);

    if (s.dalga >= 0 && ekip.length === 0) { bitir(c, s, false); return; }

    if (s.bekle > 0)
    {
        s.bekle--;
        herkese(ekip, "§eSıradaki dalga: §f" + s.bekle + " sn");

        if (s.bekle === 0) dalgaCikar(c, s, ekip);
    }
    else
    {
        s.dusman = yasayanlar(c, s.dusman);
        herkese(ekip, "§cDalga " + (s.dalga + 1) + "/" + DALGALAR.length + " §7| §fkalan düşman: " + s.dusman.length);

        if (s.dusman.length === 0)
        {
            if (s.dalga === DALGALAR.length - 1) { bitir(c, s, true); return; }

            s.bekle = ARA_SN;

            for (var i = 0; i < ekip.length; i++) ekip[i].send("§aDalga temizlendi! Yaralarınızı sarın.");
        }
    }

    yaz(s);
    c.scheduleScript("dongu", 20);
}

function dalgaCikar(c, s, ekip)
{
    s.dalga++;

    var d = DALGALAR[s.dalga], sayac = 0;
    var kat = 1 + Math.max(0, ekip.length - 1) * 0.25;      // her ek oyuncu için %25 fazla düşman

    for (var i = 0; i < d.dusman.length; i++)
    {
        var adet = d.dusman[i][1] === 1 ? 1 : Math.round(d.dusman[i][1] * kat);

        for (var j = 0; j < adet; j++)
        {
            var n = DOGUSLAR[sayac++ % DOGUSLAR.length];
            var npc = c.getWorld().spawnNpc(d.dusman[i][0], n.x + Math.random() * 4 - 2, n.y, n.z + Math.random() * 4 - 2);

            if (!npc) continue;

            s.dusman.push(String(npc.getUniqueId()));
            npc.getEntityData().setInt("dalga", 1);

            if (ekip.length > 0) npc.setTarget(ekip[sayac % ekip.length]);
        }
    }

    for (var k = 0; k < ekip.length; k++)
    {
        ekip[k].sendTitle("§c" + d.ad);
        ekip[k].sendSubtitle("§7Dalga " + (s.dalga + 1) + "/" + DALGALAR.length);
        ekip[k].playStaticSound("minecraft:entity.wither.spawn", 0.4, 1.4);
    }
}

function bitir(c, s, kazandi)
{
    var kalan = yasayanlar(c, s.dusman), ekip = savunanlar(c);

    for (var i = 0; i < kalan.length; i++) c.getServer().getEntity(kalan[i]).remove();

    yaz(null);

    if (!kazandi) { c.send("§4⚔ Savunma düştü, haydutlar köyü yağmaladı."); return; }

    c.send("§a⚔ Köy kurtuldu! Savunanlar: §f" + ekip.map(function (p) { return p.getName(); }).join(", "));

    for (var j = 0; j < ekip.length; j++)
    {
        ekip[j].giveItem(mappet.createItem(ODUL.esya, ODUL.adet), true, true);
        ekip[j].addXp(ODUL.xp);
        ekip[j].getStates().add("dalga_zaferi", 1);
        ekip[j].playStaticSound("minecraft:ui.toast.challenge_complete", 1, 1);
    }
}

function durdur(c)
{
    var s = oku();

    if (s) bitir(c, s, false);
}

// Savaşın ortasında sunucu kapanırsa kalan dalga düşmanları kendini siler
function artik(c)
{
    var npc = c.getSubject();

    if (npc.getEntityData().getInt("dalga") === 1 && !oku()) npc.remove();
}

function yasayanlar(c, liste)
{
    return liste.filter(function (id)
    {
        var v = c.getServer().getEntity(id);

        return v && v.getHp() > 0;
    });
}

function savunanlar(c)
{
    var hepsi = c.getServer().getAllPlayers(), sonuc = [];

    for (var i = 0; i < hepsi.size(); i++)
    {
        var p = hepsi.get(i), y = p.getPosition();
        var dx = y.x - MERKEZ.x, dz = y.z - MERKEZ.z;

        if (p.getHp() > 0 && p.getGameMode() !== 3 && p.getDimension() === 0 && dx * dx + dz * dz <= MERKEZ.r * MERKEZ.r) sonuc.push(p);
    }

    return sonuc;
}

function herkese(ekip, metin)
{
    for (var i = 0; i < ekip.length; i++) ekip[i].sendActionBar(metin);
}

function oku()
{
    var ham = mappet.get("dalga");

    return ham ? JSON.parse(String(ham)) : null;
}

function yaz(s)
{
    mappet.set("dalga", s ? JSON.stringify(s) : "");
}
