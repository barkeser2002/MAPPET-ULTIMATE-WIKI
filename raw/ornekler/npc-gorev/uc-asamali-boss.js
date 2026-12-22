/*
 * uc-asamali-boss.js
 * Canı azaldıkça panelde hazırlanan başka durumlara geçen boss.
 *
 * Bağlama (boss NPC'sinin tetikleyicileri):
 *   NPC hasar alma tetikleyicisi     -> fonksiyon "hasar"
 *   NPC ölüm tetikleyicisi           -> fonksiyon "oldu"
 *   NPC yeniden doğma tetikleyicisi  -> fonksiyon "dogdu" (yeniden doğma açıksa)
 * NPC'nin durumları: "default", "ofkeli" (daha hızlı), "cilgin" (daha hızlı ve güçlü).
 * Tetikleyiciler durumun içinde saklanır: önce "default" durumunu tamamla, ötekileri onun kopyasından yap.
 */

var AD = "Bataklık Devi";
var KORUMA_TIK = 40;                    // aşama değişirken hasar almadığı süre

// oran: can bu orana inince o aşamaya geçilir. Büyükten küçüğe sırala.
var ASAMALAR = [
    { oran: 0.66, durum: "ofkeli", soz: "Canımı yaktın küçük böcek!", yandas: 0, itme: 1.2 },
    { oran: 0.33, durum: "cilgin", soz: "HEPİNİZİ GÖMECEĞİM!",        yandas: 3, itme: 1.8 }
];
var YANDAS = "bataklik_yaratigi";       // çağrılan NPC'nin panel kimliği

function hasar(c)
{
    var npc = c.getSubject();

    if (!npc || !npc.isNPC() || npc.getHp() <= 0) return;

    var veri = npc.getEntityData();                     // durum değişince silinmez, sunucu kapansa da kalır
    var faz = veri.getInt("faz");

    if (faz >= ASAMALAR.length || npc.getHp() / npc.getMaxHp() > ASAMALAR[faz].oran) return;

    veri.setInt("faz", faz + 1);
    gec(c, npc, ASAMALAR[faz]);
}

function gec(c, npc, a)
{
    var y = npc.getPosition();
    var dunya = c.getWorld();

    npc.setNpcState(a.durum);                           // can oranı korunur
    npc.setInvincible(true);                            // durum değişiminden SONRA: yoksa şablondaki değer ezer
    c.scheduleScript("korumayiKaldir", KORUMA_TIK);

    dunya.spawnParticles(mappet.getParticleType("largeexplode"), true, y.x, y.y + 1, y.z, 12, 2, 1, 2, 0);
    dunya.playSound("minecraft:entity.enderdragon.growl", y.x, y.y, y.z, 2, 0.7);

    var ekip = yakindakiler(c, npc, 24);

    for (var i = 0; i < ekip.length; i++)
    {
        var p = ekip[i], n = p.getPosition();
        var dx = n.x - y.x, dz = n.z - y.z;
        var uzak = Math.max(1, Math.sqrt(dx * dx + dz * dz));

        p.send("§4§l" + AD + ": §r§c" + a.soz);

        if (uzak < 8) p.setMotion(dx / uzak * a.itme, 0.5, dz / uzak * a.itme);
    }

    for (var j = 0; j < a.yandas; j++)
    {
        var aci = Math.PI * 2 * j / a.yandas;
        var yandas = dunya.spawnNpc(YANDAS, y.x + Math.cos(aci) * 4, y.y + 0.5, y.z + Math.sin(aci) * 4);

        if (yandas && ekip.length > 0) yandas.setTarget(ekip[j % ekip.length]);
    }
}

function korumayiKaldir(c)
{
    var npc = c.getSubject();

    if (npc && npc.isNPC() && npc.getHp() > 0) npc.setInvincible(false);
}

function oldu(c)
{
    var npc = c.getSubject();
    var ekip = yakindakiler(c, npc, 40);

    for (var i = 0; i < ekip.length; i++)
    {
        ekip[i].sendTitle("§a" + AD + " yenildi");
        ekip[i].getStates().add("boss.bataklik_devi", 1);
        ekip[i].playStaticSound("minecraft:ui.toast.challenge_complete", 1, 1);
    }
}

// Yeniden doğan boss öldüğü durumda gelir, ilk duruma döndür
function dogdu(c)
{
    c.getSubject().getEntityData().setInt("faz", 0);
    c.getSubject().setNpcState("default");
}

function yakindakiler(c, npc, r)
{
    var y = npc.getPosition();
    var hepsi = c.getWorld().getEntities(y.x, y.y, y.z, r);
    var sonuc = [];

    for (var i = 0; i < hepsi.size(); i++)
    {
        if (hepsi.get(i).isPlayer() && hepsi.get(i).getHp() > 0) sonuc.push(hepsi.get(i));
    }

    return sonuc;
}
