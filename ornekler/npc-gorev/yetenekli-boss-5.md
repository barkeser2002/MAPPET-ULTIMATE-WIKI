# Örnek: Yetenekli arena boss'u

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 5/8 · [önceki](yetenekli-boss-4.md) · [sonraki](yetenekli-boss-6.md)

## Kod (devamı)

```javascript
function dusur(c, npc, n, kat)
{
    halka(c, "lava", n, 2);

    c.scheduleScript(24, function (c)
    {
        if (npc.getHp() <= 0) return;

        c.getWorld().spawnParticles(mappet.getParticleType("largeexplode"), true, n.x, n.y + 0.5, n.z, 4, 1, 0.3, 1, 0);
        c.getWorld().playSound("minecraft:entity.firework.large_blast", n.x, n.y, n.z, 1, 0.8);
        vur(c, npc, n, 2.5, 8 * kat);
    });
}

function vur(c, npc, n, r, hasar)
{
    var ekip = arenadakiler(c);

    for (var i = 0; i < ekip.length; i++)
    {
        if (uzaklik(ekip[i].getPosition(), n) <= r) ekip[i].damageAs(npc, hasar);
    }
}

/* Kalkan: yandaşlar yaşadıkça boss hasar almaz */

function kalkanDurumu(c, npc, veri, ekip)
{
    var liste = JSON.parse(String(veri.getString("yandas")) || "[]");

    if (veri.getInt("cagirdi") === 0 && npc.getHp() / npc.getMaxHp() <= KALKAN_ORANI)
    {
        veri.setInt("cagirdi", 1);
        herkese(ekip, "§6⚠ Muhafızlar yaşadıkça " + AD + " yaralanmaz!");

        for (var i = 0; i < 3; i++)
        {
            var aci = Math.PI * 2 * i / 3;
            var m = c.getWorld().spawnNpc(YANDAS, ARENA.x + Math.cos(aci) * 8, ARENA.y + 1, ARENA.z + Math.sin(aci) * 8);

            if (m) liste.push(String(m.getUniqueId()));
        }
    }

    var sag = [];

    for (var j = 0; j < liste.length; j++)
    {
        var y = c.getServer().getEntity(liste[j]);

        if (y && y.getHp() > 0) sag.push(liste[j]);
    }

    veri.setString("yandas", JSON.stringify(sag));

    if (npc.isInvincible() !== sag.length > 0) npc.setInvincible(sag.length > 0);
    if (sag.length > 0) halka(c, "enchantmenttable", npc.getPosition(), 1.5);

    return sag.length;
}
```
