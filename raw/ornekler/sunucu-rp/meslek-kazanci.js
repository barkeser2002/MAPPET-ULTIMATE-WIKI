// meslek-kazanci.js: mesleğe göre blok kırma ve avlanma kazancı
// Tetikleyiciler: block_break -> main, block_place -> koyuldu, entity_death -> oldurme

var PARA = "rp_para";
var GUNLUK_TAVAN = 3000;           // bir günde bu yolla kazanılabilecek en çok para
var SAAT_FARKI = 3;                // UTC+3

// meta verilirse yalnız o alt tür ödenir (olgun buğdayın metası 7)
var KIRMA = {
    madenci: { "minecraft:coal_ore": { para: 3 }, "minecraft:iron_ore": { para: 6 }, "minecraft:gold_ore": { para: 12 }, "minecraft:diamond_ore": { para: 40 } },
    oduncu: { "minecraft:log": { para: 3 }, "minecraft:log2": { para: 3 } },
    ciftci: { "minecraft:wheat": { para: 4, meta: 7 }, "minecraft:carrots": { para: 4, meta: 7 }, "minecraft:potatoes": { para: 4, meta: 7 } }
};

var AV = { "minecraft:zombie": 8, "minecraft:skeleton": 10, "minecraft:spider": 8, "minecraft:creeper": 15 };

// Oyuncunun koyduğu bloklar: aynı bloğu koyup kırarak para basılmasın
var KOYULAN_SINIR = 20000;

function koyulanlar()
{
    var k = mappet.get("meslek.koyulan");

    if (!k || k.sayi > KOYULAN_SINIR) { k = { sayi: 0, yer: {} }; mappet.set("meslek.koyulan", k); }

    return k;
}

function yer(c, p)
{
    return p.getDimension() + ":" + Number(c.getValue("x")) + "," + Number(c.getValue("y")) + "," + Number(c.getValue("z"));
}

// Yalnız metası sorulmayan ödemeli bloklar (cevher, kütük) izlenir; ev yapan oyuncu listeyi doldurmaz
function izlenirMi(id)
{
    for (var m in KIRMA) if (KIRMA[m][id] && KIRMA[m][id].meta === undefined) return true;

    return false;
}

function koyuldu(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer() || !izlenirMi(String(c.getValue("block")))) return;

    var k = koyulanlar(), anahtar = yer(c, p);

    if (!k.yer[anahtar]) { k.yer[anahtar] = 1; k.sayi++; }
}

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var id = String(c.getValue("block")), anahtar = yer(c, p), elle = koyulanlar().yer[anahtar] === 1;
    var tablo = KIRMA[String(p.getStates().getString("rp_meslek"))], kural = tablo ? tablo[id] : null;
    var odenir = !!kural && !elle && p.getGameMode() === 0;            // koyulan cevher ödenmez

    if (odenir && kural.meta !== undefined && Number(c.getValue("meta")) !== kural.meta) odenir = false;
    if (!odenir && !elle) return;

    // Kırma sonradan iptal edilmiş olabilir (bölge koruması): bir tick sonra bloğa bak
    var x = Number(c.getValue("x")), y = Number(c.getValue("y")), z = Number(c.getValue("z"));

    c.scheduleScript(1, function (e)
    {
        var b = e.getWorld().getBlock(x, y, z), yeni = b === null ? "" : String(b.getBlockId());

        if (yeni === id) return;                                       // kırılmadı, işareti de kalsın
        if (elle && !izlenirMi(yeni)) isaretSil(anahtar);
        if (odenir) kazandir(p, kural.para);
    });
}

function isaretSil(anahtar)
{
    var k = koyulanlar();

    if (k.yer[anahtar]) { delete k.yer[anahtar]; k.sayi--; }
}

function oldurme(c)
{
    var olen = c.getSubject(), p = c.getObject();

    if (!olen || !p || !p.isPlayer()) return;
    if (String(p.getStates().getString("rp_meslek")) !== "avci") return;

    var para = AV[String(olen.getEntityId())];

    if (para) kazandir(p, para);
}

function kazandir(p, para)
{
    var st = p.getStates(), gun = Math.floor((Date.now() + SAAT_FARKI * 3600000) / 86400000);

    if (st.getNumber("rp_kazanc_gun") !== gun) { st.setNumber("rp_kazanc_gun", gun); st.setNumber("rp_kazanc", 0); }

    var kalan = GUNLUK_TAVAN - st.getNumber("rp_kazanc");

    if (kalan <= 0) { p.sendActionBar("§7Bugünkü kazanç sınırına ulaştın."); return; }

    para = Math.min(para, kalan);
    st.add("rp_kazanc", para);
    st.setNumber(PARA, st.getNumber(PARA) + para);
    p.sendActionBar("§a+" + para + " TL §7(bugün " + Math.floor(st.getNumber("rp_kazanc")) + "/" + GUNLUK_TAVAN + ")");
}
