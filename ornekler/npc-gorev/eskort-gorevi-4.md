# Örnek: Eskort görevi

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/6 · [önceki](eskort-gorevi-3.md) · [sonraki](eskort-gorevi-5.md)

## Kod (devamı)

```javascript
function pusuKur(c, npc, p, veri, y)
{
    var sira = veri.getInt("pusu");
    var pusu = PUSULAR[sira];

    if (!pusu || uzaklik(y, pusu) > pusu.r) return;

    veri.setInt("pusu", sira + 1);
    soyle(p, pusu.soz);
    p.playStaticSound("minecraft:entity.vindication_illager.ambient", 1, 0.8);

    var haydutlar = JSON.parse(String(veri.getString("haydutlar")) || "[]");

    for (var i = 0; i < pusu.adet; i++)
    {
        var aci = Math.PI * 2 * i / pusu.adet;
        var dusman = c.getWorld().spawnNpc(pusu.npc, y.x + Math.cos(aci) * 7, y.y + 1, y.z + Math.sin(aci) * 7);

        if (!dusman) continue;

        haydutlar.push(String(dusman.getUniqueId()));
        dusman.setTarget(i % 2 === 0 ? p : npc);
    }

    veri.setString("haydutlar", JSON.stringify(haydutlar));
}

function oldu(c)
{
    var npc = c.getSubject();
    var ad = npc ? String(npc.getEntityData().getString("eskort")) : "";

    if (ad) haydutlariSil(c, npc);
    if (!ad || !c.getServer().isOnline(ad)) return;

    var p = c.getServer().getPlayer(ad);

    p.sendTitle("§cGörev başarısız");
    p.sendSubtitle("§7" + AD + " öldü");
}

function yerineDon(npc)
{
    npc.setTarget(null);
    npc.setNpcState("default");
    npc.setHp(npc.getMaxHp());
    npc.setPosition(BASLANGIC.x, BASLANGIC.y, BASLANGIC.z);
}

// Pusudan sağ kalanlar yolda birikmesin
function haydutlariSil(c, npc)
{
    var liste = JSON.parse(String(npc.getEntityData().getString("haydutlar")) || "[]");

    for (var i = 0; i < liste.length; i++)
    {
        var h = c.getServer().getEntity(liste[i]);

        if (h) h.remove();
    }
}
```
