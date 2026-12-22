/*
 * ani-sahnesi.js
 * Eski bir eşyaya dokununca geçmişten kısa bir anı canlanır: iki hayalet konuşur ve kaybolur.
 *
 * Bağlama:
 *   Genel tetikleyiciler > Blok: oyuncu etkileşime girdi -> fonksiyon "dokun"
 *   Hayalet NPC'lerin NPC tik tetikleyicisi              -> fonksiyon "omur", Sıklık 20
 */

var BLOK = { x: 82, y: 66, z: -214 };                   // dokunulan blok
var DUYMA = 20;                                         // anıyı görenlerin uzaklığı

var HAYALETLER = [
    { npc: "hayalet_kiz",  x: 84.5, y: 66, z: -211.5, yaw: 90 },
    { npc: "hayalet_baba", x: 81.5, y: 66, z: -211.5, yaw: -90 }
];

// [bekleme tiki, konuşan, söz]
var SOZLER = [
    [30, "Kız",  "Baba, değirmen neden dönmüyor?"],
    [60, "Baba", "Dere kurudu kızım. Ama merak etme, bahara döner."],
    [70, "Kız",  "Söz mü?"],
    [50, "Baba", "...Söz."]
];

function dokun(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer() || String(c.getValue("hand")) === "off") return;
    if (c.getValue("x") !== BLOK.x || c.getValue("y") !== BLOK.y || c.getValue("z") !== BLOK.z) return;
    if (Date.now() < Number(mappet.get("ani.bitis") || 0)) return;               // anı zaten sürüyor

    var dunya = c.getWorld(), hayalet = [], sure = 40;

    for (var k = 0; k < SOZLER.length; k++) sure += SOZLER[k][0];

    mappet.set("ani.bitis", Date.now() + sure * 50 + 1000);

    for (var i = 0; i < HAYALETLER.length; i++)
    {
        var h = HAYALETLER[i];
        var npc = dunya.spawnNpc(h.npc, "default", h.x, h.y, h.z, h.yaw, 0, h.yaw);

        if (!npc) continue;

        npc.setInvincible(true);
        hayalet.push(String(npc.getUniqueId()));
        duman(dunya, h);
    }

    dunya.playSound("minecraft:block.portal.trigger", BLOK.x, BLOK.y, BLOK.z, 0.4, 1.6);

    var bekle = 0;

    for (var j = 0; j < SOZLER.length; j++)
    {
        bekle += SOZLER[j][0];
        planla(c, bekle, SOZLER[j]);
    }

    c.scheduleScript(bekle + 40, function (c)
    {
        for (var i = 0; i < hayalet.length; i++)
        {
            var npc = c.getServer().getEntity(hayalet[i]);

            if (!npc) continue;

            duman(c.getWorld(), npc.getPosition());
            npc.remove();
        }
    });

    p.getStates().setNumber("ani.degirmen", 1);
}

// Güvenlik: sahne sürerken sunucu kapanır ya da bölge boşalırsa hayaletler haritada kalmasın
function omur(c)
{
    if (c.getSubject().getTicks() > 400) c.getSubject().remove();
}

// Ayrı fonksiyon şart: döngü içindeki function bütün satırlarda son sözü gösterirdi
function planla(c, tik, soz)
{
    c.scheduleScript(tik, function (c)
    {
        var yakin = c.getWorld().getEntities(BLOK.x, BLOK.y, BLOK.z, DUYMA);

        for (var i = 0; i < yakin.size(); i++)
        {
            if (yakin.get(i).isPlayer()) yakin.get(i).send("§b§o" + soz[1] + ": §7§o" + soz[2]);
        }
    });
}

function duman(dunya, n)
{
    dunya.spawnParticles(mappet.getParticleType("endRod"), true, n.x, n.y + 1, n.z, 25, 0.3, 0.8, 0.3, 0.02);
}
