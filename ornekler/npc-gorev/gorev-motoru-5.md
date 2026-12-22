# Örnek: Görev motoru

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 5/7 · [önceki](gorev-motoru-4.md) · [sonraki](gorev-motoru-6.md)

## Kod (devamı)

```javascript
function teslim(p, id, a)
{
    var g = GOREVLER[id], odul = g.odul || {}, esya = odul.esya || [];

    for (var i = 0; i < g.hedefler.length; i++)
    {
        if (g.hedefler[i].tur === "topla") esyaAl(p, g.hedefler[i].esya, g.hedefler[i].adet);
    }

    delete a[id];
    yaz(p, a);
    p.getStates().setNumber("motor.bitti." + id, 1);

    if (odul.xp) p.addXp(odul.xp);

    for (var j = 0; j < esya.length; j++) p.giveItem(mappet.createItem(esya[j][0], esya[j][1]), true, true);

    p.send("§6» §f" + g.bitis);
    p.sendTitle("§6" + g.ad);
    p.sendSubtitle("§aGörev tamamlandı");
    p.playStaticSound("minecraft:ui.toast.challenge_complete", 0.6, 1.1);
}

/* Arayüz */

function teklifEt(c, p, id)
{
    var ui = mappet.createUI(c, "handler").background();

    ui.label("§6" + GOREVLER[id].ad).rx(0.5, -120).ry(0.5, -56).wh(240, 14).labelAnchor(0.5, 0.5);
    ui.text(GOREVLER[id].teklif).rx(0.5, -110).ry(0.5, -36).wh(220, 44);
    ui.button("Kabul et").id("al_" + id).rx(0.5, -110).ry(0.5, 18).wh(106, 20).background(0x2e7d32);
    ui.button("Sonra").id("kapat").rx(0.5, 4).ry(0.5, 18).wh(106, 20);
    p.openUI(ui, true);
}

function sohbet(c)
{
    if (String(c.getValue("message")).trim() !== ".gorev") return;

    c.cancel();
    gunluk(c, c.getSubject());
}
```
