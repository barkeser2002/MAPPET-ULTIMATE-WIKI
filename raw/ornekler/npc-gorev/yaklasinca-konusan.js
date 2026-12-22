/*
 * yaklasinca-konusan.js
 * Yanından geçen oyuncuya kendiliğinden laf atan NPC (pazarcı, dilenci, tellal).
 *
 * Bağlama: NPC tik tetikleyicisi -> Script "yaklasinca-konusan", fonksiyon "main", Sıklık 20
 */

var AD = "Pazarcı Nuri";
var YARICAP = 6;               // blok
var BEKLEME_SN = 45;           // aynı oyuncuya yeniden seslenmeden önce geçecek süre

var LAFLAR = [
    "Taze ekmek! Fırından yeni çıktı!",
    "Gel abi gel, bakmak bedava!",
    "Kılıcın körelmiş senin, bir bileyelim mi?",
    "Bugün son gün, yarın gemi kalkıyor!"
];

function main(c)
{
    var npc = c.getSubject();

    if (!npc || !npc.isNPC()) return;

    var yer = npc.getPosition();
    var yakin = c.getWorld().getEntities(yer.x, yer.y, yer.z, YARICAP);

    for (var i = 0; i < yakin.size(); i++)
    {
        var p = yakin.get(i);

        if (!p.isPlayer() || p.isSneaking()) continue;              // eğilerek geçen fark edilmez

        var anahtar = "laf." + npc.getUniqueId() + "." + p.getName();
        var sonraki = Number(mappet.get(anahtar) || 0);

        if (Date.now() < sonraki) continue;

        mappet.set(anahtar, Date.now() + BEKLEME_SN * 1000);
        p.send("§6[" + AD + "] §f" + rastgele(npc));
        npc.swingArm();

        return;                                                     // her turda tek kişiye
    }
}

// Aynı laf iki kez üst üste gelmez
function rastgele(npc)
{
    var anahtar = "laf_son." + npc.getUniqueId();
    var son = mappet.get(anahtar);
    var i = Math.floor(Math.random() * LAFLAR.length);

    if (LAFLAR.length > 1 && i === Number(son)) i = (i + 1) % LAFLAR.length;

    mappet.set(anahtar, i);

    return LAFLAR[i];
}
