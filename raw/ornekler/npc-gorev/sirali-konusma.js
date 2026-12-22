/*
 * sirali-konusma.js
 * Her sağ tıkta sıradaki cümleyi söyleyen, sonunda bir kez hediye veren NPC.
 *
 * Bağlama: NPC etkileşim tetikleyicisi -> Script "sirali-konusma", fonksiyon "main"
 */

var AD = "Yaşlı Balıkçı";
var BASA_DON_DK = 10;          // bu kadar dakika konuşulmazsa hikâye baştan başlar

var SATIRLAR = [
    "Gel evlat, otur. Sana bu gölün hikâyesini anlatayım.",
    "Eskiden burada koca bir köy vardı. Bir gece sular yükseldi...",
    "Sabah olduğunda yalnızca kilisenin çan kulesi görünüyordu.",
    "Hâlâ bazı geceler o çanın sesini duyarım.",
    "Al bunu. Bir gün aşağı inecek olursan işine yarar."
];

var HEDIYE = { esya: "minecraft:prismarine_crystals", adet: 3 };
var TEKRAR = "Anlatacağımı anlattım evlat. Göle dikkat et.";

function main(c)
{
    var npc = c.getSubject();
    var p = c.getPlayer();

    if (!npc || !npc.isNPC() || !p) return;

    var st = p.getStates();
    var on = "konusma." + npc.getNpcId();
    var sira = st.getNumber(on + ".sira");

    if (sira > 0 && sira < SATIRLAR.length && Date.now() - st.getNumber(on + ".son") > BASA_DON_DK * 60000)
    {
        sira = 0;                                   // yarım kalmış ve üstünden zaman geçmiş
    }

    if (sira >= SATIRLAR.length)
    {
        soyle(p, TEKRAR);
        return;
    }

    soyle(p, SATIRLAR[sira] + " §8(" + (sira + 1) + "/" + SATIRLAR.length + ")");

    st.setNumber(on + ".sira", sira + 1);
    st.setNumber(on + ".son", Date.now());

    if (sira + 1 === SATIRLAR.length)
    {
        p.giveItem(mappet.createItem(HEDIYE.esya, HEDIYE.adet), true, true);
        p.playStaticSound("minecraft:entity.experience_orb.pickup", 1, 1);
    }
}

function soyle(p, metin)
{
    p.send("§6[" + AD + "] §f" + metin);
    p.playStaticSound("minecraft:entity.villager.ambient", 0.6, 0.8);
}
