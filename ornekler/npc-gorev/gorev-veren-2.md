# Örnek: Görev veren NPC

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](gorev-veren.md) · [sonraki](gorev-veren-3.md)

## Kod (devamı)

```javascript
function main(c)
{
    var npc = c.getSubject();
    var p = c.getPlayer();

    if (!npc || !npc.isNPC() || !p) return;

    var q = p.getQuests();

    for (var i = 0; i < GOREVLER.length; i++)
    {
        var g = GOREVLER[i];

        if (!q.has(g.id)) continue;

        if (!q.isComplete(g.id))                    // complete() hedeflere bakmadan ödül verir, önce sor
        {
            soyle(p, g.surerken + " §8(" + g.baslik + ")");
            return;
        }

        q.complete(g.id);
        p.getStates().setNumber("gorev_gun." + g.id, bugun());
        soyle(p, g.bitince);
        p.playStaticSound("minecraft:entity.player.levelup", 0.8, 1);
        return;
    }

    var sira = siradaki(p);

    if (!sira) { soyle(p, "Şimdilik senden isteyeceğim bir şey yok. Yarın yine uğra."); return; }

    var ui = mappet.createUI(c, "handler").background();

    ui.label("§6" + sira.baslik).rx(0.5, -120).ry(0.5, -56).wh(240, 14).labelAnchor(0.5, 0.5);
    ui.text(sira.teklif).rx(0.5, -110).ry(0.5, -36).wh(220, 40);
    ui.button("Kabul et").id("kabul").rx(0.5, -110).ry(0.5, 16).wh(106, 20).background(0x2e7d32);
    ui.button("Şimdi olmaz").id("ret").rx(0.5, 4).ry(0.5, 16).wh(106, 20);

    p.openUI(ui, true);
}
```
