/*
 * hediye-ve-yakinlik.js
 * Hediye verdikçe yakınlaşan NPC: kalpler, günlük sınır ve seviye ödülleri.
 *
 * Bağlama: NPC etkileşim tetikleyicisi -> Script "hediye-ve-yakinlik", fonksiyon "main"
 * Oyuncu eli boşken sağ tıklarsa sohbet eder, elinde eşyayla tıklarsa hediye verir.
 */

var AD = "Çiçekçi Defne";
var GUNLUK_SINIR = 2;                   // günde kaç hediye kabul eder
var KALP_PUANI = 50;                    // bir kalp kaç puan
var EN_COK_KALP = 5;

var HEDIYELER = {
    "minecraft:red_flower":    { puan: 20, soz: "Bayılırım bunlara! Nereden bildin?" },
    "minecraft:double_plant":  { puan: 20, soz: "Bunu hemen vazoya koyuyorum!" },
    "minecraft:cake":          { puan: 15, soz: "Benim için mi pişirdin?" },
    "minecraft:rotten_flesh":  { puan: -20, soz: "Bu... Bu ne böyle?!" }
};
var DIGER = { puan: 4, soz: "Düşünmen yeter, sağ ol." };

// Kalp sayısına göre boş elle konuşunca söylenen söz
var SOZLER = [
    "Buyurun, bir şey mi bakmıştınız?",
    "Yine geldin demek. İyi ettin.",
    "Bugün dükkân çok sıkıcıydı, iyi ki uğradın.",
    "Biliyor musun, bu dükkân eskiden annemindi.",
    "Sana güveniyorum. Akşam dereye inecek misin?",
    "Sen benim en yakın dostumsun."
];

// Kalp sayısı -> o seviyeye ilk ulaşınca verilen ödül
var ODULLER = {
    2: { esya: "minecraft:golden_apple", adet: 1, not: "Bunu sana ayırmıştım." },
    5: { esya: "minecraft:diamond", adet: 3, not: "Annemden kalmıştı. Artık senin." }
};

function main(c)
{
    var npc = c.getSubject();
    var p = c.getPlayer();

    if (!npc || !npc.isNPC() || !p) return;

    var st = p.getStates();
    var on = "yakinlik." + npc.getNpcId();
    var el = p.getMainItem();

    if (!el || el.isEmpty())
    {
        var kalp = kalpSayisi(st.getNumber(on));

        soyle(p, SOZLER[Math.min(kalp, SOZLER.length - 1)]);
        p.sendActionBar(kalpler(kalp));
        return;
    }

    var bugun = Math.floor(Date.now() / 86400000);

    if (st.getNumber(on + ".gun") !== bugun)
    {
        st.setNumber(on + ".gun", bugun);
        st.setNumber(on + ".adet", 0);
    }

    if (st.getNumber(on + ".adet") >= GUNLUK_SINIR)
    {
        soyle(p, "Bugün yeterince şımarttın beni, yarın gel.");
        return;
    }

    var kimlik = String(el.getItem().getId());
    var ozel = HEDIYELER.hasOwnProperty(kimlik);

    if (!ozel && el.getMaxCount() === 1)                // kılıç, zırh gibi eşyalar yanlışlıkla gitmesin
    {
        soyle(p, "Bunu alamam, sana lazım olur.");
        return;
    }

    var h = ozel ? HEDIYELER[kimlik] : DIGER;
    var once = kalpSayisi(st.getNumber(on));

    if (el.getCount() > 1)
    {
        el.setCount(el.getCount() - 1);
        p.setMainItem(el);
    }
    else p.setMainItem(mappet.createItem("minecraft:air"));

    st.add(on + ".adet", 1);
    st.setNumber(on, Math.max(0, Math.min(EN_COK_KALP * KALP_PUANI, st.getNumber(on) + h.puan)));

    soyle(p, h.soz);
    efekt(c, npc, h.puan > 0);
    seviyeAtladi(p, st, on, once, kalpSayisi(st.getNumber(on)));
}

function seviyeAtladi(p, st, on, once, simdi)
{
    p.sendActionBar(kalpler(simdi));

    for (var k = once + 1; k <= simdi; k++)
    {
        p.playStaticSound("minecraft:entity.player.levelup", 0.6, 1.5);

        if (!ODULLER[k] || st.getNumber(on + ".odul" + k) === 1) continue;

        st.setNumber(on + ".odul" + k, 1);              // puan düşüp yeniden artarsa ikinci kez verilmez
        p.giveItem(mappet.createItem(ODULLER[k].esya, ODULLER[k].adet), true, true);
        soyle(p, ODULLER[k].not);
    }
}

function kalpSayisi(puan)
{
    return Math.min(EN_COK_KALP, Math.floor(puan / KALP_PUANI));
}

function kalpler(dolu)
{
    var s = "§c";

    for (var i = 0; i < EN_COK_KALP; i++) s += (i === dolu ? "§8" : "") + "❤";

    return AD + " " + s;
}

function efekt(c, npc, sevdi)
{
    var y = npc.getPosition();
    var tur = mappet.getParticleType(sevdi ? "heart" : "angryVillager");

    c.getWorld().spawnParticles(tur, false, y.x, y.y + 1.8, y.z, 5, 0.4, 0.3, 0.4, 0);
}

function soyle(p, metin)
{
    p.send("§d[" + AD + "] §f" + metin);
}
