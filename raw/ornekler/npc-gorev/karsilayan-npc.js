/*
 * karsilayan-npc.js
 * Oyuncuyu günün saatine ve ne kadar tanıdığına göre selamlayan NPC.
 *
 * Bağlama: NPC etkileşim tetikleyicisi -> Script "karsilayan-npc", fonksiyon "main"
 */

var AD = "Hancı Rıza";
var UZUN_ARA_GUN = 3;          // bu kadar gün gelmeyen oyuncuya özel söz söylenir

function main(c)
{
    var npc = c.getSubject();
    var p = c.getPlayer();

    if (!npc || !npc.isNPC() || !p) return;

    var st = p.getStates();
    var anahtar = "tanisma." + npc.getNpcId();
    var kacinci = Math.floor(st.add(anahtar + ".sayi", 1));
    var sonGelis = st.getNumber(anahtar + ".son");
    var gun = Math.floor((Date.now() - sonGelis) / 86400000);

    st.setNumber(anahtar + ".son", Date.now());

    var soz = selam(c.getWorld()) + ", ";

    if (kacinci === 1) soz += "yabancı. Bana " + AD + " derler, sen kimsin?";
    else if (gun >= UZUN_ARA_GUN) soz += p.getName() + "! " + gun + " gündür yoktun, merak ettik.";
    else if (kacinci < 5) soz += p.getName() + ". Yine mi sen?";
    else soz += p.getName() + " dostum! Masan her zamanki yerinde.";

    p.send("§6[" + AD + "] §f" + soz);
    npc.swingArm();
}

function selam(dunya)
{
    var saat = (Math.floor(dunya.getTime() / 1000) + 6) % 24;      // 0 tick = sabah 06.00

    if (saat >= 5 && saat < 11) return "Günaydın";
    if (saat >= 11 && saat < 18) return "İyi günler";
    if (saat >= 18 && saat < 22) return "İyi akşamlar";

    return "Bu saatte ayakta mısın";
}
