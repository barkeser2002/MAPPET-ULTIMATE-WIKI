# Örnek: Yakındaki NPC'ler aracı

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](yakindaki-npcler.md) · [sonraki](yakindaki-npcler-3.md)

## Kod (devamı)

```javascript
function satir(no, npc, uzak)
{
    return no + ". " + npc.getNpcId() + " [" + (String(npc.getNpcState()) || "default") + "] " +
        Math.round(npc.getHp()) + "/" + Math.round(npc.getMaxHp()) + " HP, " + Math.round(uzak) + " m";
}

// secili: listede işaretli gelecek NPC'nin kimliği (sıra uzaklığa göre değiştiği için numara yetmez)
function ac(c, p, secili, haric)
{
    var npcler = topla(c, p, haric), satirlar = [], kimlikler = [];

    for (var i = 0; i < npcler.length; i++)
    {
        kimlikler.push(String(npcler[i].npc.getUniqueId()));
        satirlar.push(satir(i + 1, npcler[i].npc, npcler[i].uzak));
    }

    if (satirlar.length === 0) { p.closeUI(); p.send("§7" + YARICAP + " blok içinde Mappet NPC'si yok."); return; }

    mappet.set("npcler." + p.getName(), JSON.stringify(kimlikler));

    var ui = mappet.createUI(c, "handler").background();
    var butonlar = [["git", "Yanına git"], ["getir", "Yanıma getir"], ["iyi", "İyileştir"], ["sil", "Sil"]];

    ui.label("§lYakındaki NPC'ler (" + satirlar.length + ")").rx(0.5, -150).ry(0.5, -100).wh(300, 14).labelAnchor(0.5, 0.5);
    ui.stringList(satirlar, Math.max(0, kimlikler.indexOf(secili))).id("liste").rx(0.5, -150).ry(0.5, -82).wh(300, 110);

    for (var b = 0; b < butonlar.length; b++)
    {
        ui.button(butonlar[b][1]).id(butonlar[b][0]).rx(0.5, -150 + b * 76).ry(0.5, 34).wh(72, 20);
    }

    ui.textbox("default", 40).id("durum").rx(0.5, -150).ry(0.5, 60).wh(148, 20);
    ui.button("Durumu uygula").id("uygula").rx(0.5, 2).ry(0.5, 60).wh(148, 20);
    p.openUI(ui, true);
}
```
