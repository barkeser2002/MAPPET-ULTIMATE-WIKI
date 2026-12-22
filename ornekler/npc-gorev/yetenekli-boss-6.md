# Örnek: Yetenekli arena boss'u

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 6/8 · [önceki](yetenekli-boss-5.md) · [sonraki](yetenekli-boss-7.md)

## Kod (devamı)

```javascript
/* Arena, can çubuğu, sıfırlanma */

function sifirla(c, npc, veri)
{
    yandasSil(c, veri);
    veri.setDouble("basla", 0);
    veri.setInt("cagirdi", 0);
    veri.setInt("sira", 0);
    npc.setTarget(null);
    npc.setInvincible(false);
    npc.setHp(npc.getMaxHp());
    npc.setPosition(ARENA.x, ARENA.y, ARENA.z);
}

function yandasSil(c, veri)
{
    var liste = JSON.parse(String(veri.getString("yandas")) || "[]");

    for (var i = 0; i < liste.length; i++)
    {
        var y = c.getServer().getEntity(liste[i]);

        if (y) y.remove();
    }

    veri.setString("yandas", "[]");
}

function oldu(c)
{
    yandasSil(c, c.getSubject().getEntityData());

    var ekip = arenadakiler(c);

    herkese(ekip, "§a§l" + AD + " kül oldu!");

    for (var i = 0; i < ekip.length; i++) ekip[i].getStates().add(ZAFER, 1);
}

function cubuk(npc, ekip, kalkan, ofke)
{
    var oran = npc.getHp() / npc.getMaxHp(), dolu = Math.ceil(oran * 30);
    var s = (ofke ? "§4§l" : "§c") + AD + " " + (kalkan ? "§b" : "§c");

    for (var i = 0; i < 30; i++) s += (i === dolu ? "§8" : "") + "|";

    s += kalkan ? " §bkalkan: " + kalkan : " §f%" + Math.ceil(oran * 100);

    for (var j = 0; j < ekip.length; j++) ekip[j].sendActionBar(s);
}

function arenadakiler(c)
{
    var hepsi = c.getServer().getAllPlayers(), sonuc = [];

    for (var i = 0; i < hepsi.size(); i++)
    {
        var p = hepsi.get(i), mod = p.getGameMode();

        if (mod === 1 || mod === 3 || p.getHp() <= 0) continue;     // yaratıcı ve izleyici sayılmaz
        if (p.getDimension() === c.getWorld().getDimensionId() && uzaklik(p.getPosition(), ARENA) <= ARENA.r) sonuc.push(p);
    }

    return sonuc;
}
```
