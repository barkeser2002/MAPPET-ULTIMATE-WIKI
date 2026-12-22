# Örnek: Anı sahnesi

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](ani-sahnesi.md) · [sonraki](ani-sahnesi-3.md)

## Kod (devamı)

```javascript
function dokun(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer() || String(c.getValue("hand")) === "off") return;
    if (c.getValue("x") !== BLOK.x || c.getValue("y") !== BLOK.y || c.getValue("z") !== BLOK.z) return;
    if (Date.now() < Number(mappet.get("ani.bitis") || 0)) return;               // anı zaten sürüyor

    var dunya = c.getWorld(), hayalet = [], sure = 40;

    for (var k = 0; k < SOZLER.length; k++) sure += SOZLER[k][0];

    mappet.set("ani.bitis", Date.now() + sure * 50 + 1000);

    for (var i = 0; i < HAYALETLER.length; i++)
    {
        var h = HAYALETLER[i];
        var npc = dunya.spawnNpc(h.npc, "default", h.x, h.y, h.z, h.yaw, 0, h.yaw);

        if (!npc) continue;

        npc.setInvincible(true);
        hayalet.push(String(npc.getUniqueId()));
        duman(dunya, h);
    }

    dunya.playSound("minecraft:block.portal.trigger", BLOK.x, BLOK.y, BLOK.z, 0.4, 1.6);

    var bekle = 0;

    for (var j = 0; j < SOZLER.length; j++)
    {
        bekle += SOZLER[j][0];
        planla(c, bekle, SOZLER[j]);
    }

    c.scheduleScript(bekle + 40, function (c)
    {
        for (var i = 0; i < hayalet.length; i++)
        {
            var npc = c.getServer().getEntity(hayalet[i]);

            if (!npc) continue;

            duman(c.getWorld(), npc.getPosition());
            npc.remove();
        }
    });

    p.getStates().setNumber("ani.degirmen", 1);
}

// Güvenlik: sahne sürerken sunucu kapanır ya da bölge boşalırsa hayaletler haritada kalmasın
function omur(c)
{
    if (c.getSubject().getTicks() > 400) c.getSubject().remove();
}
```
