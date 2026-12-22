/*
 * gunluk-program.js
 * Oyun saatine göre evi, işi ve hanı arasında yürüyen NPC.
 *
 * Bağlama (NPC'nin tetikleyicileri):
 *   NPC tik tetikleyicisi       -> fonksiyon "tik", Sıklık 20
 *   NPC etkileşim tetikleyicisi -> fonksiyon "tikla"
 */

var AD = "Demirci Osman";
var HIZ = 1.0;
var GEC_KALMA_SN = 40;         // bu sürede varamazsa hedefe ışınlanır (bir oyun saati 50 saniyedir)

// saat: oyun saati (6 = gün doğumu, 18 = gün batımı). Küçükten büyüğe sırala.
var PROGRAM = [
    { saat: 6,  is: "dükkâna gidiyor", x: 120, y: 64, z: 80,  soz: "Ateşi yakmam lazım, sonra konuşuruz." },
    { saat: 12, is: "yemekte",         x: 128, y: 64, z: 95,  soz: "İki lokma yiyeyim de kolum kalksın." },
    { saat: 14, is: "çalışıyor",       x: 120, y: 64, z: 80,  soz: "Buyur, kılıç mı zırh mı?" },
    { saat: 19, is: "handa",           x: 140, y: 64, z: 60,  soz: "Bir şerbet ısmarla da anlatayım." },
    { saat: 22, is: "evde uyuyor",     x: 105, y: 65, z: 110, soz: "Hırrr... Yarın gel..." }
];

function simdikiIs(dunya)
{
    var saat = (dunya.getTime() / 1000 + 6) % 24;
    var sonuc = PROGRAM[PROGRAM.length - 1];        // ilk satırdan önceki saatler dünün son işidir

    for (var i = 0; i < PROGRAM.length; i++)
    {
        if (saat >= PROGRAM[i].saat) sonuc = PROGRAM[i];
    }

    return sonuc;
}

function tik(c)
{
    var npc = c.getSubject();

    if (!npc || !npc.isNPC()) return;

    var is = simdikiIs(c.getWorld());
    var on = "program." + npc.getUniqueId();
    var yas = npc.getTicks();
    var yenidenYuklendi = yas < Number(mappet.get(on + ".yas") || 0);     // yürüyüş görevi bölgeyle birlikte silinir

    mappet.set(on + ".yas", yas);

    if (yenidenYuklendi || String(mappet.get(on) || "") !== is.is)
    {
        mappet.set(on, is.is);
        mappet.set(on + ".basla", Date.now());
        mappet.set(on + ".vardi", false);

        npc.clearEntityPatrols();
        npc.addEntityPatrol(is.x, is.y, is.z, HIZ, true, null);
        return;
    }

    if (mappet.get(on + ".vardi") === true) return;

    var y = npc.getPosition();
    var dx = y.x - (is.x + 0.5), dz = y.z - (is.z + 0.5);

    if (dx * dx + dz * dz < 6.25 && Math.abs(y.y - is.y) < 3)
    {
        mappet.set(on + ".vardi", true);
    }
    else if (Date.now() - Number(mappet.get(on + ".basla")) > GEC_KALMA_SN * 1000)
    {
        npc.setPosition(is.x + 0.5, is.y, is.z + 0.5);
        mappet.set(on + ".vardi", true);
    }
}

function tikla(c)
{
    var npc = c.getSubject();
    var p = c.getPlayer();

    if (!npc || !npc.isNPC() || !p) return;

    var is = simdikiIs(c.getWorld());

    p.send("§6[" + AD + "] §f" + is.soz + " §8(şu an " + is.is + ")");
}
