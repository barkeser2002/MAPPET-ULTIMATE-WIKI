# Örnek: Yetenekli arena boss'u

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/8 · [önceki](yetenekli-boss-3.md) · [sonraki](yetenekli-boss-5.md)

## Kod (devamı)

```javascript
// En uzaktaki oyuncuya doğru bir çizgi çizilir, boss o çizgi boyunca fırlar
function hucum(c, npc, ekip, kat)
{
    var y = npc.getPosition(), hedef = ekip[0];

    for (var i = 1; i < ekip.length; i++)
    {
        if (uzaklik(ekip[i].getPosition(), y) > uzaklik(hedef.getPosition(), y)) hedef = ekip[i];
    }

    var n = hedef.getPosition(), dx = n.x - y.x, dz = n.z - y.z;
    var boy = Math.max(1, Math.sqrt(dx * dx + dz * dz));

    hedef.sendTitleDurations(0, 25, 5);
    hedef.sendTitle("§c⚠");
    hedef.sendSubtitle("§eSana geliyor, yana kaç!");

    for (var j = 0; j <= boy; j++)
    {
        c.getWorld().spawnParticles(mappet.getParticleType("reddust"), true, y.x + dx * j / boy, y.y + 0.2, y.z + dz * j / boy, 3, 0.1, 0, 0.1, 0);
    }

    c.scheduleScript(20, function (c)
    {
        if (npc.getHp() > 0) npc.moveTo("quad_out", 10, n.x, n.y, n.z, true);
    });

    c.scheduleScript(30, function (c)
    {
        if (npc.getHp() <= 0) return;

        halka(c, "sweepAttack", n, 2);
        vur(c, npc, n, 3, 9 * kat);
    });
}

// Her oyuncunun o anda durduğu yer işaretlenir, bir saniye sonra orası patlar
function atesYagmuru(c, npc, ekip, kat)
{
    herkese(ekip, "§6⚠ Gökyüzü tutuşuyor! §eOlduğun yerden ayrıl!");

    for (var i = 0; i < ekip.length; i++) dusur(c, npc, ekip[i].getPosition(), kat);
}
```
