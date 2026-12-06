# Çalışma İ5: Nöbetçi NPC

[← İleri](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](npc-nobetci.md) · [sonraki](npc-nobetci-3.md)

## Çözüm

```javascript
var SABLON = "nobetci", OMUR_MS = 120000, ARALIK = 20;

function nobetciBul(c, p)
{
    var kimlik = String(p.getStates().getString("nobetci_id"));

    if (!kimlik) return null;

    var npc = c.getServer().getEntity(kimlik);

    return (npc && npc.getHp() > 0) ? npc : null;
}

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var eski = nobetciBul(c, p);

    if (eski) { gonder(p, eski); return; }

    var pos = p.getPosition(), bakis = p.getLook();
    var npc = c.getWorld().spawnNpc(SABLON, pos.x - bakis.x * 2, pos.y, pos.z - bakis.z * 2);

    if (!npc) { p.send("§cNPC şablonu bulunamadı: " + SABLON); return; }

    var ad = String(p.getName()), kimlik = String(npc.getUniqueId());

    npc.setName(ad + " nöbetçisi");
    npc.follow(ad);
    p.getStates().setString("nobetci_id", kimlik);
    p.getStates().setNumber("nobetci_bitis", Date.now() + OMUR_MS);
    p.sendActionBar("§aNöbetçi geldi.");

    c.scheduleScript(ARALIK, function (e) { omur(e, ad, kimlik); });
}

function gonder(p, npc)
{
    if (npc) npc.remove();

    p.getStates().reset("nobetci_id");
    p.getStates().reset("nobetci_bitis");
    p.sendActionBar("§7Nöbetçi gitti.");
}
```
