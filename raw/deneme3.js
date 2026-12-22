// =====================================================================
//  HEDEFI KOPYALA - Mappet Scripti
//  Baktigin canli varligi (en fazla 20 blok) bulur ve ozelliklerini sana kopyalar:
//    - Can / maksimum can
//    - Hiz, kuvvet vb. nitelikler (attribute) + aktif iksir efektleri
//    - Oyuncuysa: yuruyus/ucus hizi, aclik, doygunluk, XP
//    - 9 hotbar slotu (ayni slotlara) + zirh + sol el
// =====================================================================

var RANGE = 20;

// Neyin kopyalanacagini buradan ac/kapat
var COPY = {
    health:  true,
    attrs:   true,
    effects: true,
    player:  true,   // hiz, aclik, XP (sadece hedef oyuncuysa)
    hotbar:  true,
    armor:   true,
    offhand: true
};

// Kopyalanacak nitelikler (Minecraft 1.12 attribute isimleri)
var ATTRIBUTES = [
    "generic.movementSpeed",
    "generic.attackDamage",
    "generic.attackSpeed",
    "generic.armor",
    "generic.armorToughness",
    "generic.knockbackResistance",
    "generic.luck"
];

var S = "\u00a7";

function main(c)
{
    var me = c.getSubject();
    if (!me.isPlayer()) return;

    // 20 blok icinde baktigimiz varlik
    var ray = me.rayTrace(RANGE);

    if (!ray.isEntity())
    {
        me.send(S + "cBakt\u0131\u011f\u0131n y\u00f6nde " + RANGE + " blok i\u00e7inde kimse yok!");
        return;
    }

    var target = ray.getEntity();

    if (!target.isLivingBase())
    {
        me.send(S + "cBakt\u0131\u011f\u0131n \u015fey canl\u0131 de\u011fil, kopyalanamaz.");
        return;
    }

    var done = [];

    if (COPY.health  && copyHealth(me, target))        done.push("can");
    if (COPY.attrs   && copyAttributes(me, target))    done.push("h\u0131z/kuvvet");
    if (COPY.effects && copyEffects(c, me, target))    done.push("efektler");
    if (COPY.player  && target.isPlayer() && copyPlayerStats(me, target)) done.push("oyuncu bilgileri");
    if (COPY.hotbar  && target.isPlayer() && copyHotbar(me, target))     done.push("9 slot");
    if (COPY.armor   && copyArmor(me, target))         done.push("z\u0131rh");
    if (COPY.offhand && copyOffhand(me, target))       done.push("sol el");

    me.send(S + "a" + target.getName() + S + "7 kopyaland\u0131: " + S + "f" + done.join(", "));
}

// ---------------------------------------------------------------------
function copyHealth(me, t)
{
    try
    {
        me.setMaxHp(t.getMaxHp());
        me.setHp(t.getHp());
        return true;
    }
    catch (e) { return false; }
}

function copyAttributes(me, t)
{
    var ok = false;

    for each (var name in ATTRIBUTES)
    {
        try
        {
            me.setModifier(name, t.getModifier(name));
            ok = true;
        }
        catch (e) { /* bu nitelik bu varlikta yok, gec */ }
    }
    return ok;
}

// Aktif iksir efektlerini (Strength, Speed, ...) hedefin NBT'sinden okuyup uygular
function copyEffects(c, me, t)
{
    try
    {
        me.clearPotions();

        var data = t.getFullData();
        if (!data.has("ActiveEffects")) return true;

        var list = data.getList("ActiveEffects");

        for (var i = 0; i < list.size(); i++)
        {
            var fx = list.getCompound(i);
            var id = fx.getInt("Id");
            var amp = fx.getInt("Amplifier");
            var seconds = Math.max(1, Math.ceil(fx.getInt("Duration") / 20));
            var hide = fx.has("ShowParticles") && !fx.getBoolean("ShowParticles");

            c.executeCommand("/effect " + me.getName() + " " + id + " " + seconds + " " + amp + " " + hide);
        }
        return true;
    }
    catch (e) { return false; }
}

function copyPlayerStats(me, t)
{
    try
    {
        me.setWalkSpeed(t.getWalkSpeed());
        me.setFlySpeed(t.getFlySpeed());
        me.setHunger(t.getHunger());
        me.setSaturation(t.getSaturation());
        me.setXp(t.getXpLevel(), t.getXpPoints());
        return true;
    }
    catch (e) { return false; }
}

// Hotbar'daki 9 slotu ayni slot numaralarina kopyalar
function copyHotbar(me, t)
{
    try
    {
        var from = t.getInventory();
        var to = me.getInventory();

        for (var i = 0; i < 9; i++)
        {
            to.setStack(i, from.getStack(i).copy());
        }

        me.setHotbarIndex(t.getHotbarIndex()); // ayni slot secili olsun
        return true;
    }
    catch (e) { return false; }
}

function copyArmor(me, t)
{
    try
    {
        me.setArmor(
            t.getHelmet().copy(),
            t.getChestplate().copy(),
            t.getLeggings().copy(),
            t.getBoots().copy()
        );
        return true;
    }
    catch (e) { return false; }
}

function copyOffhand(me, t)
{
    try
    {
        me.setOffItem(t.getOffItem().copy());
        return true;
    }
    catch (e) { return false; }
}