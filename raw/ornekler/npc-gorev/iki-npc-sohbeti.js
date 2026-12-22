/*
 * iki-npc-sohbeti.js
 * Yanlarından geçen oyuncu varken kendi aralarında konuşan iki NPC.
 *
 * Bağlama: yalnızca BİRİNCİ NPC'nin NPC tik tetikleyicisi -> fonksiyon "main", Sıklık 20
 */

var ESI = "nobetci_b";                  // ikinci NPC'nin panel kimliği
var DUYMA = 10;                         // konuşmayı duyan oyuncuların uzaklığı
var ARA_SN = 90;                        // iki sohbet arasındaki süre

// kim: 0 = tetikleyicinin bağlı olduğu NPC, 1 = eşi. bekle: sonraki satıra kadar geçen tik
var ADLAR = ["Nöbetçi Kadir", "Nöbetçi Salih"];
var SOHBETLER = [
    [
        { kim: 0, soz: "Dün gece surun dibinde bir ses duydun mu?", bekle: 60 },
        { kim: 1, soz: "Fare işte. Sen de her şeyden korkuyorsun.", bekle: 60 },
        { kim: 0, soz: "Fare kapıyı çalmaz Salih. Üç kere çaldı.", bekle: 70 },
        { kim: 1, soz: "...Bana bunu nöbet bitince söyleseydin keşke.", bekle: 40 }
    ],
    [
        { kim: 1, soz: "Komutan maaşları yine geciktirdi.", bekle: 50 },
        { kim: 0, soz: "Sessiz ol, doğu kulesindeki kasaya bakan var zaten.", bekle: 60 },
        { kim: 1, soz: "Kasa mı? Hangi kasa?", bekle: 40 },
        { kim: 0, soz: "Hiç. Unut dediğimi.", bekle: 40 }
    ]
];

function main(c)
{
    var npc = c.getSubject();

    if (!npc || !npc.isNPC()) return;

    var on = "sohbet." + npc.getUniqueId();

    if (Date.now() < Number(mappet.get(on + ".sonraki") || 0)) return;
    if (dinleyenler(c, npc).length === 0 || !esiniBul(c, npc)) return;

    var hangi = (Number(mappet.get(on + ".hangi") || 0) + 1) % SOHBETLER.length;

    mappet.set(on + ".hangi", hangi);
    mappet.set(on + ".satir", 0);
    mappet.set(on + ".sonraki", Date.now() + ARA_SN * 1000);

    satir(c);
}

function satir(c)
{
    var npc = c.getSubject();

    if (!npc || npc.getHp() <= 0) return;

    var on = "sohbet." + npc.getUniqueId();
    var sohbet = SOHBETLER[Number(mappet.get(on + ".hangi"))];
    var i = Number(mappet.get(on + ".satir"));
    var esi = esiniBul(c, npc);
    var kitle = dinleyenler(c, npc);

    // Dinleyen kalmadıysa, eşi öldüyse ya da kavga çıktıysa sohbet yarıda kesilir
    if (!sohbet || i >= sohbet.length || !esi || kitle.length === 0 || npc.getTarget()) return;

    var konusan = sohbet[i].kim === 0 ? npc : esi;

    for (var j = 0; j < kitle.length; j++)
    {
        kitle[j].send("§e" + ADLAR[sohbet[i].kim] + ": §f" + sohbet[i].soz);
    }

    konusan.swingArm();
    mappet.set(on + ".satir", i + 1);
    c.scheduleScript("satir", sohbet[i].bekle);
}

function dinleyenler(c, npc)
{
    var y = npc.getPosition();
    var hepsi = c.getWorld().getEntities(y.x, y.y, y.z, DUYMA);
    var sonuc = [];

    for (var i = 0; i < hepsi.size(); i++)
    {
        if (hepsi.get(i).isPlayer()) sonuc.push(hepsi.get(i));
    }

    return sonuc;
}

function esiniBul(c, npc)
{
    var y = npc.getPosition();
    var hepsi = c.getWorld().getEntities(y.x, y.y, y.z, 8);

    for (var i = 0; i < hepsi.size(); i++)
    {
        var v = hepsi.get(i);

        if (v.isNPC() && String(v.getNpcId()) === ESI && v.getHp() > 0) return v;
    }

    return null;
}
