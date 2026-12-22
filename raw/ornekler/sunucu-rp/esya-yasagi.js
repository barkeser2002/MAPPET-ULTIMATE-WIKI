// esya-yasagi.js: yasak eşyayı envanterden alır, yetkililere bildirir
// Tetikleyici: server_tick (Frequency 60) -> main

var YASAK = {
    "minecraft:tnt": "Patlayıcı",
    "minecraft:tnt_minecart": "Patlayıcı",
    "minecraft:end_crystal": "Patlayıcı",
    "minecraft:lava_bucket": "Lav kovası",
    "minecraft:bedrock": "Yaratıcı bloğu",
    "minecraft:command_block": "Yaratıcı bloğu"
};

var EN_YUKSEK_BUYU = 10;           // üstündeki seviye hile ile üretilmiş sayılır

// Eşyanın büyüleri "ench", büyülü kitabınkiler "StoredEnchantments" listesindedir
function asiriBuyu(e)
{
    var veri = e.getData();

    return ["ench", "StoredEnchantments"].some(function (ad)
    {
        var l = veri.getList(ad);

        for (var i = 0; i < l.size(); i++) if (Math.abs(l.getCompound(i).getInt("lvl")) > EN_YUKSEK_BUYU) return true;

        return false;
    });
}

function sebep(e)
{
    var id = String(e.getItem().getId());

    if (YASAK.hasOwnProperty(id)) return YASAK[id];

    return e.hasData() && asiriBuyu(e) ? "Aşırı büyü" : null;
}

function main(c)
{
    var hepsi = c.getServer().getAllPlayers();

    for (var i = 0; i < hepsi.size(); i++)
    {
        var p = hepsi.get(i);

        if (p.getStates().getNumber("rp_yetkili") === 1 || p.getGameMode() === 1) continue;

        var alinan = tara(p.getInventory());

        if (alinan.length) bildir(hepsi, p, alinan.join(", "));
    }
}

// Yasak yuvaları boşaltır, alınanların listesini döndürür (zırh ve ikinci el de envanterin yuvalarıdır)
function tara(inv)
{
    var alinan = [];

    for (var j = 0; j < inv.size(); j++)
    {
        var e = inv.getStack(j), s = e.isEmpty() ? null : sebep(e);

        if (!s) continue;

        alinan.push(e.getCount() + "x " + e.getItem().getId() + " (" + s + ")");
        inv.removeStack(j);
    }

    return alinan;
}

function bildir(hepsi, p, yazi)
{
    p.send("§cYasak eşya alındı: §f" + yazi);
    mappet.getLogger().warning("esya-yasagi: " + p.getName() + ": " + yazi);

    for (var i = 0; i < hepsi.size(); i++)
    {
        if (hepsi.get(i).getStates().getNumber("rp_yetkili") === 1) hepsi.get(i).send("§c[Yasak eşya] §f" + p.getName() + ": " + yazi);
    }
}
