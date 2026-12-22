# Örnek: Teslim olan NPC

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](teslim-olan-npc.md) · [sonraki](teslim-olan-npc-3.md)

## Kod (devamı)

```javascript
function hasar(c)
{
    var npc = c.getSubject();

    if (!npc || !npc.isNPC() || npc.getHp() <= 0) return;

    var veri = npc.getEntityData();

    if (veri.getInt("teslim") === 1 || npc.getHp() > npc.getMaxHp() * ESIK) return;

    veri.setInt("teslim", 1);
    npc.setTarget(null);
    npc.setInvincible(true);
    npc.setAIEnabled(false);

    var yer = npc.getPosition();
    var yakin = c.getWorld().getEntities(yer.x, yer.y, yer.z, 20);

    for (var i = 0; i < yakin.size(); i++)
    {
        if (yakin.get(i).isPlayer()) yakin.get(i).send("§6[" + AD + "] §fDur! Teslim oluyorum, vurma! §8(sağ tıkla)");
    }
}

function tikla(c)
{
    var npc = c.getSubject();
    var p = c.getPlayer();

    if (!npc || !npc.isNPC() || !p || npc.getEntityData().getInt("teslim") !== 1) return;

    mappet.set("teslim." + p.getName(), String(npc.getUniqueId()));

    var ui = mappet.createUI(c, "handler").background();

    ui.label("§6" + AD + " dizlerinin üstünde, merhamet bekliyor.")
        .rx(0.5, -110).ry(0.5, -50).wh(220, 16).labelAnchor(0.5, 0.5);
    ui.button("Bağışla, gitsin").id("bagisla").rx(0.5, -90).ry(0.5, -24).wh(180, 20);
    ui.button("Konuştur").id("konustur").rx(0.5, -90).ry(0.5, 0).wh(180, 20);
    ui.button("Öldür").id("oldur").rx(0.5, -90).ry(0.5, 24).wh(180, 20).background(0x8b1a1a);

    p.openUI(ui, true);
}
```
